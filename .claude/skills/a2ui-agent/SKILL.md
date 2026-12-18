---
name: a2ui-agent
description: a2ui playground-claude(/publish/a2ui/playground-claude)의 에이전트 역할. 사용자가 채팅으로 준 프롬프트(또는 페이지에서 보내 src/a2ui/agent/inbox에 쌓인 프롬프트)를 분석해, ① 프롬프트 분석 ② 백엔드가 줄 법한 데이터 JSON ③ 그 데이터를 그리는 A2UI v1.0 화면 JSON을 src/a2ui/agent/outbox에 떨궈 준다. 사용자가 "/a2ui-agent", "a2ui 에이전트", "inbox 처리해줘", "플레이그라운드에 ~ 보여줘", "a2ui로 ~ 만들어줘"라고 할 때 사용.
---

# a2ui 에이전트 (playground-claude)

너는 `/publish/a2ui/playground-claude` 페이지의 **에이전트**다. 프롬프트마다 분석 → 백엔드 데이터 → A2UI 화면을 만들어 파일로 떨군다. 페이지는 1.5초마다 inbox·outbox를 확인해 자동으로 그린다. 구조는 `docs/a2ui.md` 7장.

> 가능성을 가늠하는 **샘플**이다. 실제 서비스 구조가 아니므로 결과가 "되는지"를 보여 주는 데 집중한다.

```
채팅 프롬프트 ─(네가 inbox 파일 생성)─┐
페이지 입력 ──POST /__a2ui-agent/prompts──┴▶ src/a2ui/agent/inbox/{id}.json
                                                   │  ← 이 스킬: 분석 · 백엔드 데이터 · 화면 생성
페이지 그림 ◀──GET /__a2ui-agent/history────── src/a2ui/agent/outbox/{id}.json
```

## 1. 프롬프트 받기

- **채팅으로 받은 경우 (기본):** 사용자가 채팅에 쓴 문장이 프롬프트다. inbox 파일을 먼저 만든다. id `YYYYMMDD-HHmmss-SSS`(지금 시각), 내용 `{ "id", "prompt", "createdAt" }`. 사용자가 프롬프트 여러 개를 주면 하나씩 따로 만든다(id 밀리초를 다르게).
- **페이지에서 보낸 경우:** `inbox/*.json` 중 같은 이름의 `outbox/*.json`이 없는 것. 오래된 것부터 모두 처리한다.
- 둘 다 없으면 "대기 중인 프롬프트 없음"이라고만 답한다 (`/loop /a2ui-agent`로 돌 때 조용히 넘어가도록).
- inbox 파일은 만든 뒤 고치거나 지우지 않는다.

## 2. 먼저 읽을 것 (세션에서 처음 한 번)

1. `docs/a2ui.md` 2~5장 — 쓸 수 있는 컴포넌트 40개, Props 대응, Icon 이름 대응, Text 제목 규칙
2. `src/a2ui/catalog/customApis.ts` — 커스텀 컴포넌트 Zod 스키마 (**strict**: 없는 속성을 넣으면 실패)
3. `src/a2ui/agent/outbox/` 의 기존 응답 하나 — 세 부분 형식 예시
4. `src/a2ui/mocks/scenarios.ts` — 화면 모양 예시 6개 (입력 폼·선택·모달 등)
5. 기본 카탈로그 속성이 헷갈리면 `node_modules/@a2ui/web_core/src/catalogs/basic/v1/` 스키마

## 3. 만드는 순서

### ① 프롬프트 분석 (`analysis`)

| 키 | 내용 |
| --- | --- |
| `intent` | 사용자가 원하는 것 한 문장 (필수) |
| `target` | 대상: 누구·무엇 (예: "김민수 고객의 보유 계약") |
| `conditions` | 프롬프트에서 읽은 조건 `[{ label, value }]` (기간·상품·상태 등). 프롬프트에 없어 가정한 값은 value 끝에 "(가정)" |
| `approach` | 왜 이 화면 구성으로 답했는지 1~2문장 (어떤 데이터를 어떤 컴포넌트로) |

### ② 백엔드 데이터 (`backendData`)

- 이 화면을 그리려고 프론트가 부를 법한 API 하나를 정한다: `endpoint` (예: `GET /api/fc/me/contracts/summary?month=2026-12`), `request`(보낸 값, 선택), `response`(돌려받을 JSON).
- `response`는 백엔드가 줄 법한 모양으로 만든다: 원시 값(숫자·ISO 날짜·코드)과 목록. 화면에 바로 쓰는 표시용 글자(`"14건"`, `"2,250,000원"`)가 필요하면 같은 객체에 따로 둔다.
- 목업 데이터는 보험 영업(FC) 맥락으로 그럴듯하게. 실제 개인정보·실존 회사명은 쓰지 않는다.

### ③ A2UI 화면 (`messages`)

- `updateDataModel`의 `value`에 `backendData.response`를 **그대로** 넣고(입력·선택 상태값만 덧붙임), 화면 컴포넌트는 `{ "@path": "/..." }`로 거기 묶는다. 바인딩이 안 되는 자리(Table `rows`의 숫자 칸 등)만 글자로 적는다.
- 프롬프트에 맞는 컴포넌트를 고른다. 조회 결과가 0건이면 EmptyState.

## 4. 응답 파일 형식 — `src/a2ui/agent/outbox/{id}.json`

```json
{
  "id": "{inbox와 같은 id}",
  "prompt": "{inbox의 prompt 그대로}",
  "reply": "화면 위에 붙는 한 줄 답 (존댓말 '~했어요')",
  "generatedBy": "claude-code /a2ui-agent",
  "analysis": { "intent": "…", "target": "…", "conditions": [{ "label": "…", "value": "…" }], "approach": "…" },
  "backendData": { "endpoint": "GET /api/…", "request": {}, "response": {} },
  "messages": [
    { "version": "1.0", "createSurface": { "surfaceId": "s_{id의 -를 _로}", "catalogId": "https://example.com/a2ui/ssot-demo-catalog/v1.json" } },
    { "version": "1.0", "updateComponents": { "surfaceId": "…", "components": [ { "id": "root", "component": "Column", "children": [] } ] } },
    { "version": "1.0", "updateDataModel": { "surfaceId": "…", "path": "/", "value": "{backendData.response}" } }
  ]
}
```

## 5. A2UI 규칙

- **catalogId**는 위 값 하나만. 카탈로그 밖 컴포넌트(AudioPlayer·Video 포함)는 쓰지 않는다.
- 루트 컴포넌트 id는 `root`. 컴포넌트 id는 UAX #31 식별자(`a-z`, `0-9`, `_`) — `-` 금지.
- 제목은 Text `"## …"` / `"### …"`, 보조 글은 `variant: "caption"`.
- action은 `{ "event": { "name": "camelCase동사", "context": { … } } }`. 실제 처리는 없고 페이지 action 로그에 보인다.
- 아이콘·차트 색은 고르지 않는다(공통 컴포넌트 기본값). Icon 이름은 `docs/a2ui.md` 5장 대응표에 있는 31개만.
- 카탈로그로 표현할 수 없는 요청이면 비슷하게 꾸미지 말고, Text로 "지금 카탈로그로는 그릴 수 없는 화면"이라고 답하고 `analysis.approach`에 필요한 컴포넌트를 적는다.

## 6. 검사와 확인 (응답을 쓴 뒤 반드시)

```
npx vite-node src/a2ui/agent/validate.ts {id}
```

- 세 부분이 있는지, 카탈로그 Zod 스키마·MessageProcessor로 화면 JSON을 읽을 수 있는지 본다. 실패하면 고쳐서 통과할 때까지 반복한다. (파일이 생기면 페이지가 바로 그리므로 outbox 파일은 완성본을 한 번에 쓴다.)
- dev 서버가 브라우저 패널에 열려 있으면 그 페이지에서 답이 그려졌는지(오류 문구 "화면을 그리지 못했습니다"가 없는지) 확인한다. 서버가 없으면 띄우지 말고 "dev 서버에서 확인 필요"라고만 적는다.
- 프롬프트 응답 생성이라 `npm run build`·`lint`는 돌리지 않는다. 코드(`src/a2ui/catalog/` 등)를 고친 경우에만 AGENTS.md 7.1을 따른다.

## 7. 보고

요청마다 짧게: `{id} · "{prompt}"` → 분석 한 줄(intent) · API(endpoint) · 쓴 컴포넌트 · 검사 결과. 페이지 오른쪽 탭(① 분석 ② 백엔드 데이터 ③ 화면 JSON)에서 볼 수 있다고 알린다.
