# Chip

> 파일: `src/components/ui/Chip/Chip.tsx` (+ `Chip.module.css`) · 가이드: `/guide/chip` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `Chip`(node `127:8126`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { Chip } from "@/components/ui";
```

눌러서 켜고 끄는 32px 선택 칩입니다(필터 등). `<button type="button" aria-pressed>` 토글 버튼으로 그려집니다.
상태·분류를 **보여 주기만** 하는 꼬리표는 `Badge`를 씁니다.

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `selected` + `onSelectedChange` | `boolean` / `(selected: boolean) => void` | — | 제어형 (Figma `selected`) |
| `defaultSelected` | `boolean` | `false` | 처음 선택 상태 (비제어형) |
| `children` | 글자 | — | 칩 글자 (Figma `label`) |
| `disabled` | `boolean` | `false` | 사용할 수 없는 상태 (투명도 40%) |
| 그 외 | `onClick`, `aria-*` 등 `<button>` 속성 | | 그대로 전달. `type` 기본값 `button` |

## 모양

| selected | 배경 | 테두리 | 글자 |
| --- | --- | --- | --- |
| `false` | `--color-bg-canvas` | `--color-border-strong` | `--color-text-tertiary` |
| `true` | `--color-bg-canvas` | `--color-border-brand` | `--color-text-brand` |

- 높이 32(`--size-control-sm`), 좌우 12, 끝까지 둥긂(`--radius-full`), 글자 `label/md-strong`(14·500).
- Figma에 없는 상태: hover는 미선택 칩만 `--color-bg-subtle`, `disabled`는 투명도 40%.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 예 |
| --- | --- | --- |
| 기본 | `<Chip>레이블</Chip>` / `<Chip defaultSelected>` | — |
| 필터 묶음 | `role="group"` + `aria-label` 부모 안에 여러 `Chip` (`selected`·`onSelectedChange`) | 상태 필터 (상담 예정·설계 완료) |
| 비활성 | `disabled` | 고를 수 없는 필터 |

## 접근성

- `aria-pressed`로 선택 상태가 전달됩니다. 색만으로 선택을 구분하지 않도록 글자를 꼭 넣습니다.
- 여러 칩을 묶으면 부모에 `role="group"`과 `aria-label`(예: "상태 필터")을 붙입니다.
- 키보드: Tab으로 이동, Enter·Space로 토글. 포커스 표시를 없애지 않습니다.

## 하면 안 되는 것

- `className`으로 색·높이·모서리·글자 굵기 바꾸기
- 누를 수 없는 상태 표시에 Chip 쓰기 → `Badge`
- 하나만 고르는 선택을 Chip으로 흉내 내기 → `Radio`
- 긴 문장 넣기 → 줄바꿈되지 않습니다(`nowrap`). 짧은 낱말만 넣습니다.
