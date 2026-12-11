# docs/component_token.md 변경 기록 (`docs/component_token_history.md`)

> `docs/component_token.md`의 결정·변경 기록입니다. 새 기록은 아래 표에 한 줄씩 추가합니다. 관련 커밋·작성자 기재 규칙은 `AGENTS.md` 5장을 따릅니다.

| 날짜 | 결정 | 이유 | 관련 커밋 | 작성자 |
|---|---|---|---|---|
| 2026-12-02 | 1장 결정 기록 위치를 `docs/design_history.md`에서 `AGENTS.md` 5장 참조로 변경(확정 문서 수정, 사용자 승인) | 결정 기록을 한 파일(`design_history.md`)에 모으지 않고 문서 이름을 따라 관리하기 위해(사용자 결정) | 342dc75 | soi8511240 |
| 2026-12-02 | 상태를 `초안` → `확정`으로 올렸다가 다시 `초안`으로 내림. 4장 아이콘 크기 문장의 `(미정)` 표시 삭제(`docs/phase.md` 1장: 문장 속 임시 표시 금지). 걸린 보류: P5(아이콘 크기 토큰) | 1단계 확정 대상이지만 아직 확정 수준에 못 미친다고 판단(사용자 결정). 다시 올릴 조건은 정하지 않음 | 96e5cf4 | soi8511240 |
| 2026-12-03 | Figma(Design-test) 기준 반영: 3장 variant `soft` 추가·`ghost` 글자 버튼 허용·`text` 밑줄 옵션, 4장 size 높이 `lg` 56·`md` 48·`sm` 32(`base` 36 삭제, 입력·선택창은 `lg`), 5장 shape `capsule`·`rounded`·`square`(버튼 기본 `capsule`, 입력 기본 `rounded`), 7.1·7.2 기본값 갱신 | Figma 컴포넌트 variant와 우리 Props 대조 결정(사용자 승인: 높이는 기존 값을 Figma 값으로 바꿈) | 46adaa5 | soi8511240 |
| 2026-12-07 | 디자인 원본을 Figma `Test-AI-Native-Sales`로 바꿔 Props 이름 체계 전면 정리. 속성 이름 사전(2장)·이름 규칙(1.1) 추가. color → `tone`(`brand`·`neutral`·`ai`·`success`·`warning`·`danger`), variant `filled`·`outlined` → `solid`·`outline`(`soft`·`ghost` 유지), size 높이 `lg` 44·`md` 36·`sm` 32(`--size-control-*`), shape `capsule`·`box`, Figma `state` → 코드 처리표(7.1)와 `status`(7.2) 추가. Figma에 없는 기존 토큰(`secondary`·`info`·`accent`·`danger` 버튼·`tinted`·`text`·`rounded`·`square`·`attached`·`single`·`multiple`)과 이전 이름 대응은 8장으로 분리. 선택 순서는 9장으로 옮기고 새 이름으로 고침 | 새 디자인 원본 적용 순서 3번. Figma에 없는 토큰은 삭제하지 않고 별도 표로 분리, 이번에는 문서만 고치고 코드 Props·`docs/components/*.md`는 공통 컴포넌트 단계에서 맞춤(사용자 결정) | ba34b97 | soi8511240 |
| 2026-12-07 | 5장 아이콘 크기 문장에 `Icon` `size` 값(`xs`16·`sm`20·`md`24·`lg`44)과 버튼 안 아이콘 크기 규칙 추가, 보류 P5 해결 | 공통 컴포넌트 작업(적용 순서 5번)에서 Icon 크기를 Figma 크기로 다시 정함(사용자 결정) | 7056bdb | soi8511240 |
| 2026-12-11 | 수정안(`personal/component-token-draft.md`)을 원본에 반영. 2장 사전에 값 목록 추가, `type`은 HTML input 전용(종류 구분은 `variant`·속성 없음·컴포넌트 분리), shape `capsule`·`box` → `round`·`square`, state `active` → `selected`, 7.1에 `pressed`·`dragged`·`loading` 추가, size는 `xs`·`xl`로만 확장, 8.1 이전 이름 대응에 shape·state·`type` 행 추가, 8.2에서 열림 방식(`single`·`multiple`)과 9.2 기본값 행 삭제, 1장에 a2ui 대응 위치·값 목록 동기화 규칙 추가. 머리말 "Figma 이름 그대로"를 "기본으로 하되 규칙과 다르면 바꿈"으로 고침 | 12-07 정한 방향(이름·props는 우리 사전 기준, shape는 M3 이름)을 확정(사용자 결정). 샘플 소스의 Props 통일 목적 | 82c9e81 | soi8511240 |
