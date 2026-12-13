# DatePicker

> 파일: `src/components/ui/DatePicker/DatePicker.tsx` (+ `DatePicker.module.css`) · 가이드: `/guide/datepicker` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `DatePicker`(node `2008:1704`, 트리거만), 2026-12-07. 달력 팝업은 Figma 디자인이 없어 기존 모양. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import {
  DatePicker, DateRangePicker, DateRangePickerTwoPickers,
  type DateRange,
} from "@/components/ui";
```

세 가지가 있습니다.

- `DatePicker` — 날짜 하나 (누르면 달력이 뜨고, 고르면 바로 닫힘)
- `DateRangePicker` — 기간 하나 (달력에서 시작·끝을 고른 뒤 **적용**을 눌러야 확정)
- `DateRangePickerTwoPickers` — 시작일·종료일을 `DatePicker` 두 개로 나눠 고름

## Props

**공통** (세 컴포넌트 모두)

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `value` / `onValueChange` | `Date \| null` (기간은 `DateRange \| null`, `DateRange` = `{ from, to }`) | — | 제어형 (값은 부모 `useState`). 값이 없을 때는 `null`을 넘깁니다. `undefined`를 넘기면 비제어형으로 바뀌어 이전 값이 남습니다 |
| `defaultValue` | 위와 같음 | — | 처음 값 (비제어형) |
| `variant` | `default` · `attached` | `default` | `attached`은 달력 아이콘을 32×32 별도 칸으로 분리한 모양 (Figma에 없음, 기존 기능 유지) |
| `invalid` | `boolean` | `false` | 오류 상태 (Figma `state=error`). 트리거에 `aria-invalid`가 붙음. 두 칸형은 두 칸 모두 적용 |
| `disabled` | `boolean` | `false` | 사용할 수 없는 상태 (Figma `state=disabled`) |
| `readOnly` | `boolean` | `false` | 읽기전용 (Figma `state=readonly`). 값은 보이지만 달력이 열리지 않음(포커스는 됨). 트리거에 `data-readonly`, 리셋 숨김. 두 칸형은 두 칸 모두 적용. 트리거가 일반 버튼이라 `aria-readonly`는 붙이지 않음(아래 접근성) |
| `formatString` | date-fns 형식 | `"yyyy-MM-dd"` | 화면에 보이는 날짜 형식 (Figma placeholder `YYYY-MM-DD`에 맞춤) |
| `align` | `start` · `center` · `end` | `start` | 달력이 열리는 가로 위치 |
| `side` | `top` · `right` · `bottom` · `left` | `bottom` | 달력이 열리는 방향 |
| `calendarProps` | react-day-picker 옵션 | — | 고를 수 없는 날짜(`disabled`) 등 |

**DatePicker 전용**

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | 상자 안 **왼쪽** 레이블 (Figma에 없음, 기존 기능 유지). 너비 80. 트리거 버튼 안 글자라 레이블과 값이 함께 읽힘 |
| `placeholder` | `string` | `"YYYY-MM-DD"` | 비었을 때 글자 |
| `name` | `string` | — | 주면 폼용 숨은 값(`yyyy-MM-dd`)을 함께 보냄 |
| `resetEnabled` | `boolean` | `false` | 값이 있을 때 리셋 버튼(`cross-circle` 16) 표시 |
| `resetValue` / `onResetValue` / `resetLabel` | `Date` / 함수 / `string` | `undefined` / — / `"선택 해제"` | 지우기 동작 |
| 그 외 | `id`, `disabled`, `aria-*` 등 `<button>` 속성 | | 트리거 버튼에 전달 |

**DateRangePicker 전용**: `placeholder` (기본 `"기간을 선택하세요"`). `name`·`resetEnabled`는 없습니다.

**DateRangePickerTwoPickers 전용**

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `startPlaceholder` / `endPlaceholder` | `string` | `"시작일"` / `"종료일"` | 각 칸의 빈 글자 |
| `fromName` / `toName` | `string` | — | 폼용 숨은 값 이름 |
| `resetEnabled` | `boolean` | `false` | 각 칸에 리셋 버튼 표시 |

- 시작일 이후 날짜는 종료일 달력에서, 종료일 이후 날짜는 시작일 달력에서 자동으로 막힙니다.
- 두 칸은 한 칸이 140px보다 좁아지면 위아래로 내려갑니다(글자가 칸 밖으로 넘치지 않게).
- **폼 라이브러리(React Hook Form 등):** `Controller`로 연결합니다. 폼 기본값은 `null`(값 없는 제어형)로 두고, 지우면 `undefined`가 오므로 `onValueChange={(v) => field.onChange(v ?? null)}`처럼 `null`로 바꿔 넘깁니다(`undefined`면 비제어형으로 바뀜). `onBlur`·`ref`는 트리거 `<button>`에 붙습니다.

## 상태 (Figma `state`)

`state` Prop은 없습니다 (`docs/component_token.md` 7.1).

| Figma `state` | 코드 |
| --- | --- |
| `default` | 기본 |
| `focused` | CSS `:focus-visible` · 달력 열림(`data-state="open"`) |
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
| 아이콘 | `calendar` 16 |

| state | 배경 | 테두리 | 글자 | 아이콘 |
| --- | --- | --- | --- | --- |
| default · filled | `--color-bg-canvas` | `--color-border-strong` | primary (빈 값은 placeholder) | `--color-icon-default` |
| focused | `--color-bg-canvas` | `--color-border-active` | primary | `--color-icon-default` |
| error | `--color-bg-canvas` | `--color-border-error` (포커스 중에도 유지) | primary | `--color-icon-default` |
| disabled | `--color-bg-subtle` | `--color-border-strong` | `--color-text-tertiary` (빈 값은 placeholder) | `--color-icon-subtle` |
| readonly | `--color-bg-subtle` | `--color-border-strong` | primary | `--color-icon-subtle` |

- hover 모양은 Figma에 없어 두지 않습니다.
- `attached`은 달력 칸(32×32)에 테두리·상태 색이 표시됩니다.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 기본 (Figma) · 버튼형 | `DatePicker` / `variant="attached"` | 보험 시작일 |
| 왼쪽 레이블 | `DatePicker label="…"` | 보험 시작일 |
| 상태 | `defaultValue`(filled), `invalid`, `disabled`, `readOnly` | 시작일 오류 |
| 읽기전용 | `readOnly` (기본·`attached` 모두) | 이미 확정된 계약일 표시 |
| 지우기 | `resetEnabled` (기본·`attached` 모두) | 선택 사항인 날짜 |
| 제어형 | `value` + `onValueChange` | 계산에 쓰는 날짜 |
| 고를 수 있는 날 제한 | `calendarProps={{ disabled: … }}` (이전·이후·구간·주말·특정 날) | 오늘 이후만 시작일로 |
| 다른 형식 | `formatString="yyyy년 MM월 dd일"` | 출력용 화면 |
| 기간 | `DateRangePicker` (기본·제어형·비활성·날 제한·`formatString`) | 계약 기간 조회 |
| 기간 두 칸 | `DateRangePickerTwoPickers` | 계약 시작일 ~ 만기일 |

```tsx
<DatePicker
  value={startDate}
  onValueChange={setStartDate}
  placeholder="보험 시작일"
  calendarProps={{ disabled: { before: new Date() } }}
  name="insuranceStartDate"
/>
```

## 글자

- 트리거 값·placeholder·`label`: `label/md-regular`(14px · 400). `label` 색은 `--color-text-tertiary`, 너비 80.
- 달력 안쪽(제목·요일·날짜)은 Figma에 없어 기존 모양 그대로입니다.

## 접근성

- **라벨을 반드시 연결합니다.** 트리거는 `<button>`이라 라벨이 없으면 "2026.12.01"처럼 날짜만 읽힙니다. `label`을 쓰면 버튼 안 글자라 레이블과 값이 함께 읽힙니다. 상자 밖에 라벨을 두면 `aria-labelledby`에 라벨 id와 트리거 id를 같이 넣습니다.
- `placeholder`를 라벨 대신 쓰지 않습니다. 값을 고르면 사라집니다.
- 오류는 `invalid`와 함께 오류 문구를 화면에 보이게 쓰고 `aria-describedby`로 연결합니다.
- 키보드: 트리거에서 Enter·Space로 달력을 열고, 방향키로 날짜 이동, Enter로 선택, Esc로 닫습니다. 키보드로 끝까지 고를 수 있는지 확인합니다.
- 화면 날짜는 `formatString`(기본 `yyyy-MM-dd`), 폼으로 보내는 값은 늘 `yyyy-MM-dd`입니다.
- 리셋 버튼은 키보드로 닿지 않습니다. 꼭 지울 수 있어야 하면 화면에 따로 "선택 해제" 버튼을 둡니다.
- `DateRangePickerTwoPickers`는 각 칸에 라벨을 붙일 방법이 없습니다. 칸마다 라벨이 필요하면 `DatePicker` 두 개를 직접 씁니다.
- `readOnly`는 화면낭독기에 "읽기전용"으로 알려지지 않습니다(트리거가 일반 버튼이라 `aria-readonly`를 쓸 수 없음). 바꿀 수 없다는 것을 라벨이나 안내 글자로 함께 보여 줍니다.

```tsx
const labelId = useId();
const pickerId = useId();

<span id={labelId}>보험 시작일</span>
<DatePicker id={pickerId} aria-labelledby={`${labelId} ${pickerId}`} … />
```

## 하면 안 되는 것

- `contentClassName`에도 `className`과 같은 규칙(배치·간격만)을 적용합니다.
- `state` Prop을 만들거나 `aria-invalid`를 직접 넣기 → `invalid`를 씁니다.
- 날짜를 `TextField`(`type="text"`)로 받기 → `DatePicker`를 씁니다. 하루씩 넘기는 화면만 `InputStepper mode="date"`를 씁니다.
- `DateRangePicker`에서 날짜만 고르고 끝났다고 여기기 → **적용**을 눌러야 값이 바뀝니다. 안내 문구에 적어 둡니다.
