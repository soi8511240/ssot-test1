#!/usr/bin/env node
// render-lint 훅 — 기준은 docs/render-lint.md 하나뿐입니다.
//
// 동작 방식
// - render-lint.md가 바뀔 때만 md를 읽어 .claude/render-lint-rules.json(항목 코드·등급·문구·수단)을 다시 만듭니다.
//   · Claude가 md를 고치면: PostToolUse에서 바로 재생성
//   · 사람이 편집기로 md를 고치면: 다음 세션 시작(SessionStart) 때 재생성
// - 검수(post·stop)할 때는 md를 보지 않고 rules.json만 읽습니다.
// - "수단: 코드" 항목의 검사 로직(CHECKERS)은 md에서 만들 수 없으므로, 재생성할 때
//   md와 CHECKERS가 어긋나면 Claude에게 이 스크립트를 같은 작업에서 맞추라고 알립니다.
//
// 사용: node .claude/render-lint-hook.mjs post    (PostToolUse: Edit|Write|MultiEdit)
//       node .claude/render-lint-hook.mjs stop    (Stop)
//       node .claude/render-lint-hook.mjs session (SessionStart: md가 바뀌었으면 재생성)
//       node .claude/render-lint-hook.mjs build   (수동 재생성 + 어긋남 점검)

import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const PROJECT = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const MD_REL = 'docs/render-lint.md';
const SELF_REL = '.claude/render-lint-hook.mjs';
const RULES_REL = '.claude/render-lint-rules.json';
const MD_PATH = path.join(PROJECT, MD_REL);
const RULES_PATH = path.join(PROJECT, RULES_REL);

// 화면 검수 대상 파일 (Stop 훅이 브라우저 검수를 요청하는 기준)
const SCREEN_FILE = /^src\/.+\.(tsx|jsx|css|scss)$/;
const SCREEN_EXCLUDE = /\.(test|spec)\.[jt]sx?$/;

// ── 코드 검사기: render-lint.md에서 "수단"에 "코드"가 들어간 항목 ─────
// 항목을 추가·삭제할 때는 render-lint.md를 먼저 고치고, 재생성 때 알려 주는 대로 여기를 맞춥니다.
const CHECKERS = {
  // D4: UI에 이모지 없음
  D4: {
    ext: /\.(tsx|jsx|ts|js|css|scss)$/,
    run(src) {
      const out = [];
      const re = /\p{Emoji_Presentation}|\p{Extended_Pictographic}️/u;
      src.split(/\r?\n/).forEach((l, i) => {
        if (re.test(l)) out.push({ line: i, text: l });
      });
      return out;
    },
  },
  // G3: 브라우저 기본 alert·confirm·prompt 사용 금지
  G3: {
    ext: /\.(tsx|jsx|ts|js)$/,
    run(src) {
      const out = [];
      const re = /(?<![\w$.])(alert|confirm|prompt)\s*\(|\b(?:window|globalThis|self)\.(alert|confirm|prompt)\s*\(/;
      src.split(/\r?\n/).forEach((l, i) => {
        if (/^\s*(\/\/|\*|\/\*)/.test(l)) return;
        if (/\bfunction\s+(alert|confirm|prompt)\b/.test(l)) return;
        if (re.test(l)) out.push({ line: i, text: l });
      });
      return out;
    },
  },
  // F10: <button>에 type 속성
  F10: {
    ext: /\.(tsx|jsx)$/,
    run(src) {
      const out = [];
      const re = /<button(?=[\s>/])/g;
      let m;
      while ((m = re.exec(src))) {
        // 태그 끝(>)까지 — JSX 표현식 {...} 안의 > 는 건너뜀
        let depth = 0;
        let j = m.index + 7;
        for (; j < src.length; j++) {
          const c = src[j];
          if (c === '{') depth++;
          else if (c === '}') depth--;
          else if (c === '>' && depth === 0) break;
        }
        const tag = src.slice(m.index, j + 1);
        if (/\stype\s*=/.test(tag)) continue;
        if (/\{\s*\.\.\./.test(tag)) continue; // 스프레드로 type이 올 수 있어 판정 보류
        const line = src.slice(0, m.index).split(/\r?\n/).length - 1;
        out.push({ line, text: tag.split(/\r?\n/)[0] });
      }
      return out;
    },
  },
};

// ── 공용 ──────────────────────────────────────────────────────────
function readStdin() {
  try {
    return JSON.parse(fs.readFileSync(0, 'utf8') || '{}');
  } catch {
    return {};
  }
}

function rel(p) {
  if (!p) return '';
  const r = path.isAbsolute(p) ? path.relative(PROJECT, p) : p;
  return r.split(path.sep).join('/');
}

function stateFile(sessionId) {
  return path.join(os.tmpdir(), `claude-render-lint-${sessionId || 'default'}.json`);
}

function block(msg) {
  process.stderr.write(msg + '\n');
  process.exit(2);
}

const hash = (s) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);

// ── md → rules.json 재생성 (md가 바뀔 때만 실행) ───────────────────
function build() {
  const text = fs.readFileSync(MD_PATH, 'utf8');
  const items = [];
  // | A1 | 필수 | 확인할 것 | 합격 조건 | 수단 |
  const row = /^\|\s*([A-Z]\d+)\s*\|\s*(필수|권장|제외)\s*\|(.*?)\|(.*?)\|(.*?)\|\s*$/;
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(row);
    if (!m) continue;
    const means = m[5].trim();
    items.push({ code: m[1], grade: m[2], what: m[3].trim(), pass: m[4].trim(), means, code_check: means.includes('코드') });
  }

  const problems = [];
  if (!items.length) {
    problems.push(`${MD_REL}에서 체크 항목 표(| 코드 | 등급 | 확인할 것 | 합격 조건 | 수단 |)를 하나도 읽지 못했습니다. 표 형식이 바뀌었으면 ${SELF_REL}의 build()를 맞추세요.`);
  } else {
    const byCode = new Map(items.map((i) => [i.code, i]));
    for (const it of items) {
      if (it.code_check && !CHECKERS[it.code]) {
        problems.push(`${it.code}(${it.grade}, "${it.what}")는 수단에 "코드"가 있지만 ${SELF_REL}의 CHECKERS에 검사기가 없습니다. 검사기를 추가하세요.`);
      }
    }
    for (const code of Object.keys(CHECKERS)) {
      const it = byCode.get(code);
      if (!it) problems.push(`CHECKERS.${code}가 있지만 ${MD_REL}에 ${code} 항목이 없습니다. 검사기를 지우세요.`);
      else if (!it.code_check) problems.push(`CHECKERS.${code}가 있지만 ${MD_REL}에서 ${code}의 수단에 "코드"가 없습니다. 검사기를 지우세요.`);
    }
    if (!/check-ignore/.test(text)) problems.push(`${MD_REL}에서 예외 주석(check-ignore) 규칙이 사라졌습니다. ${SELF_REL}의 예외 처리(ignoredCodes)를 맞추세요.`);
  }

  const rules = {
    _note: `자동 생성 파일입니다. 직접 고치지 말고 ${MD_REL}를 고치세요. (${SELF_REL} build)`,
    source: MD_REL,
    source_hash: hash(text),
    items,
  };
  fs.writeFileSync(RULES_PATH, JSON.stringify(rules, null, 2) + '\n');
  return { rules, problems };
}

function loadRules() {
  try {
    return JSON.parse(fs.readFileSync(RULES_PATH, 'utf8'));
  } catch {
    return build().rules; // 규칙 파일이 없을 때만 한 번 생성
  }
}

function driftMessage(problems) {
  return `[render-lint 훅] ${MD_REL} 변경으로 ${RULES_REL}를 다시 만들었지만, 코드 검사기와 어긋난 부분이 있습니다. 같은 작업에서 ${SELF_REL}의 CHECKERS를 맞추세요.\n- ` + problems.join('\n- ');
}

// ── 예외 주석 (render-lint.md 3장) ─────────────────────────────────
// 같은 줄이나 윗줄의 `check-ignore D4 G3 이유`. 이유가 없으면 예외로 인정하지 않습니다.
function ignoredCodes(line) {
  const m = line.match(/check-ignore\s+(.*)/);
  if (!m) return null;
  const tokens = m[1].replace(/\*\/|\}/g, ' ').trim().split(/\s+/);
  const codes = [];
  while (tokens.length && /^[A-Z]\d+$/.test(tokens[0])) codes.push(tokens.shift());
  return { codes, hasReason: tokens.join('').length > 0 };
}

function isIgnored(lines, idx, code) {
  for (const l of [lines[idx], lines[idx - 1]]) {
    if (l == null) continue;
    const ig = ignoredCodes(l);
    if (ig && ig.codes.includes(code) && ig.hasReason) return true;
  }
  return false;
}

// ── 모드: post ────────────────────────────────────────────────────
function post() {
  const input = readStdin();
  const file = rel(input.tool_input?.file_path || input.tool_response?.filePath);
  if (!file) return;

  // render-lint.md 또는 이 스크립트가 바뀌면 규칙 재생성 + 어긋남 점검
  if (file === MD_REL || file === SELF_REL) {
    let result;
    try { result = build(); } catch { return; }
    if (result.problems.length) block(driftMessage(result.problems));
    return;
  }

  if (!file.startsWith('src/')) return;

  // 화면 파일이면 Stop 훅용으로 기록
  if (SCREEN_FILE.test(file) && !SCREEN_EXCLUDE.test(file)) {
    const sf = stateFile(input.session_id);
    let list = [];
    try { list = JSON.parse(fs.readFileSync(sf, 'utf8')); } catch { /* 없음 */ }
    if (!list.includes(file)) list.push(file);
    try { fs.writeFileSync(sf, JSON.stringify(list)); } catch { /* 무시 */ }
  }

  // 코드 검사 — rules.json에서 수단 "코드"인 항목만, 검사기가 있는 것만
  let rules;
  try { rules = loadRules(); } catch { return; }
  let src;
  try { src = fs.readFileSync(path.join(PROJECT, file), 'utf8'); } catch { return; }
  const lines = src.split(/\r?\n/);
  const found = [];
  for (const it of rules.items.filter((i) => i.code_check && i.grade !== '제외')) {
    const checker = CHECKERS[it.code];
    if (!checker || !checker.ext.test(file)) continue;
    for (const hit of checker.run(src)) {
      if (isIgnored(lines, hit.line, it.code)) continue;
      found.push(`[${it.grade}] ${it.code} · ${file}:${hit.line + 1}\n  확인할 것: ${it.what}\n  합격 조건: ${it.pass}\n  대상: ${hit.text.trim().slice(0, 120)}`);
    }
  }
  if (found.length) {
    block(
      `[render-lint 훅] ${MD_REL} 코드 검사 항목 위반 ${found.length}건\n` +
        found.join('\n') +
        `\n고치거나, 의도한 경우 ${MD_REL} 3장 형식으로 해당 줄이나 윗줄에 "check-ignore <코드> <이유>" 주석을 남기세요.`,
    );
  }
}

// ── 모드: stop ────────────────────────────────────────────────────
function stop() {
  const input = readStdin();
  if (input.stop_hook_active) return; // 이미 한 번 요청함 → 무한 반복 방지
  const sf = stateFile(input.session_id);
  let list = [];
  try { list = JSON.parse(fs.readFileSync(sf, 'utf8')); } catch { return; }
  try { fs.unlinkSync(sf); } catch { /* 무시 */ }
  if (!list.length) return;

  let rules;
  try { rules = loadRules(); } catch { return; }
  const must = rules.items.filter((i) => i.grade === '필수').map((i) => i.code);
  const excluded = rules.items.filter((i) => i.grade === '제외').map((i) => i.code);

  const reason =
    `[render-lint 훅] 이번 작업에서 화면 파일이 바뀌었습니다:\n- ${list.join('\n- ')}\n` +
    `${MD_REL}를 읽고 그 기준(0장 에이전트가 지킬 것, 1장 검수 방법·범위·보고 형식)에 따라 ` +
    `이 파일들이 쓰이는 화면(src/publish/guide/publishing.ts·sampleMeta.ts에서 경로 확인)을 브라우저로 검수해 보고하세요. ` +
    `필수 항목: ${must.join(', ')}. ` +
    (excluded.length ? `제외 항목(검수·보고하지 않음): ${excluded.join(', ')}. ` : '') +
    `검수만 하고 코드는 고치지 않습니다. 브라우저를 쓸 수 없으면 그 사실과 함께 수단에 "코드"가 있는 항목만 진행하세요. ` +
    `이번 변경이 화면에 영향이 없다고 판단되면(주석·타입만 수정 등) 그 이유를 한 줄로 적고 마치세요.`;
  process.stdout.write(JSON.stringify({ decision: 'block', reason }));
}

// ── 모드: session (사람이 편집기로 md를 고친 경우 대비) ──────────────
function session() {
  let text;
  try { text = fs.readFileSync(MD_PATH, 'utf8'); } catch { return; }
  let current = null;
  try { current = JSON.parse(fs.readFileSync(RULES_PATH, 'utf8')).source_hash; } catch { /* 없음 */ }
  if (current === hash(text)) return; // md가 그대로면 아무것도 안 함
  const { problems } = build();
  const ctx = problems.length
    ? driftMessage(problems)
    : `[render-lint 훅] ${MD_REL}가 바뀌어 ${RULES_REL}를 다시 만들었습니다.`;
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: ctx } }));
}

// ── 모드: build (수동) ────────────────────────────────────────────
function manualBuild() {
  const { rules, problems } = build();
  const codes = rules.items.filter((i) => i.code_check).map((i) => i.code);
  console.log(`${RULES_REL} 생성: 항목 ${rules.items.length}개, 코드 검사 항목: ${codes.join(', ') || '없음'}`);
  if (problems.length) {
    console.log('어긋남:\n- ' + problems.join('\n- '));
    process.exit(1);
  }
  console.log('검사기와 일치');
}

const mode = process.argv[2];
if (mode === 'post') post();
else if (mode === 'stop') stop();
else if (mode === 'session') session();
else if (mode === 'build') manualBuild();
