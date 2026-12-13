# docs/components/Icon.md 변경 기록 (`docs/components/Icon_history.md`)

> `docs/components/Icon.md`의 수정 기록입니다. 새 기록은 아래 표에 한 줄씩 추가합니다. 관련 커밋·작성자 기재 규칙은 `AGENTS.md` 5장을 따릅니다.

| 날짜 | 결정 | 이유 | 관련 커밋 | 작성자 |
|---|---|---|---|---|
| 2026-12-07 | Figma `Test-AI-Native-Sales` 아이콘 48개(기본 41개 `currentColor`, Plump 7개 색 고정 `plump-*`)를 추가하고 `search`·`calendar`를 Figma 것으로 교체. `size` `sm`16·`md`24·`lg`48 → `xs`16·`sm`20·`md`24·`lg`44. 기본 색을 `text-text-tertiary`(className보다 우선) → `text-icon-default`(className으로 `text-icon-*` 지정 가능)로 바꿈. Figma에 없는 기존 아이콘 30개는 남겨 둠 | 새 디자인 원본 적용 순서 5번, "Icon: Figma 아이콘 교체" 승인, `size`는 Figma 크기로 다시 정함(사용자 결정) | 7056bdb | soi8511240 |
| 2026-12-11 | 추가 기본 아이콘 179개를 `IconName`에 등록하고 "쓸 수 있는 아이콘"에 묶음 설명 추가. 새 SVG의 고정 색 `#191B1D`를 `currentColor`로 바꿈. `_forward.svg`는 이름 규칙에 맞지 않아 제외 | 사용자가 추가한 아이콘을 a2ui Icon 대응에 쓰기 위해(사용자 결정). 색 토큰·다크모드를 따르도록 기존 기본 아이콘과 같은 방식으로 맞춤 | 78f862d | soi8511240 |
| 2026-12-13 | 아이콘 버튼 예시를 Button `iconOnly`로 바꿈 | 사용자 결정 (2026-12-13): IconButton·RemoveButton·CapsuleButton은 Button으로 처리, Collapsible 삭제 | 52d5dff | soi8511240 |
