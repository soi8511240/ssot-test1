# docs/components/Button.md 변경 기록 (`docs/components/Button_history.md`)

> `docs/components/Button.md`의 수정 기록입니다. 새 기록은 아래 표에 한 줄씩 추가합니다. 관련 커밋·작성자 기재 규칙은 `AGENTS.md` 5장을 따릅니다.

| 날짜 | 결정 | 이유 | 관련 커밋 | 작성자 |
|---|---|---|---|---|
| 2026-12-03 | Figma(Design-test) 기준 반영: size 높이 56·48·32, shape 값 capsule·rounded·square, variant soft 추가, ghost 글자 버튼 허용, text underline 옵션 | Figma 컴포넌트 토큰 대조 결정(사용자 승인) | 46adaa5 | soi8511240 |
| 2026-12-03 | 글자를 텍스트 스타일 토큰으로: CTA(`shape="rounded"`) default 18·md 16 ExtraBold, 그 밖의 default·md 16 Bold, sm 13 Bold. 아이콘 포함 버튼·`text`의 500 굵기 제거(700) | Figma `button/cta`·`button/action` 글자 대조(사용자 결정) | 46adaa5 | soi8511240 |
| 2026-12-07 | Figma `Test-AI-Native-Sales` Button(node `7:30`)으로 전면 교체: `variant` `default`·`outline`·`soft`·`text`·`ghost` → `solid`·`outline`·`soft`·`ghost`, `size` `default`56·`md`48·`sm`32 → `lg`44·`md`36·`sm`32, `icon` Prop 추가(글자 앞 아이콘), `color`·`shape`·`iconSize`·`underline` 삭제(아이콘 전용은 IconButton, 글자형은 LinkButton). 쓰는 곳의 옛 Props를 새 이름으로 바꿈(`text` → `ghost`, 아이콘만 있는 버튼은 정사각형으로 그려짐). 글자·모양 표를 Figma 기준으로 다시 씀 | 새 디자인 원본 적용 순서 5번, `docs/components.md` "Button: Figma variant·size" 승인(사용자 결정) | 7056bdb | soi8511240 |
| 2026-12-13 | `iconOnly`(아이콘만, `icon`·`aria-label` 필수), `size` `xs` 20(iconOnly 전용), `shape` `square`·`round` 추가. Figma IconButton·RemoveButton·CapsuleButton을 이 컴포넌트로 그림(CapsuleButton의 그림자·16px 아이콘은 없음) | 사용자 결정 (2026-12-13): IconButton·RemoveButton·CapsuleButton은 Button으로 처리, Collapsible 삭제 | 52d5dff | soi8511240 |
