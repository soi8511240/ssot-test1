# Select

> 파일: `src/components/ui/Select/Select.tsx` (+ `Select.module.css`) · 가이드: `/guide/select` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-03). 규칙: `docs/stack.md` 4장 className 사용 범위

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
| `SelectSimple` | 상자 안 왼쪽 레이블이 붙는 기본 폼 (Figma 기본형) | `label` + `options`만 넘김 |
| `Select` + 조각 | 라벨이 위에 오는 폼(다른 입력칸과 라벨 위치를 맞출 때), 그룹·구분선 | `Select` > `SelectTrigger` > `SelectValue` / `SelectContent` > `SelectItem` (예: `/publish/customer/list` 검색 조건) |
| `SelectMultiple` | 여러 개 선택 | `options` + `string[]` 값. Radix Select가 아니라 Popover 기반 |

## Props

**`Select`** (Radix `Select.Root` 속성 + 리셋)

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string` | 없음 | 선택 값 (제어형 / 비제어형) |
| `onValueChange` | `(value: string) => void` | 없음 | 값이 바뀔 때 |
| `disabled` | `boolean` | `false` | 전체 비활성 |
| `resetEnabled` | `boolean` | `false` | 값이 있을 때 트리거 오른쪽에 지우기(×) 표시 |
| `resetValue` | `string \| undefined` | `undefined` | 지운 뒤 값 (`undefined`면 placeholder 표시) |
| `onResetValue` | `(next) => void` | 없음 | 지우기를 눌렀을 때. **제어형이면 여기서 값을 비워야 합니다** (`resetValue`가 `undefined`면 `onValueChange`가 호출되지 않음) |
| `resetLabel` | `string` | `"리셋"` | 지우기 버튼 이름 |
| `readOnly` | `boolean` | `false` | 읽기전용. 값은 보이지만 목록이 열리지 않고 글자로 고르기도 막힘(포커스는 됨). 트리거에 `aria-readonly`·`data-readonly`, 배경 `--bg-box`(Input readOnly와 같음), 지우기(×) 숨김. **Root(`Select`)에서 받음** — 조각 구성이든 `SelectSimple`이든 같은 곳 |

**`SelectTrigger`**

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `label` | `ReactNode` | 없음 | 상자 안 **왼쪽** 레이블 (Figma `input/dropdown` 기본형). 너비 80, `aria-labelledby`로 트리거 이름이 됨 |
| `size` | `default`(높이 56, 모서리 12) · `sm`(32) | `default` | 크기. `default`는 Figma 입력 높이(56)와 같음 |
| `variant` | `btnType` | 없음 | 테두리 없는 버튼형 트리거 (굵은 글자) |
| `id` | `string` | | `<label htmlFor>` 연결용 |
| `aria-invalid` | `"true"` | | 오류 상태 모양 |

- `SelectValue`: `placeholder`. `SelectItem`: `value`(필수), `disabled`. `SelectContent`: 기본 `position="popper"`, 아래쪽 왼쪽 정렬.

**`SelectSimple`** (`Select` 속성 + 아래)

| Props | 값 | 설명 |
| --- | --- | --- |
| `options` | `SelectOption[]` (`{ value, label, disabled? }`) | 필수 |
| `label` | `ReactNode` | 상자 안 왼쪽 레이블 (`SelectTrigger` `label`과 같음) |
| `placeholder` | `string` | |
| `size` · `variant` | `SelectTrigger`와 같음 | |
| `readOnly` | `boolean` | `Select`와 같음 |
| `id` | `string` | 트리거 id (없으면 `useId`) |
| `className` | `string` | 트리거를 감싸는 묶음에 붙음 (배치용) |

**`SelectMultiple`**

| Props | 값 | 설명 |
| --- | --- | --- |
| `options` | `SelectOption[]` | 필수 |
| `value` / `defaultValue` | `string[]` | 선택 값들 |
| `onValueChange` | `(next: string[]) => void` | |
| `label` · `placeholder`(기본 `"선택"`) · `disabled` · `size` · `variant` · `id` | | `SelectSimple`과 같음 |
| `resetEnabled` · `resetLabel` | | 전체 지우기 |

- 트리거에 선택한 항목 글자를 쉼표로 잇고, 오른쪽에 `N개`를 표시합니다.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| **Figma 기본형 (왼쪽 레이블)** | `SelectSimple label="…"` / `SelectTrigger label="…"` | 설계 상태 (현재 Figma 드롭다운 기본 모양) |
| 기본 | `Select` + `defaultValue` 또는 `placeholder` | 설계 상태 |
| 비활성 · 오류 | `disabled` / `SelectTrigger aria-invalid="true"` | |
| 읽기전용 | `Select readOnly` / `SelectSimple readOnly` | 가입 완료된 설계의 상태 표시 |
| 지우기 | `resetEnabled` | 검색 조건 초기화 |
| 여러 개 선택 | `SelectMultiple` | 담보 종류 여러 개 |
| 한 줄 폼 | `SelectSimple label="…" options={…}` | 검색 조건: 설계 상태 |
| 크기 | `SelectTrigger size="sm"` / `SelectSimple size="sm"` | |
| 그룹 · 구분선 | `SelectGroup` + `SelectLabel` + `SelectSeparator` | 진행 상태 / 보관 상태 |
| 버튼형 | `SelectTrigger variant="btnType"` (화살표 칸도 트리거 높이 56에 맞춤) | |

```tsx
const STATUS_OPTIONS: SelectOption[] = [
  { value: "all", label: "전체" },
  { value: "draft", label: "작성중" },
  { value: "done", label: "설계완료" },
];

<SelectSimple label="설계 상태" options={STATUS_OPTIONS} defaultValue="all" />
```

- 옵션 값에 빈 문자열(`""`)을 쓰지 않습니다. Radix Select는 `""`를 "선택 없음"으로 씁니다. "전체"는 `"all"`처럼 값을 둡니다.
- 같은 줄의 Input·Button과 높이를 맞출 때는 `size`를 함께 맞춥니다. (Input 56 = `size="default"`)

## 글자

> 텍스트 스타일 토큰(`docs/design_token.md` 2장). Figma `input/dropdown` 기준.

- 트리거 값·placeholder: `body-large-bold`(16px · 700). `size="sm"`은 Figma에 없어 `body-medium-bold-compact`(14px · 700).
- `SelectTrigger`·`SelectSimple`의 `label`(상자 안 왼쪽): `body-medium-compact`(14px · 400), 색 `--font-g`, 너비 80, 값과 사이 16. `SelectMultiple`의 `label`(상자 밖 왼쪽)도 14px · 400.
- 목록 항목·그룹 레이블·개수 표시는 Figma에 없어 크기는 그대로 두고 굵기만 400·700으로 맞췄습니다.

## 접근성

- 트리거에는 반드시 이름이 있어야 합니다.
    - `SelectSimple`·`SelectTrigger`는 `label`을 넘기면 `aria-labelledby`로 연결됩니다. `SelectMultiple`도 `label`을 넘깁니다(상자 밖 `<label htmlFor>`).
    - `Select` + 조각은 `<label htmlFor={id}>` + `<SelectTrigger id={id}>`로 연결하거나 `SelectTrigger`에 `aria-label`을 줍니다. 라벨처럼 보이는 `<div>`만 두면 연결되지 않습니다.
- 오류는 `aria-invalid="true"`와 함께 오류 문구를 글자로 보여 줍니다. 색만으로 알리지 않습니다.
- 열기·닫기·방향키 이동·Esc는 Radix 동작을 그대로 씁니다.

## 하면 안 되는 것

- `className`·`triggerClassName`·`contentClassName`으로 높이·테두리·글자 크기·색 바꾸기 → `size`·`variant`를 쓰거나 새 variant를 추가합니다.
    - 허용: `SelectSimple className="w-60"`, 트리거 폭(`w-full`, `max-w-*`) 같은 배치
- 브라우저 기본 `<select>`를 페이지에 직접 쓰기 → 이 컴포넌트를 씁니다.
- 옵션 두세 개짜리 즉시 전환을 Select로 만들기 → 디자인에 따라 `Radio`·`Tabs`를 검토합니다.

## 알려진 제약

- 아이콘 규칙과 다름: 화살표는 `react-icons`(`IoMdArrowDropdown`), 체크·스크롤 화살표는 `lucide-react`입니다. (`docs/pending.md` P9)
- 지우기(×) 버튼은 트리거 `<button>` 안의 `<span>`이라 **키보드로 누를 수 없습니다.** 마우스로만 동작합니다.
- `SelectMultiple`의 항목 버튼은 선택 상태를 체크 표시(보조기기에 숨김)로만 보여 줍니다. `aria-pressed`가 없어 화면낭독기는 선택 여부를 알 수 없습니다.
- `SelectMultiple`의 `label`이 글자가 아닌 옵션(아이콘 등)은 트리거 글자에서 빠집니다.
- `SelectMultiple`은 `readOnly`를 지원하지 않습니다(Popover 기반이라 따로 구현 필요).
- 가이드 "Basic select" 등 일부 예시는 라벨이 `<div>`라 트리거에 이름이 없습니다. 가이드 샘플은 이번 작업(문서 작성) 범위가 아니라 그대로 둡니다.
