# docs/components/DatePicker.md 변경 기록 (`docs/components/DatePicker_history.md`)

> `docs/components/DatePicker.md`의 수정 기록입니다. 새 기록은 아래 표에 한 줄씩 추가합니다. 관련 커밋·작성자 기재 규칙은 `AGENTS.md` 5장을 따릅니다.

| 날짜 | 결정 | 이유 | 관련 커밋 | 작성자 |
|---|---|---|---|---|
| 2026-12-03 | 트리거 높이 36→56·모서리 12, btnType 달력 칸 56에 맞춤. `readOnly` Prop 추가(세 컴포넌트 공통), 접근성 제약(aria-readonly 없음) 추가 | Figma(Design-test) 컴포넌트 토큰 대조 결정(사용자 승인) | 46adaa5 | soi8511240 |
| 2026-12-03 | `DateRangePickerTwoPickers` 두 칸이 한 칸 140px보다 좁아지면 위아래로 내려가도록 변경 (알려진 제약 아래 문장 추가) | 높이 56·여백 16으로 바뀐 뒤 좁은 폭(768)에서 날짜 글자가 칸 밖으로 넘침(render-lint A3) | 46adaa5 | soi8511240 |
| 2026-12-03 | 글자: 트리거 16 Bold. 달력 오늘 날짜 굵기 600→700 | Figma `input/date` 글자 대조, 굵기 3단계(사용자 결정) | 46adaa5 | soi8511240 |
| 2026-12-04 | `DatePicker`에 `label` Prop 추가(상자 안 왼쪽 레이블, 너비 80). 형태 표에 Figma 기본형 추가, 글자·접근성 안내 수정. `DateRangePicker`는 그대로 | Figma(Design-test) `input/date` 기본형이 상자 안 왼쪽 레이블이라 Input `label`과 같이 맞추기로 함(사용자 결정) | 8dc2cfa | soi8511240 |
| 2026-12-07 | Figma DatePicker(2008:1704)에 맞춰 트리거 높이 32·모서리 6·글자 14 Regular, 상태 색 다시 정함. `invalid` Prop 추가(세 컴포넌트), 기본 `formatString` `yyyy.MM.dd`→`yyyy-MM-dd`·기본 placeholder `YYYY-MM-DD`, 리셋 아이콘 `cross-circle`. btnType 달력 칸 32. 달력 팝업 모양은 그대로 | Figma 디자인 시스템 대조, Figma `state` → 코드 규칙(`docs/component_token.md` 7.1)(사용자 결정) | 7056bdb | soi8511240 |
| 2026-12-11 | `variant` `btnType` → `attached` (8.2 `attached` 토큰) | `docs/component_token.md` 수정안 반영(사용자 결정, 2026-12-11) | 82c9e81 | soi8511240 |
