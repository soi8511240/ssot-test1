# docs/components/Table.md 변경 기록 (`docs/components/Table_history.md`)

> `docs/components/Table.md`의 수정 기록입니다. 새 기록은 아래 표에 한 줄씩 추가합니다. 관련 커밋·작성자 기재 규칙은 `AGENTS.md` 5장을 따릅니다.

| 날짜 | 결정 | 이유 | 관련 커밋 | 작성자 |
|---|---|---|---|---|
| 2026-12-03 | `variant="default"` 칸 높이 48 → 42, `vertical` 위쪽 머리글 줄 60. `TableHead`·`TableCell`에 `align`(`left`·`center`·`right`) 추가. 칸 오른쪽 선은 자동 유지 | Figma(Design-test) 컴포넌트 토큰 대조 결정(사용자 승인) | 46adaa5 | soi8511240 |
| 2026-12-03 | 글자: 머리글 14 Bold·칸 14 Regular, 줄 높이 16px 고정 → 1.3 | Figma `cell` 글자 대조(사용자 결정) | 46adaa5 | soi8511240 |
| 2026-12-07 | Figma `TableCell`(Primitives 8:900)에 맞춰 `TableHead`·`TableCell` 모양 변경: 칸 높이 42·60 → 44, 여백 8·16 → 12·20, 칸 아래 선(`--color-border-default`)만 두고 `default`의 세로선 제거, 머리글 글자 14·500 → `label/sm-strong` 13·500. `TableCell`에 `strong`(Figma `type=body-strong`) 추가. `sub`는 Figma에 없어 기존 모양 유지 | Figma 디자인 원본 반영, TableCell은 새 컴포넌트 대신 기존 Table 조각에 대응(사용자 결정) | 7056bdb | soi8511240 |
| 2026-12-07 | 본문의 `Input`·`InputGroup*`·`docs/components/Input.md` 참조를 `TextField`·`TextFieldGroup*`·`docs/components/TextField.md`로 바꿈 | Input → TextField 이름 변경(새 디자인 원본 적용 순서 5번, 사용자 승인)에 맞춤 | 7056bdb | soi8511240 |
| 2026-12-11 | `type`(`horizontal`·`vertical`) → `orientation`, `data-type` → `data-orientation` (`type`은 HTML input 전용) | `docs/component_token.md` 수정안 반영(사용자 결정, 2026-12-11) | 82c9e81 | soi8511240 |
