# docs/components/Select.md 변경 기록 (`docs/components/Select_history.md`)

> `docs/components/Select.md`의 수정 기록입니다. 새 기록은 아래 표에 한 줄씩 추가합니다. 관련 커밋·작성자 기재 규칙은 `AGENTS.md` 5장을 따릅니다.

| 날짜 | 결정 | 이유 | 관련 커밋 | 작성자 |
|---|---|---|---|---|
| 2026-12-02 | 알려진 제약의 아이콘 규칙 문장 참조를 `(docs/tasks.md Backlog)` → `(docs/pending.md P9)`로 변경 | `docs/tasks.md` Backlog 삭제로 참조 대상이 없어짐(사용자 결정) | 3178077 | soi8511240 |
| 2026-12-03 | SelectTrigger `size="default"` 높이 36→56·모서리 12, btnType 화살표 칸 56에 맞춤. `readOnly` Prop 추가(Root에서 받음, SelectSimple 전달, SelectMultiple 미지원) | Figma(Design-test) 컴포넌트 토큰 대조 결정(사용자 승인) | 46adaa5 | soi8511240 |

| 2026-12-03 | 글자: 트리거 16 Bold, `size="sm"` 14 Bold, `label` 14 Regular(compact). 목록·개수 표시는 굵기만 400·700으로 | Figma `input/dropdown` 글자 대조(사용자 결정) | 46adaa5 | soi8511240 |
| 2026-12-04 | `SelectTrigger`에 `label` Prop 추가(상자 안 왼쪽 레이블, 너비 80, `aria-labelledby` 연결). `SelectSimple`의 `label`을 상자 밖 왼쪽에서 상자 안 왼쪽으로 바꿈. 형태 표에 Figma 기본형 추가, 글자·접근성 안내 수정. `SelectMultiple`은 그대로 | Figma(Design-test) `input/dropdown` 기본형이 상자 안 왼쪽 레이블이라 Input `label`과 같이 맞추기로 함(사용자 결정) | 8dc2cfa | soi8511240 |
| 2026-12-07 | Figma Select(2008:1703)에 맞춰 트리거 높이 32·모서리 6·글자 14 Regular, 상태 색(focused 테두리 active, disabled·readonly 배경 subtle) 다시 정함. `invalid` Prop 추가(Select·SelectTrigger·SelectSimple·SelectMultiple), `size` Prop 삭제(높이 32 하나), 화살표·리셋 아이콘을 `Icon`(`chevron-down`·`cross-circle`)으로. 목록 모양은 그대로 | Figma 디자인 시스템 대조, Figma `state` → 코드 규칙(`docs/component_token.md` 7.1)(사용자 결정) | 7056bdb | soi8511240 |
| 2026-12-11 | SelectTrigger `variant` `btnType` → `attached` (값은 kebab-case, 8.2 `attached` 토큰) | `docs/component_token.md` 수정안 반영(사용자 결정, 2026-12-11) | 82c9e81 | soi8511240 |
