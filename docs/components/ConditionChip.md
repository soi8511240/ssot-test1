# ConditionChip

> 파일: `src/components/ui/ConditionChip/ConditionChip.tsx` (+ `ConditionChip.module.css`) · 가이드: `/guide/condition-chip` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `ConditionChip`(node `43:2196`), 2026-12-07. 토큰 이름: `docs/component_token.md` 7.2. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { ConditionChip } from "@/components/ui";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `label` | `ReactNode` | (필수) | 조건 이름 (Figma `label`, 예: "상품") |
| `value` | `ReactNode` | (필수) | 조건 값 (Figma `value`, 예: "종신보험") |
| `status` | `default` · `attention` | `default` | 업무 데이터 상태. `attention`은 확인이 필요한 조건 |
| `attentionLabel` | `string` | `"확인 필요"` | `attention`일 때 점에 붙는 화면낭독기용 글자 |
| 그 외 | `id` 등 `<span>` 속성 | | 그대로 전달 (`children`은 받지 않음) |

## Figma → 코드 이름

| Figma | 코드 |
| --- | --- |
| `label` (텍스트) | `label` |
| `value` (텍스트) | `value` |
| `status` | `status` (값 이름 같음) |
| (없음) | `attentionLabel` — 접근성용으로 코드에만 추가 |

## 모양

| status | 테두리 | 앞 장식 |
| --- | --- | --- |
| `default` | `--color-border-default` | 없음 |
| `attention` | `--color-status-warning-base` | 6px `StatusDot`(`warning`) |

- 높이 32(`--size-control-sm`), 좌우 여백 12, 간격 8, 알약형, 배경 `--color-bg-canvas`, 테두리 1px.
- 라벨: `label/sm-regular` 13·400, `--color-text-tertiary` / 값: `label/md-strong` 14·500, `--color-text-primary`.
- 안의 점은 `StatusDot`을 재사용하고, ConditionChip 스타일 파일에서만 6px로 줄입니다(Figma 그대로).

## 접근성

- 표시 전용(누를 수 없음)입니다. `<span>`으로 그려집니다.
- `attention`은 테두리 색만으로 알리지 않도록 점에 `attentionLabel`("확인 필요")이 화면에 숨긴 글자로 붙습니다.

## 하면 안 되는 것

- `className`으로 색·높이·테두리 바꾸기 → `status`를 씁니다.
- 필터 선택·삭제처럼 누르는 동작에 쓰기 → 누르는 칩은 `Chip`을 씁니다.
