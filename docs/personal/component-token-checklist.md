# 컴포넌트 토큰 점검표 (`docs/personal/component-token-checklist.md`)

> 공통 컴포넌트가 `docs/component_token.md`(컴포넌트 토큰)를 따르는지 확인하는 **점검 양식**입니다.
> 사람이 쓰는 용도이며 AI 작업 규칙(SSOT)이 아닙니다. 기준이 바뀌면 `component_token.md`가 우선입니다.
> 결과 표기: `O` 맞음 · `X` 어긋남(비고에 내용) · `-` 해당 없음

---

## 1. 점검 항목

| # | 점검 | 근거 (`component_token.md`) |
| --- | --- | --- |
| 1 | Prop 이름이 속성 이름 사전에 있는 이름이다 (`tone`·`variant`·`size`·`shape`·`status`·`type`·`checked`·`icon`·텍스트 속성) | 2장 |
| 2 | Prop 이름은 camelCase, 값은 소문자 kebab-case, 참/거짓은 `true`·`false`다 | 1.1 |
| 3 | 이전 이름이 남아 있지 않다 (`color`, `primary`, `filled`, `outlined`, `capsule`, `box`, `rounded`, `active`, `tinted`, `text` variant 등) | 8.1 |
| 4 | `tone` 값은 `brand`·`neutral`·`ai`·`success`·`warning`·`danger`만 쓴다. 강도 값(`brand-strong` 등)은 컴포넌트 문서에 정의돼 있다 | 3장 |
| 5 | 동작 버튼의 `variant`는 `solid`·`soft`·`outline`·`ghost`만 쓴다. 그 밖의 `variant` 값(모양 종류)은 컴포넌트 문서에 정의돼 있다 | 4장 |
| 6 | `size`는 `lg`·`md`·`sm`(늘릴 때만 `xs`·`xl`)이고, 높이는 44·36·32 (`--size-control-*`)다 | 5장 |
| 7 | 안에 쓰는 아이콘 크기가 규칙과 맞다 (`lg`·`md` 버튼 → `sm` 20, `sm` 버튼 → `xs` 16) | 5장 |
| 8 | `shape`는 Figma에 그 속성이 있을 때만 두고, 값은 `round`·`square`다 | 6장 |
| 9 | `state` Prop이 없다. hover·focused·pressed는 CSS(`:hover`·`:focus-visible`·`:active`)로 처리한다 | 7.1 |
| 10 | 상태 Prop 이름이 맞다: `invalid`·`disabled`·`readOnly`·`loading`, 선택은 `aria-current`·`aria-pressed`·`selected` | 7.1 |
| 11 | 값이 하나뿐인 Figma 속성을 Prop으로 만들지 않았다 | 7.1 |
| 12 | `type`은 입력 필드의 HTML input `type`에만 쓴다 | 2장 |
| 13 | 아이콘 표시를 `hasIcon` 같은 참/거짓 Prop으로 두지 않고 `icon` Prop 유무로 정한다 | 2장 |
| 14 | 내용(이미지·아이콘·붙임 요소)으로 저절로 정해지는 종류를 Prop으로 만들지 않았다 (예: Avatar 사진·이니셜) | 2장 |
| 15 | 역할이 다른 것을 한 컴포넌트의 Prop으로 섞지 않았다 (예: WorkspaceTab 추가 버튼 → Button `iconOnly`) | 2장 |
| 16 | 8.2의 대응 없는 토큰(`accent`, `danger` 동작 버튼, `attached`)을 쓰면 기존 사용처뿐이다 | 8.2 |
| 17 | 기본값이 9.2와 맞다 (동작 버튼 `outline`+`md`, 아이콘 버튼 `ghost`+`sm`, 표시 `neutral`+`round`) | 9.2 |
| 18 | 코드 Props·값과 `docs/components/{이름}.md` 설명이 같다 | 1장 |
| 19 | 같은 뜻을 다른 컴포넌트와 다른 이름으로 쓰지 않는다 | 1장 |

## 2. 점검 결과

- 대상: `src/components/ui` 47개를 ABC순으로 5개씩 (10차). `patterns`와 레이아웃(PageChangePanel)은 ui 점검 뒤에 따로 진행
- 제외: Portal·ScrollArea·SwiperCustom (토큰 Props 없음, 기능만 하는 컴포넌트)
- 삭제(12-13): CapsuleButton·IconButton·RemoveButton(→ Button), Collapsible(→ Accordion)
- 확인할 곳: 코드 `src/components/ui/{이름}/{이름}.tsx`, 문서 `docs/components/{이름}.md`, 목록 `docs/components.md`

### 2.1 1차 (2026-12-13)

| # | Accordion | AiButton | AiMessage | AlertDialog | Avatar |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |
| 6 | | | | | |
| 7 | | | | | |
| 8 | | | | | |
| 9 | | | | | |
| 10 | | | | | |
| 11 | | | | | |
| 12 | | | | | |
| 13 | | | | | |
| 14 | | | | | |
| 15 | | | | | |
| 16 | | | | | |
| 17 | | | | | |
| 18 | | | | | |
| 19 | | | | | |

**비고 (X 항목)**

| 컴포넌트 | # | 내용 | 고칠 곳 |
| --- | --- | --- | --- |
| | | | |
