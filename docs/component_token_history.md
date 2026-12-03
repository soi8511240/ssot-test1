# docs/component_token.md 변경 기록 (`docs/component_token_history.md`)

> `docs/component_token.md`의 결정·변경 기록입니다. 새 기록은 아래 표에 한 줄씩 추가합니다. 관련 커밋·작성자 기재 규칙은 `AGENTS.md` 5장을 따릅니다.

| 날짜 | 결정 | 이유 | 관련 커밋 | 작성자 |
|---|---|---|---|---|
| 2026-12-02 | 1장 결정 기록 위치를 `docs/design_history.md`에서 `AGENTS.md` 5장 참조로 변경(확정 문서 수정, 사용자 승인) | 결정 기록을 한 파일(`design_history.md`)에 모으지 않고 문서 이름을 따라 관리하기 위해(사용자 결정) | 342dc75 | soi8511240 |
| 2026-12-02 | 상태를 `초안` → `확정`으로 올렸다가 다시 `초안`으로 내림. 4장 아이콘 크기 문장의 `(미정)` 표시 삭제(`docs/phase.md` 1장: 문장 속 임시 표시 금지). 걸린 보류: P5(아이콘 크기 토큰) | 1단계 확정 대상이지만 아직 확정 수준에 못 미친다고 판단(사용자 결정). 다시 올릴 조건은 정하지 않음 | 96e5cf4 | soi8511240 |
| 2026-12-03 | Figma(Design-test) 기준 반영: 3장 variant `soft` 추가·`ghost` 글자 버튼 허용·`text` 밑줄 옵션, 4장 size 높이 `lg` 56·`md` 48·`sm` 32(`base` 36 삭제, 입력·선택창은 `lg`), 5장 shape `capsule`·`rounded`·`square`(버튼 기본 `capsule`, 입력 기본 `rounded`), 7.1·7.2 기본값 갱신 | Figma 컴포넌트 variant와 우리 Props 대조 결정(사용자 승인: 높이는 기존 값을 Figma 값으로 바꿈) | 46adaa5 | soi8511240 |
