# Select

> 파일: `src/components/ui/Select/Select.tsx` (+ `Select.module.css`) · 가이드: `/guide/select` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `Select`(node `2008:1703`, 트리거만), 2026-12-07. 펼쳐지는 목록은 Figma 디자인이 없어 기존 모양. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import {
  Select, SelectTrigger, SelectValue, SelectContent, SelectItem,
  SelectGroup, SelectLabel, SelectSeparator,
  SelectSimple, SelectMultiple,
} from "@/components/ui";
import type { SelectOption } from "@/components/ui";
```

Radix Select 기반입니다. 쓰는 방법은 세 가지입니다.

| 컴포넌트 | 언제 | 구성 |
| --- | --- | --- |
| `SelectSimple` | 상자 안 왼쪽 레이블이 붙는 한 줄 폼 | `label` + `options`만 넘김 |
| `Select` + 조각 | 라벨이 위에 오는 폼(다른 입력칸과 라벨 위치를 맞출 때), 그룹·구분선 | `Select` > `SelectTrigger` > `SelectValue` / `SelectContent` > `SelectItem` (예: `/publish/customer/list` 검색 조건) |
| `SelectMultiple` | 여러 개 선택 | `options` + `string[]` 값. Radix Select가 아니라 Popover 기반 |

## Props

**`Select`** (Radix `Select.Root` 속성 + 리셋)

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string` | 없음 | 선택 값 (제어형 / 비제어형) |
| `onValueChange` | `(value: string) => void` | 없음 | 값이 바뀔 때 |
| `disabled` | `boolean` | `false` | 전체 비활성 (Figma `state=disabled`) |
| `resetEnabled` | `boolean` | `false` | 값이 있을 때 트리거 오른쪽에 리셋 버튼(`cross-circle` 16) 표시 |
| `resetValue` | `string \| undefined` | `undefined` | 지운 뒤 값 (`undefined`면 placeholder 표시) |
| `onResetValue` | `(next) => void` | 없음 | 지우기를 눌렀을 때. **제어형이면 여기서 값을 비워야 합니다** (`resetValue`가 `undefined`면 `onValueChange`가 호출되지 않음) |
| `resetLabel` | `string` | `"리셋"` | 지우기 버튼 이름 |
| `readOnly` | `boolean` | `false` | 읽기전용 (Figma `state=readonly`). 값은 보이지만 목록이 열리지 않고 글자로 고르기도 막힘(포커스는 됨). 트리거에 `aria-readonly`·`data-readonly`, 리셋 숨김. **Root(`Select`)에서 받음** — 조각 구성이든 `SelectSimple`이든 같은 곳 |
| `invalid` | `boolean` | `false` | 오류 상태 (Figma `state=error`). 트리거에 `aria-invalid`가 붙음. `SelectTrigger invalid`로 트리거마다 바꿀 수도 있음 |

**`SelectTrigger`**

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `label` | `ReactNode` | 없음 | 상자 안 **왼쪽** 레이블 (Figma에 없음, 기존 기능 유지). 너비 80, `aria-labelledby`로 트리거 이름이 됨 |
| `invalid` | `boolean` | Root 값 | 오류 상태. 생략하면 `Select`의 `invalid`를 따름 |
| `variant` | `attached` | 없음 | 화살표를 32×32 별도 칸으로 분리한 모양 (Figma에 없음, 기존 기능 유지) |
| `id` | `string` | | `<label htmlFor>` 연결용 |

- `SelectValue`: `placeholder`. `SelectItem`: `value`(필수), `disabled`. `SelectContent`: 기본 `position="popper"`, 아래쪽 왼쪽 정렬.

**`SelectSimple`** (`Select` 속성 + 아래)

| Props | 값 | 설명 |
| --- | --- | --- |
| `options` | `SelectOption[]` (`{ value, label, disabled? }`) | 필수 |
| `label` | `ReactNode` | 상자 안 왼쪽 레이블 (`SelectTrigger` `label`과 같음) |
| `placeholder` | `string` | |
| `variant` | `SelectTrigger`와 같음 | |
| `readOnly` · `invalid` | `boolean` | `Select`와 같음 |
| `id` | `string` | 트리거 id (없으면 `useId`) |
| `className` | `string` | 트리거를 감싸는 묶음에 붙음 (배치용) |
| 그 외 | `data-*`·`onBlur`·`ref` 등 `<div>` 속성 | 바깥 묶음에 그대로 전달 (트리거가 아님) |

**`SelectMultiple`**

| Props | 값 | 설명 |
| --- | --- | --- |
| `options` | `SelectOption[]` | 필수 |
| `value` / `defaultValue` | `string[]` | 선택 값들 |
| `onValueChange` | `(next: string[]) => void` | |
| `label` · `placeholder`(기본 `"선택"`) · `disabled` · `invalid` · `variant` · `id` | | `SelectSimple`과 같음 (`label`은 상자 밖 왼쪽) |
| `resetEnabled` · `resetLabel` | | 전체 지우기 |
| `className` · 그 외 | `<div>` 속성 | 바깥 묶음(라벨 + 트리거)에 그대로 전달 |

- 트리거에 선택한 항목 글자를 쉼표로 잇고, 오른쪽에 `N개`를 표시합니다. 목록 항목에는 선택 여부가 `aria-pressed`로 붙습니다.
- **폼 라이브러리(React Hook Form 등):** `register`(네이티브 `onChange`)가 아니라 `Controller`로 연결합니다. `Select`·`SelectSimple`·`SelectMultiple` 모두 `value`·`onValueChange`·`disabled`·`invalid`를 받고, `onBlur`는 `SelectTrigger`(조각 구성) 또는 바깥 묶음(`SelectSimple`·`SelectMultiple`, 트리거에서 버블링)에 넘깁니다. 폼 기본값은 `""`(단일, placeholder 표시) · `[]`(여러 개)로 둡니다. `undefined`면 비제어형으로 시작해 제어형으로 바뀝니다.

## 상태 (Figma `state`)

`state` Prop은 없습니다 (`docs/component_token.md` 7.1).

| Figma `state` | 코드 |
| --- | --- |
| `default` | 기본 |
| `focused` | CSS `:focus-visible` · 목록 열림(`data-state="open"`, 화살표가 위로 돌아감) |
| `filled` | 값이 있으면 자동 |
| `error` | `invalid` |
| `disabled` | `disabled` |
| `readonly` | `readOnly` |

## 모양

| 항목 | 값 |
| --- | --- |
| 높이 | 32 (`--size-control-sm`, 테두리 포함) |
| 여백 · 간격 | 왼 12 · 오 8 · 간격 8 (`--spacing-12`·`--spacing-8`) |
| 모서리 | 6 (`--radius-xs`) |
| 글자 | `label/md-regular` 14·400. 값 `--color-text-primary`, placeholder `--color-text-placeholder` |
| 아이콘 | `chevron-down` 16 |

| state | 배경 | 테두리 | 글자 | 아이콘 |
| --- | --- | --- | --- | --- |
| default · filled | `--color-bg-canvas` | `--color-border-strong` | primary (빈 값은 placeholder) | `--color-icon-default` |
| focused | `--color-bg-canvas` | `--color-border-active` | primary | `--color-icon-default` |
| error | `--color-bg-canvas` | `--color-border-error` (포커스 중에도 유지) | primary | `--color-icon-default` |
| disabled | `--color-bg-subtle` | `--color-border-strong` | `--color-text-tertiary` (빈 값은 placeholder) | `--color-icon-subtle` |
| readonly | `--color-bg-subtle` | `--color-border-strong` | primary | `--color-icon-subtle` |

- hover 모양은 Figma에 없어 두지 않습니다.
- `attached`은 화살표 칸(32×32)에 테두리·상태 색이 표시됩니다.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 기본 (Figma) | `Select` + `defaultValue` 또는 `placeholder` | 설계 상태 |
| 왼쪽 레이블 | `SelectSimple label="…"` / `SelectTrigger label="…"` | 설계 상태 |
| 비활성 · 오류 | `disabled` / `invalid` | |
| 읽기전용 | `Select readOnly` / `SelectSimple readOnly` | 가입 완료된 설계의 상태 표시 |
| 지우기 | `resetEnabled` | 검색 조건 초기화 |
| 여러 개 선택 | `SelectMultiple` | 담보 종류 여러 개 |
| 한 줄 폼 | `SelectSimple label="…" options={…}` | 검색 조건: 설계 상태 |
| 그룹 · 구분선 | `SelectGroup` + `SelectLabel` + `SelectSeparator` | 진행 상태 / 보관 상태 |
| 버튼형 | `SelectTrigger variant="attached"` (화살표 칸 32×32) | |

```tsx
const STATUS_OPTIONS: SelectOption[] = [
  { value: "all", label: "전체" },
  { value: "draft", label: "작성중" },
  { value: "done", label: "설계완료" },
];

<SelectSimple label="설계 상태" options={STATUS_OPTIONS} defaultValue="all" />
```

- 옵션 값에 빈 문자열(`""`)을 쓰지 않습니다. Radix Select는 `""`를 "선택 없음"으로 씁니다. "전체"는 `"all"`처럼 값을 둡니다.
- 높이는 32 하나입니다. 같은 줄의 TextField·DatePicker(32)와 맞고, Button은 `size="sm"`(32)을 씁니다.

## 글자

- 트리거 값·placeholder·`label`: `label/md-regular`(14px · 400). `label` 색은 `--color-text-tertiary`, 너비 80. `SelectMultiple`의 `label`(상자 밖 왼쪽)도 14px · 400.
- 트리거 값·placeholder는 한 줄로 두고, 넘치면 말줄임(…)으로 자릅니다.
- 목록 항목·그룹 레이블·개수 표시는 Figma에 없어 기존 모양 그대로입니다.

## 접근성

- 트리거에는 반드시 이름이 있어야 합니다.
    - `SelectSimple`·`SelectTrigger`는 `label`을 넘기면 `aria-labelledby`로 연결됩니다. `SelectMultiple`도 `label`을 넘깁니다(상자 밖 `<label htmlFor>`).
    - `Select` + 조각은 `<label htmlFor={id}>` + `<SelectTrigger id={id}>`로 연결하거나 `SelectTrigger`에 `aria-label`을 줍니다. 라벨처럼 보이는 `<div>`만 두면 연결되지 않습니다.
- 오류는 `invalid`와 함께 오류 문구를 글자로 보여 주고 `aria-describedby`로 연결합니다. 색만으로 알리지 않습니다.
- 열기·닫기·방향키 이동·Esc는 Radix 동작을 그대로 씁니다.

## 하면 안 되는 것

- `triggerClassName`·`contentClassName`에도 `className`과 같은 규칙(배치·간격만)을 적용합니다.
- `state` Prop을 만들거나 `aria-invalid`를 직접 넣기 → `invalid`를 씁니다.
- 브라우저 기본 `<select>`를 페이지에 직접 쓰기 → 이 컴포넌트를 씁니다.
- 옵션 두세 개짜리 즉시 전환을 Select로 만들기 → 디자인에 따라 `Radio`·`Tabs`를 검토합니다.

## 알려진 제약

- 목록의 체크(`check`)·스크롤 화살표(`chevron-up`·`chevron-down`, `text-icon-subtle`)는 Figma 목록 디자인이 없어 기본 아이콘으로 정했습니다.
- 리셋 버튼은 트리거 `<button>` 안의 `<span>`이라 **키보드로 누를 수 없습니다.** 마우스로만 동작합니다.
- `SelectMultiple`의 `label`이 글자가 아닌 옵션(아이콘 등)은 트리거 글자에서 빠집니다.
- `SelectMultiple`은 `readOnly`를 지원하지 않습니다(Popover 기반이라 따로 구현 필요).
