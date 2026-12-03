# docs/components/Input.md 변경 기록 (`docs/components/Input_history.md`)

> `docs/components/Input.md`의 수정 기록입니다. 새 기록은 아래 표에 한 줄씩 추가합니다. 관련 커밋·작성자 기재 규칙은 `AGENTS.md` 5장을 따릅니다.

| 날짜 | 결정 | 이유 | 관련 커밋 | 작성자 |
|---|---|---|---|---|
| 2026-12-03 | 상자 높이 36→56·모서리 8→12(InputGroup 포함), 크기 절의 36px 기준 계산과 render-lint E1 예외 삭제. `shape`(`rounded`·`capsule`) Prop 추가, 상자 안 레이블(`block-start` + `<label htmlFor>`) 형태·접근성 안내 추가, readOnly 배경(`--bg-box`) 추가 | Figma(Design-test) 컴포넌트 토큰 대조 결정(사용자 승인) | 46adaa5 | soi8511240 |
| 2026-12-03 | 글자를 텍스트 스타일 토큰으로: 값·placeholder·단위 글자 16 Bold(줄 높이 24), 상자 안 레이블 14 Regular(줄 높이 18 유지), btnType 입력값 16 Bold·나머지 14 Regular. "글자 크기는 그대로" 문장 삭제 | Figma `input/text` 글자 대조(사용자 결정) | 46adaa5 | soi8511240 |
