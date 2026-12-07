# CountBadge

> 파일: `src/components/ui/CountBadge/CountBadge.tsx` (+ `CountBadge.module.css`) · 가이드: `/guide/count-badge` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `CountBadge`(node `23:1051`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { CountBadge } from "@/components/ui";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `count` | `number` · `string` | (필수) | 표시할 숫자 (Figma `count`) |
| `tone` | `brand` · `brand-strong` · `brand-subtle` | `brand` | 의미 색의 진하기 (`docs/component_token.md` 3장) |
| 그 외 | `aria-label`, `id` 등 `<span>` 속성 | | 그대로 전달 (`children`은 받지 않음) |

## Figma → 코드 이름

| Figma | 코드 |
| --- | --- |
| `count` (텍스트) | `count` |
| `tone` | `tone` (값 이름 같음) |

## 모양

| tone | 배경 | 글자 |
| --- | --- | --- |
| `brand` | `--color-bg-brand` | `--color-text-inverse` |
| `brand-strong` | `--color-bg-brand-strong` | `--color-text-inverse` |
| `brand-subtle` | `--color-bg-brand-subtle` | `--color-text-brand` |

- 높이 20(`--size-element-md`), 최소 폭 20, 알약형(`--radius-full`), 글자 `label/sm-strong` 13·500.
- 한 자리 숫자는 20×20 원입니다. 두 자리 이상(`12`, `99+`)은 좌우로 늘어납니다. 좌우 여백은 6(`--spacing-6`)입니다.

## 접근성

- 숫자만 읽히므로 무엇의 개수인지 알 수 있게 글자 옆에 둡니다. 글자 없이 단독으로 쓰면 `aria-label`(예: `"읽지 않은 알림 3개"`)을 줍니다.
- 개수가 실시간으로 바뀌어 알려야 하면 감싼 영역에 `aria-live`를 둡니다. 배지 자체에는 넣지 않습니다.

## 하면 안 되는 것

- `className`으로 색·크기 바꾸기 → `tone`을 씁니다.
- 상태(오류·완료) 표시에 쓰기 → 상태는 `StatusDot`·Badge를 씁니다. CountBadge는 개수 전용입니다.
- 누를 수 있는 요소로 쓰기 → 버튼 안에 넣어 씁니다.

## Figma와 다른 점

- Figma는 폭 20 고정(좌우 여백 8)이라 두 자리 숫자 모양이 없습니다. 코드는 최소 폭 20 + 좌우 여백 6으로 두 자리 이상을 늘려 그립니다(가정).
