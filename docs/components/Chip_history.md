# docs/components/Chip.md 변경 기록 (`docs/components/Chip_history.md`)

> `docs/components/Chip.md`의 수정 기록입니다. 새 기록은 아래 표에 한 줄씩 추가합니다. 관련 커밋·작성자 기재 규칙은 `AGENTS.md` 5장을 따릅니다.

| 날짜 | 결정 | 이유 | 관련 커밋 | 작성자 |
|---|---|---|---|---|
| 2026-12-07 | Figma `Test-AI-Native-Sales` Chip(node `127:8126`) 32px 선택 칩으로 전면 교체: `<button aria-pressed>` 토글, `selected`·`defaultSelected`·`onSelectedChange` 추가. 상태 꼬리표 variant(`tint`·`solid`·`stateYes`·`stateNo`·`iconData`)·`color`·`asChild` 삭제, 기존 사용처는 Badge(`tone`·`shape`)로 옮김 | "Chip은 Figma 선택 칩만, 상태·분류는 Badge로" 결정(사용자 결정) | 7056bdb | soi8511240 |
