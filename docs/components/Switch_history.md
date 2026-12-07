# docs/components/Switch.md 변경 기록 (`docs/components/Switch_history.md`)

> `docs/components/Switch.md`의 수정 기록입니다. 새 기록은 아래 표에 한 줄씩 추가합니다. 관련 커밋·작성자 기재 규칙은 `AGENTS.md` 5장을 따릅니다.

| 날짜 | 결정 | 이유 | 관련 커밋 | 작성자 |
|---|---|---|---|---|
| 2026-12-07 | Figma `Test-AI-Native-Sales` Switch(node `2008:1699`) 모양으로 교체: 36 × 20 한 가지, 켜짐 `--color-bg-brand`·꺼짐 `--color-bg-disabled`, 동그라미 16. Figma에 없는 `size`(`default`·`sm`)·`onLabel`·`offLabel` 삭제(가이드 샘플에서만 사용). `checked`·`onCheckedChange`·`disabled` Radix API 유지, disabled는 투명도 40% | 새 디자인 원본 적용, "Switch/Checkbox는 기존 Radix API 유지·Figma 모양만" 결정(사용자 결정) | 7056bdb | soi8511240 |
