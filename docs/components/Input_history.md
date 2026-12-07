# docs/components/Input.md 변경 기록 (`docs/components/Input_history.md`)

> `docs/components/Input.md`의 수정 기록입니다. 새 기록은 아래 표에 한 줄씩 추가합니다. 관련 커밋·작성자 기재 규칙은 `AGENTS.md` 5장을 따릅니다.

| 날짜 | 결정 | 이유 | 관련 커밋 | 작성자 |
|---|---|---|---|---|
| 2026-12-03 | 상자 높이 36→56·모서리 8→12(InputGroup 포함), 크기 절의 36px 기준 계산과 render-lint E1 예외 삭제. `shape`(`rounded`·`capsule`) Prop 추가, 상자 안 레이블(`block-start` + `<label htmlFor>`) 형태·접근성 안내 추가, readOnly 배경(`--bg-box`) 추가 | Figma(Design-test) 컴포넌트 토큰 대조 결정(사용자 승인) | 46adaa5 | soi8511240 |
| 2026-12-03 | 글자를 텍스트 스타일 토큰으로: 값·placeholder·단위 글자 16 Bold(줄 높이 24), 상자 안 레이블 14 Regular(줄 높이 18 유지), btnType 입력값 16 Bold·나머지 14 Regular. "글자 크기는 그대로" 문장 삭제 | Figma `input/text` 글자 대조(사용자 결정) | 46adaa5 | soi8511240 |
| 2026-12-04 | `label` Prop 추가(상자 안 왼쪽 레이블, 너비 80, 자동 id 연결). "쓸 수 있는 형태" 표 맨 앞을 Figma 기본형(`Input label`)으로, 왼쪽 레이블 + 단위 형태 추가, 크기 표에 레이블 글자·여백 추가, 접근성의 "컴포넌트에 라벨 기능이 없음" 문장 수정 | Figma(Design-test) `input/text`의 기본형이 상자 안 왼쪽 레이블(`showLabel`)이라 컴포넌트 Prop으로 맞추기로 함(사용자 결정) | c79b7b9 | soi8511240 |
| 2026-12-07 | `Input` → `TextField`로 이름 변경(폴더 `src/components/ui/TextField/`, 하위 `InputGroup*` → `TextFieldGroup*`, 문서 `docs/components/TextField.md`, 가이드 `/guide/text-field`). Figma TextField(2008:1702)에 맞춰 높이 32·모서리 6·글자 14 Regular로 다시 씀. Figma `type`은 Prop 없이 `suffix`·`search` Prop 조합, `state`는 `invalid`·`disabled`·`readOnly`·CSS로 표현. `shape` Prop 삭제. 이후 기록은 이 파일에 이어서 적음 | Figma 디자인 시스템과 이름·모양을 맞춤(사용자 결정) | 7056bdb | soi8511240 |
