// 새 공통 컴포넌트의 빈 파일(스텁)과 가이드 등록을 한 번에 만듭니다.
// 실제 구현·샘플 내용·docs/components/{이름}.md·docs/components.md 행은 따로 작성합니다.
//
// 사용 (프로젝트 루트에서):
//   node tools/scaffold.js <ui|patterns> <이름> "<설명>" [<이름> "<설명>" ...] [--dry-run]
// 예:
//   node tools/scaffold.js ui Rating "별점 입력"
//   node tools/scaffold.js patterns SearchBar "검색 입력 + 버튼 묶음" --dry-run
//
// 만드는 것:
//   1. src/components/{ui|patterns}/{이름}/{이름}.tsx  (빈 컴포넌트)
//   2. src/publish/guide/components/sample{이름}.tsx     (빈 샘플 페이지)
//   3. src/components/{ui|patterns}/index.ts             (export 추가)
//   4. src/publish/guide/sampleMeta.ts                   (가이드 메뉴 항목 추가)
//   5. src/routes/routes.tsx                             (가이드 라우트 추가)
// ui는 /guide/{kebab}, patterns는 /guide/patterns/{kebab} 주소로 등록합니다.
// 이미 있는 파일이 하나라도 있으면 아무것도 쓰지 않고 멈춥니다.

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const rest = args.filter((a) => a !== "--dry-run");
const kind = rest.shift();

function usage(msg) {
  if (msg) console.error(`오류: ${msg}`);
  console.error('사용: node tools/scaffold.js <ui|patterns> <이름> "<설명>" [<이름> "<설명>" ...] [--dry-run]');
  process.exit(1);
}

if (kind !== "ui" && kind !== "patterns") usage("첫 인자는 ui 또는 patterns");
if (rest.length === 0 || rest.length % 2 !== 0) usage("이름과 설명을 짝으로 넣어 주세요");

const items = [];
for (let i = 0; i < rest.length; i += 2) {
  const [name, desc] = [rest[i], rest[i + 1]];
  if (!/^[A-Z][A-Za-z0-9]*$/.test(name)) usage(`이름은 PascalCase: ${name}`);
  items.push([name, desc.replace(/"/g, '\\"')]);
}

const root = process.cwd();
const p = (...a) => path.join(root, ...a);
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const camel = (s) => s[0].toLowerCase() + s.slice(1);
const isPattern = kind === "patterns";

// 줄바꿈(CRLF/LF)은 파일 원래 방식을 유지합니다.
function readText(file) {
  const raw = fs.readFileSync(file, "utf8");
  return { text: raw.split("\r\n").join("\n"), crlf: raw.includes("\r\n") };
}
const writes = [];
function queueText(file, text, crlf) {
  writes.push([file, crlf ? text.split("\n").join("\r\n") : text]);
}
function insertBeforeArrayEnd(text, declaration, block, file) {
  const start = text.indexOf(declaration);
  if (start < 0) throw new Error(`${file}: "${declaration}"를 찾지 못함`);
  const close = text.indexOf("\n];\n", start);
  if (close < 0) throw new Error(`${file}: 배열 끝을 찾지 못함`);
  return text.slice(0, close) + "\n" + block + text.slice(close);
}

// 1·2. 컴포넌트·샘플 스텁
for (const [n] of items) {
  const comp = p("src/components", kind, n, `${n}.tsx`);
  const sample = p("src/publish/guide/components", `sample${n}.tsx`);
  for (const f of [comp, sample]) {
    if (fs.existsSync(f)) usage(`이미 있음: ${path.relative(root, f)}`);
  }
  writes.push([
    comp,
    `// 구현 예정\nfunction ${n}() {\n  return null;\n}\n\nexport { ${n} };\n`,
  ]);
  writes.push([
    sample,
    `function Sample${n}Page() {\n  return (\n    <div>\n      <h1 className="guide-title">${n} Samples</h1>\n    </div>\n  );\n}\n\nexport default Sample${n}Page;\n`,
  ]);
}

// 3. index.ts export
{
  const file = p("src/components", kind, "index.ts");
  const { text, crlf } = readText(file);
  const lines = items.map(([n]) => `export { ${n} } from "./${n}/${n}";`).join("\n");
  queueText(file, text.replace(/\n*$/, "\n") + lines + "\n", crlf);
}

// 4. sampleMeta.ts 메뉴
{
  const file = p("src/publish/guide/sampleMeta.ts");
  const { text, crlf } = readText(file);
  const block = items
    .map(([n, d]) =>
      isPattern
        ? `  {\n    id: "pattern-${camel(n)}",\n    title: "${n}",\n    path: "/guide/patterns/${kebab(n)}",\n    description: "${d}",\n    section: "components",\n    navGroup: "Patterns",\n  },`
        : `  {\n    id: "${camel(n)}",\n    title: "${n}",\n    path: "/guide/${kebab(n)}",\n    description: "${d}",\n    section: "components",\n  },`,
    )
    .join("\n");
  const decl = isPattern
    ? "const guideNavPatternItems: PublishGuideNavItem[] = ["
    : "const guideNavComponentItems: PublishGuideNavItem[] = [";
  queueText(file, insertBeforeArrayEnd(text, decl, block, "sampleMeta.ts"), crlf);
}

// 5. routes.tsx 라우트 (Button 라우트 바로 뒤에 추가)
{
  const file = p("src/routes/routes.tsx");
  let { text, crlf } = readText(file);
  const importAnchor = 'import SampleButtonPage from "@/publish/guide/components/sampleButton";';
  const childAnchor = `        handle: { title: getGuideChildTitle("button") },\n      },`;
  if (!text.includes(importAnchor) || !text.includes(childAnchor)) {
    throw new Error("routes.tsx: Button 라우트 기준 위치를 찾지 못함");
  }
  const imports = items
    .map(([n]) => `import Sample${n}Page from "@/publish/guide/components/sample${n}";`)
    .join("\n");
  const children = items
    .map(([n]) => {
      const route = isPattern ? `patterns/${kebab(n)}` : kebab(n);
      return `      {\n        path: "${route}",\n        element: <Sample${n}Page />,\n        handle: { title: getGuideChildTitle("${route}") },\n      },`;
    })
    .join("\n");
  text = text.replace(importAnchor, importAnchor + "\n" + imports);
  text = text.replace(childAnchor, childAnchor + "\n" + children);
  queueText(file, text, crlf);
}

for (const [file, content] of writes) {
  const rel = path.relative(root, file);
  if (dryRun) {
    console.log(`[dry-run] ${fs.existsSync(file) ? "수정" : "생성"} ${rel}`);
    continue;
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  console.log(`${rel}`);
}
console.log(
  `${dryRun ? "[dry-run] " : ""}${kind} ${items.length}개 완료. 다음: 구현, 샘플 내용, docs/components/{이름}.md, docs/components.md 행`,
);
