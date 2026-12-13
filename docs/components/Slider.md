# Slider

> 파일: `src/components/ui/Slider/Slider.tsx` (+ `Slider.module.scss`, `Slider.variants.ts`) · 가이드: `/guide/slider` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-02). 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { Slider } from "@/components/ui";
import type { SliderProps } from "@/components/ui";
```

Radix Slider 기반입니다. 값은 항상 **숫자 배열**이고, 배열 길이만큼 손잡이(thumb)가 생깁니다. (1개: 단일 값, 2개: 범위)

## Props

**Slider** (Radix `Slider.Root` 속성 + `size`)

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `value` + `onValueChange` | `number[]` / `(value: number[]) => void` | — | 제어형 (값은 부모 `useState`) |
| `defaultValue` | `number[]` | — | 처음 값 (비제어형) |
| `onValueCommit` | `(value: number[]) => void` | — | 드래그를 놓거나 키 입력이 끝났을 때 한 번 |
| `min` · `max` | `number` | `0` · `100` | 최솟값 · 최댓값 |
| `step` | `number` | `1` | 이동 단위 |
| `minStepsBetweenThumbs` | `number` | `0` | 범위일 때 두 손잡이 사이 최소 간격 (`step` 단위) |
| `size` | `sm` · `md` · `lg` | `md` | 트랙 두께·손잡이 크기 |
| `orientation` | `horizontal` · `vertical` | `horizontal` | 방향. `vertical`은 높이가 있는 부모가 필요 |
| `inverted` | `boolean` | `false` | 값 방향 반전 |
| `disabled` | `boolean` | `false` | 비활성 (전체 반투명 0.5) |
| `thumbLabels` | `string[]` | 없음 | 손잡이마다 붙일 읽기 이름(`aria-label`). 값 배열과 같은 순서. 예: `["최소 보험료", "최대 보험료"]` |
| 그 외 | `name`, `dir`, `aria-*` 등 | | 바깥 `span`에 전달 (손잡이에는 전달되지 않음) |

- `sliderRootVariants`(cva)도 내보냅니다. 페이지에서 직접 쓸 일은 없습니다.
- **폼 라이브러리(React Hook Form 등):** `Controller`로 `value`·`onValueChange`(값은 `number[]`)·`onBlur`·`name`·`disabled`를 연결합니다. (`ref`는 바깥 `span`에 붙어, 오류 시 자동 포커스는 되지 않습니다)

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 단일 값 | `defaultValue={[50]}` | 보장 비율 |
| 범위 | `defaultValue={[25, 75]}` + `minStepsBetweenThumbs` | 보험료 범위 검색 |
| 크기 | `size="sm"` · `"md"` · `"lg"` | |
| 세로 | `orientation="vertical"` + 높이가 있는 부모 | |
| 제어형 | `value` + `onValueChange`, 값은 옆에 글자로 표시 | 납입 기간 선택 후 값 표시 |
| 비활성 | `disabled` | |

```tsx
const [value, setValue] = useState([40]);

<div className="flex w-full max-w-md flex-col gap-2 px-2">
  <Slider value={value} onValueChange={setValue} max={100} step={1} thumbLabels={["보장 비율"]} />
  <span className="text-sm font-medium text-font-b">값: {value[0]}</span>
</div>
```

## 크기

| 항목 | `sm` | `md` | `lg` |
| --- | --- | --- | --- |
| 트랙 두께 (`.sliderTrack`) | 4px | 6px | 8px |
| 손잡이 (`.sliderThumb`) | 14 × 14px | 16 × 16px | 20 × 20px |

- 가로일 때 폭은 부모를 꽉 채웁니다(`width: 100%`). 폭은 부모의 `className`(`max-w-md` 등)으로 정합니다.
- 세로일 때 최소 높이는 `11rem`(176px)이고 부모 높이를 채웁니다(`height: 100%`).
- 색: 트랙 `--bg-container`, 채워진 구간 `--primary`, 손잡이 `--bg-base` + `--primary` 테두리.

## 접근성

- Radix가 손잡이마다 `role="slider"`, `aria-valuemin`·`aria-valuemax`·`aria-valuenow`, 방향키·`Home`·`End`·`PageUp`·`PageDown` 이동을 자동으로 넣어 줍니다.
- 지금 값을 화면에 글자로 함께 보여 줍니다. (가이드 "제어 상태" 예시처럼)
- **손잡이 이름은 `thumbLabels`로 붙입니다.** `Slider`에 준 `aria-label`은 바깥 `span`에만 붙고 손잡이(`role="slider"`)에는 가지 않습니다. 범위에서 `thumbLabels`를 빼면 Radix 기본값(영어 `"Minimum"`·`"Maximum"`)으로 읽힙니다.
- 단위가 있는 값(원, 년)도 손잡이는 숫자만 읽습니다(`aria-valuetext`를 넘길 방법이 없음). 단위는 옆의 보이는 글자로 알려 줍니다.

## 하면 안 되는 것

- 세로일 때 높이는 예외로 `className`(가이드의 `min-h-44`)으로 맞춰도 됩니다.
- `value`·`defaultValue`에 숫자 하나(`50`) 넘기기 → 배열(`[50]`)로 넘깁니다.
- `value`·`defaultValue` 없이 쓰기 → 손잡이를 2개 만들지만 값은 1개라 하나는 숨겨집니다. 항상 배열로 처음 값을 넘깁니다.
- 높이가 없는 부모 안에서 `orientation="vertical"` 쓰기 → 최소 높이(176px)로만 그려집니다.

## 알려진 제약

- `<label htmlFor>`로 손잡이에 이름을 연결할 수는 없습니다. `thumbLabels`를 씁니다.
- 손잡이 `:disabled` 스타일은 적용되지 않습니다(손잡이가 `span`). 비활성 모양은 바깥의 반투명 0.5로만 보입니다.
