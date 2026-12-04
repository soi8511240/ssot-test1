# Input

> 파일: `src/components/ui/Input/Input.tsx` (+ `Input.module.css`) · 가이드: `/guide/input` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-03). 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import {
  Input,
  InputGroup, InputGroupAddon, InputGroupInput, InputGroupText, InputGroupButton,
} from "@/components/ui";
```

## Props

**Input** — 단독 입력창

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | 상자 안 **왼쪽** 레이블 (Figma `input/text` 기본형, `showLabel`). 주면 `<label htmlFor>`로 입력창과 연결하고, `id`가 없으면 자동으로 만듭니다. 없으면 레이블 없는 상자 |
| `value` / `onChange` | `string` / 이벤트 | — | 제어형으로 씁니다 (값은 부모 `useState`) |
| `resetEnabled` | `boolean` | `false` | 값이 있을 때 지우기(×) 버튼 표시 |
| `resetValue` | `string` | `""` | 지우기를 누르면 들어갈 값. 제어형이면 `onChange`도 이 값으로 호출됩니다 |
| `onResetValue` | `(value) => void` | — | 지우기를 누른 뒤 호출 |
| `resetLabel` | `string` | `"리셋"` | 지우기 버튼의 읽기 이름 (→ `"입력값 지우기"` 권장) |
| `shape` | `rounded` · `capsule` | `rounded` | 모서리. `rounded` 12px / `capsule` 끝까지 둥긂(검색창용). Button `shape`와 같은 이름 |
| 그 외 | `id`, `type`, `name`, `placeholder`, `disabled`, `readOnly`, `inputMode`, `maxLength`, `aria-*` 등 `<input>` 속성 | | 그대로 전달. `readOnly`면 배경이 `--bg-box`로 바뀜 |

**InputGroup** — 앞뒤에 글자·아이콘·버튼을 붙일 때

| 컴포넌트 | Props | 설명 |
| --- | --- | --- |
| `InputGroup` | `type`: `default` · `btnType` / `shape`: `rounded`(기본) · `capsule` | 묶음 전체. `btnType`은 검색 버튼을 바깥 outline 버튼으로 분리한 모양(테두리 없음, `shape` 적용 안 됨) |
| `InputGroupAddon` | `align`: `inline-start` · `inline-end` · `block-start` · `block-end` | 붙일 위치 (앞 · 뒤 · 위 · 아래). `block-start`는 **상자 안 위쪽 레이블**로 씀 |
| `InputGroupInput` | `Input`과 같음 | 묶음 안의 입력창 (묶음 안에서는 `Input` 대신 이것을 씀) |
| `InputGroupText` | `<span>` 속성 | 단위·안내 글자 (예: `원`, `세`, `개월`) |
| `InputGroupButton` | `Button`과 같음 | 묶음 안의 버튼 (예: 검색) |

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| **Figma 기본형 (왼쪽 레이블)** | `Input label="…"` | 이름, 생년월일 (현재 Figma 입력 기본 모양) |
| 왼쪽 레이블 + 단위 | `InputGroup` + `InputGroupInput label="…"` + `InputGroupAddon align="inline-end"` | 월 보험료 `원` (Figma `Type=Suffix`) |
| 기본 상자 (레이블 없음) | `Input` | 표 안 입력, 레이블을 상자 밖에 두는 폼 |
| 단위 붙임 | `InputGroup` + `InputGroupAddon align="inline-end"` + `InputGroupText` | 보험료 `원`, 보험 기간 `년` |
| 위·아래 안내 | `InputGroupAddon align="block-start"` · `"block-end"` | 입력 형식 안내 |
| 검색 | `InputGroup` + `InputGroupButton` / `type="btnType"` | 상품 검색 |
| 검색 (알약형) | `InputGroup shape="capsule"` + `InputGroupAddon align="inline-end"` + 돋보기 `Icon` | 상품 검색 (Figma `input/search`) |
| 지우기 | `resetEnabled` | 긴 입력값 |
| 상태 | `disabled`, `readOnly`(배경 `--bg-box`), `aria-invalid="true"`(오류 테두리) | 계산된 보험료는 `readOnly` |

- 현재 Figma의 입력 기본 모양은 **상자 안 왼쪽 레이블**(`label`)입니다. 가이드에서도 맨 앞에 둡니다.
- 레이블 너비는 80으로 고정입니다. 80을 넘는 레이블은 두 줄로 넘어가므로 짧게 씁니다(14px 기준 한글 5자 안팎).

## 크기 (글자 · 줄 높이 · 여백)

**기준: Figma(Design-test) 입력 높이 56 · 모서리 12.** 글자는 텍스트 스타일 토큰(`docs/design_token.md` 2장)을 씁니다.

| 항목 | 값 (`Input.module.css`) |
| --- | --- |
| 상자 높이 (`.input`) | 56px (테두리 1px 포함) |
| 모서리 | 12px (`shape="rounded"`) · 끝까지 둥긂 (`shape="capsule"`) |
| 입력 여백 (`.inputControl` padding) | 위아래 0 (높이 안에서 가운데 정렬) · 좌우 15px |
| 왼쪽 레이블 (`label`) | `body-medium-compact` (14px · 400), 색 `--font-g`. 너비 80 · 왼쪽 여백 15(테두리 포함 16) · 값과 사이 16 — Figma `input/text` |
| 값·placeholder·앞뒤 addon 글자(단위 `원`·`세`) | `body-large-bold` (16px · 700 · 줄 높이 24px) — Figma `input/text` 값·suffix |
| 상자 안 레이블(`block-start`·`block-end`) | `body-medium-compact` (14px · 400). 줄 높이는 18.2px를 **18px로 맞춤**(상자 56 유지). `InputGroupText`는 자기 글자 크기 없이 감싸는 addon을 따름 |
| `InputGroup type="btnType"` | 입력값은 다른 Input과 같은 `body-large-bold`(16px · 700, 입력 칸 높이 34 그대로). 그 밖의 글자는 Figma에 없어 `body-medium`(14px · 400) |
| 상자 안 레이블 배치 | 위 여백 8 + 레이블 줄 18 + 값 칸 28(아래 여백 4 포함) = 안쪽 54 (테두리 포함 56) |

- 글자 자리(56 − 테두리 2 = 54px)가 줄 높이 24px보다 넉넉해서 글자가 잘리지 않습니다. 36px일 때의 render-lint E1 예외(2026-12-01 결정)는 **더 필요 없습니다.**

**글자가 커질 때 (size variant 추가, 큰 글씨 화면 등)**

글자 크기를 키우면 줄 높이·여백·상자 높이를 함께 맞춥니다. 글자 크기만 바꾸고 상자 높이를 그대로 두면 글자 위아래가 잘립니다.

1. **기본: 줄 높이를 글자에 맞게 늘리고, 상자 높이도 그만큼 늘립니다.**
    - 줄 높이 ≈ 글자 크기 × 1.4 (예: 18px → 24px, 20px → 28px)
    - 상자 높이 = 줄 높이 + 여백(위+아래) + 테두리 2px (예: 줄 높이 24px, 여백 9px → 44px)
2. **상자 높이를 바꿀 수 없을 때만: 여백을 줄입니다.**
    - 여백(위·아래) = (상자 높이 − 테두리 2px − 줄 높이) ÷ 2 (예: 56px 상자, 줄 높이 24px → 15px)
    - 여백이 4px보다 작아지면 글자가 테두리에 붙으므로 이 방법을 쓰지 않고 1번으로 갑니다.
- 두 방법 모두 결과가 **상자 높이 − 테두리 − 여백(위+아래) ≥ 줄 높이**가 되어야 합니다. (render-lint E1)
- 크기를 바꾸는 것은 새 `size` variant로 추가합니다. `className`으로 글자 크기·높이를 바꾸지 않습니다(아래 "하면 안 되는 것"). 같은 줄의 Select·DatePicker·Button과 높이를 함께 맞춥니다.
- `InputGroup`(`min-height: 56px`, `typeBtnType`은 32px 그대로)도 같은 규칙을 따릅니다. 같은 줄의 Select(`size="default"`)·DatePicker도 56px입니다.

## 접근성

- **라벨을 반드시 연결합니다.** 상자 안 왼쪽 레이블은 `label`을 쓰면 자동으로 연결됩니다. 상자 밖에 라벨을 두면 페이지에서 `useId()`로 만든 id를 `<label htmlFor>`와 `Input id`에 함께 넣습니다. 레이블이 화면에 없으면 `aria-label`을 줍니다. `placeholder`를 라벨 대신 쓰지 않습니다.
- 오류는 `aria-invalid="true"`와 함께 오류 문구를 화면에 보이게 쓰고, `aria-describedby`로 입력창에 연결합니다. 빨간 테두리만으로 오류를 알리지 않습니다.
- 안내 문구(입력 형식 등)도 `aria-describedby`로 연결합니다.
- 숫자 입력(금액·나이)은 `inputMode="numeric"`, 개인정보는 알맞은 `autoComplete`(`name`, `bday`, `tel`)를 지정합니다.
- 지우기 버튼은 `resetLabel="입력값 지우기"`처럼 무엇을 지우는지 알 수 있게 적습니다.
- id를 하드코딩(`id="name"`)하지 않습니다. 같은 화면에 두 번 쓰이면 충돌합니다.
- **상자 안 레이블**은 가이드 예시처럼 `InputGroupAddon align="block-start"` 안에 `<label htmlFor>`를 넣고, 같은 id를 `InputGroupInput`에 줍니다. `InputGroupText`(`<span>`)로 넣으면 입력창과 연결되지 않습니다.

```tsx
const premiumId = useId();

<InputGroup>
  <InputGroupAddon align="block-start">
    <label htmlFor={premiumId}>월 보험료</label>
  </InputGroupAddon>
  <InputGroupInput id={premiumId} readOnly defaultValue="52,300" />
</InputGroup>
```

```tsx
const nameId = useId();
const nameErrorId = useId();

<label htmlFor={nameId}>이름</label>
<Input
  id={nameId}
  value={name}
  onChange={(e) => setName(e.target.value)}
  aria-invalid={hasNameError}
  aria-describedby={hasNameError ? nameErrorId : undefined}
/>
{hasNameError && <p id={nameErrorId}>이름을 입력하세요.</p>}
```

## 하면 안 되는 것

- `className`으로 높이·테두리·글자 크기·색 바꾸기 → 필요한 모양은 variant로 추가합니다. 폭(`w-full`, `max-w-*`)만 허용합니다.
- `InputGroup` 안에서 `Input`을 직접 쓰기 → `InputGroupInput`을 씁니다. (안 그러면 테두리가 이중으로 그려짐)
- 단위(`원`, `세`)를 `placeholder`나 값에 섞어 넣기 → `InputGroupText`로 붙입니다.
- 계산된 결과(예상 보험료)를 `disabled`로 보여 주기 → 읽을 수 있어야 하므로 `readOnly`를 씁니다.
- 날짜 입력에 Input을 쓰기 → `DatePicker`를 씁니다.
