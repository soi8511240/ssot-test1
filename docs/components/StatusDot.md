# StatusDot

> 파일: `src/components/ui/StatusDot/StatusDot.tsx` (+ `StatusDot.module.css`) · 가이드: `/guide/status-dot` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `StatusDot`(node `8:554`), 2026-12-07. 토큰 이름: `docs/component_token.md` 7.2. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { StatusDot } from "@/components/ui";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `status` | `active` · `warning` · `success` | `active` | 업무 데이터 상태 (`docs/component_token.md` 7.2) |
| `label` | `string` | — | 화면낭독기용 대체 텍스트. 화면에는 보이지 않습니다. 없으면 점은 장식(`aria-hidden`) |
| 그 외 | `id` 등 `<span>` 속성 | | 그대로 전달 (`children`은 받지 않음) |

## Figma → 코드 이름

| Figma | 코드 |
| --- | --- |
| `status` | `status` (값 이름 같음) |
| (없음) | `label` — 접근성용으로 코드에만 추가 |

## 모양

| status | 색 | 뜻 |
| --- | --- | --- |
| `active` | `--color-status-info-base` | 진행 중 |
| `warning` | `--color-status-warning-base` | 확인 필요 |
| `success` | `--color-status-success-base` | 완료 |

- 8×8 원(`--spacing-8`, `--radius-full`).
- Figma는 색을 넣은 SVG 원이지만, 코드는 같은 크기의 원을 CSS 배경색(위 토큰)으로 그립니다. Figma 설명(`active=color.status.info` 등)의 토큰을 그대로 써서 다크모드에서도 토큰대로 바뀝니다.

## 접근성

- **색만으로 상태를 알리지 않습니다.** 옆에 상태 글자("진행 중")를 함께 보여 주는 것이 기본입니다. 이때 점은 장식이라 `label`을 주지 않습니다.
- 글자 없이 점만 둘 때는 `label`을 반드시 줍니다.
    - 예: `<StatusDot status="success" label="완료" />` → 화면에 숨긴 글자 "완료"가 읽힙니다.

## 하면 안 되는 것

- `className`으로 색·크기 바꾸기 → `status`를 씁니다. (ConditionChip 안 6px 점은 ConditionChip 내부에서만 크기를 바꿉니다)
- 점만 두고 `label`도 상태 글자도 없이 쓰기
- 누를 수 있는 요소로 쓰기
