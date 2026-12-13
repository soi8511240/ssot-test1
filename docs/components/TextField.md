# TextField

> 파일: `src/components/ui/TextField/TextField.tsx` (+ `TextField.module.css`) · 가이드: `/guide/text-field` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `TextField`(node `2008:1702`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위
> 이전 이름: `Input` (2026-12-07 이름 변경, `docs/components/Input_history.md`)

```tsx
import {
  TextField,
  TextFieldGroup, TextFieldGroupAddon, TextFieldGroupInput, TextFieldGroupText, TextFieldGroupButton,
} from "@/components/ui";
```

## Props

**TextField** — 한 줄 입력

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `suffix` | `ReactNode` | — | 값 뒤 단위 글자 (Figma `type=suffix`). 주면 값이 오른쪽 정렬됩니다 |
| `search` | `boolean` | `false` | 오른쪽 검색 아이콘 (Figma `type=search`). 아이콘은 장식(`aria-hidden`) |
| `invalid` | `boolean` | `false` | 오류 상태 (Figma `state=error`). `aria-invalid`도 함께 붙음 |
| `disabled` | `boolean` | `false` | 사용할 수 없는 상태 (Figma `state=disabled`) |
| `readOnly` | `boolean` | `false` | 읽기전용 (Figma `state=readonly`) |
| `label` | `ReactNode` | — | 상자 안 **왼쪽** 레이블 (Figma에 없음, 기존 기능 유지). 너비 80. 주면 `<label htmlFor>`로 연결하고 `id`가 없으면 자동으로 만듭니다 |
| `value` / `onChange` | `string` / 이벤트 | — | 제어형으로 씁니다 (값은 부모 `useState`) |
| `resetEnabled` | `boolean` | `false` | 값이 있을 때 리셋 버튼(`cross-circle` 16) 표시. `disabled`·`readOnly`이면 숨김 |
| `resetValue` | `string` | `""` | 리셋을 누르면 들어갈 값. 제어형이면 `onChange`도 이 값으로 호출됩니다 |
| `onResetValue` | `(value) => void` | — | 리셋을 누른 뒤 호출 |
| `resetLabel` | `string` | `"리셋"` | 리셋 버튼의 읽기 이름 (→ `"입력값 지우기"` 권장) |
| 그 외 | `id`, `type`, `name`, `placeholder`, `inputMode`, `maxLength`, `aria-*` 등 `<input>` 속성 | | 그대로 전달. `type`은 HTML 의미 그대로 (Figma `type`과 다름) |
| `className` | `string` | | 입력창이 아니라 바깥 묶음(`<div>`)에 붙음. `ref`는 `<input>`에 붙음 |

- Figma `type`(`basic`·`suffix`·`search`)은 **Prop이 아닙니다.** 아무것도 주지 않으면 `basic`, `suffix`를 주면 `suffix`, `search`를 주면 `search` 모양입니다.
- Figma `state`는 `state` Prop 없이 `docs/component_token.md` 7.1대로 표현합니다.
- **폼 라이브러리(React Hook Form 등):** `ref`·`name`·`onChange`·`onBlur`가 `<input>`에 가므로 `register`로 바로 연결됩니다. 리셋 버튼도 `onChange`를 부릅니다. 단, `reset()`·`setValue()`로 값을 바꾸면 비제어형의 리셋 버튼 표시가 늦게 맞춰질 수 있습니다(알려진 제약).

| Figma `state` | 코드 |
| --- | --- |
| `default` | 기본 |
| `focused` | CSS `:focus-within` (클릭·Tab) |
| `filled` | 값이 있으면 자동 |
| `error` | `invalid` |
| `disabled` | `disabled` |
| `readonly` | `readOnly` |

**TextFieldGroup** — 앞뒤·위아래에 글자·아이콘·버튼을 붙일 때 (Figma에 없음, 기존 기능 유지)

| 컴포넌트 | Props | 설명 |
| --- | --- | --- |
| `TextFieldGroup` | `variant`: `default` · `attached` | 묶음 전체. 테두리·상태 모양은 TextField와 같음. `attached`는 테두리 없는 묶음(InputStepper `inputGroupVariant`에서 씀) |
| `TextFieldGroupAddon` | `align`: `inline-start` · `inline-end` · `block-start` · `block-end` | 붙일 위치 (앞 · 뒤 · 위 · 아래). 누르면 입력창으로 포커스 (`onClick`에서 `preventDefault()` 하면 안 함) |
| `TextFieldGroupInput` | `TextField`와 같음 | 묶음 안의 입력창 (묶음 안에서는 `TextField` 대신 이것을 씀) |
| `TextFieldGroupTextarea` | `<textarea>` 속성 | 묶음 안의 여러 줄 입력 (Textarea 가이드 참고) |
| `TextFieldGroupText` | `<span>` 속성 | 앞뒤·위아래 글자 |
| `TextFieldGroupButton` | `Button`과 같음 | 묶음 안의 버튼. 앞뒤 addon 안에서는 높이 24로 맞춰짐 |

## 모양

| 항목 | 값 |
| --- | --- |
| 높이 | 32 (`--size-control-sm`, 테두리 포함) |
| 여백 | 왼 12 (`--spacing-12`) · 오 8 (`--spacing-8`) |
| 간격 | 8 (`--spacing-8`). `suffix`는 값과 단위 사이 4 (`--spacing-4`) |
| 모서리 | 6 (`--radius-xs`) |
| 글자 | `label/md-regular` 14·400. 값·단위 `--color-text-primary`, placeholder `--color-text-placeholder` |
| 아이콘 | 16 (`search`, 리셋 `cross-circle`) |

| state | 배경 | 테두리 | 글자 | 아이콘 |
| --- | --- | --- | --- | --- |
| default · filled | `--color-bg-canvas` | `--color-border-strong` | primary | `--color-icon-default` |
| focused | `--color-bg-canvas` | `--color-border-active` | primary | `--color-icon-default` |
| error | `--color-bg-canvas` | `--color-border-error` (포커스 중에도 유지) | primary | `--color-icon-default` |
| disabled | `--color-bg-subtle` | `--color-border-strong` | `--color-text-tertiary` | `--color-icon-subtle` |
| readonly | `--color-bg-subtle` | `--color-border-strong` | primary | `--color-icon-subtle` |

- `suffix`의 값은 오른쪽 정렬이고, focused일 때만 왼쪽 정렬입니다 (Figma `type=suffix, state=focused`).
- hover 모양은 Figma에 없어 두지 않습니다.
- `label`은 Figma에 없는 기존 기능입니다. 글자 `label/md-regular`, 색 `--color-text-tertiary`, 너비 80 (Select·DatePicker `label`과 같음). 80을 넘는 레이블은 두 줄이 되므로 짧게 씁니다.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 예 |
| --- | --- | --- |
| basic | `TextField` | 이름, 표 안 입력 |
| suffix | `TextField suffix="만원"` | 금액·기간 단위 |
| search | `TextField type="search" search` | 고객 검색 |
| 상태 | `invalid` · `disabled` · `readOnly` | 계산된 값은 `readOnly` |
| 왼쪽 레이블 | `TextField label="…"` | 이름 |
| 리셋 | `resetEnabled` | 긴 입력값, 검색어 |
| 앞뒤 addon | `TextFieldGroup` + `TextFieldGroupAddon align="inline-start"`·`"inline-end"` | `https://` 접두, 검색 버튼 |
| 위아래 안내 | `TextFieldGroupAddon align="block-start"`·`"block-end"` | 입력 형식 안내 |

- 단위 글자만 붙일 때는 `TextFieldGroup`보다 `suffix`를 먼저 씁니다.

## 접근성

- **라벨을 반드시 연결합니다.** `label`을 쓰면 자동으로 연결됩니다. 상자 밖에 라벨을 두면 `useId()`로 만든 id를 `<label htmlFor>`와 `TextField id`에 함께 넣습니다. 레이블이 화면에 없으면 `aria-label`을 줍니다. `placeholder`를 라벨 대신 쓰지 않습니다.
- 오류는 `invalid`와 함께 오류 문구를 화면에 보이게 쓰고 `aria-describedby`로 입력창에 연결합니다. 빨간 테두리만으로 알리지 않습니다.
- 검색 아이콘은 장식이라 읽히지 않습니다. 검색 입력에는 `type="search"`와 읽기 이름을 줍니다.
- 숫자 입력(금액·나이)은 `inputMode="numeric"`, 개인정보는 알맞은 `autoComplete`를 지정합니다.
- 리셋 버튼은 `resetLabel="입력값 지우기"`처럼 무엇을 지우는지 알 수 있게 적습니다.
- id를 하드코딩(`id="name"`)하지 않습니다.

```tsx
const nameId = useId();
const nameErrorId = useId();

<label htmlFor={nameId}>이름</label>
<TextField
  id={nameId}
  value={name}
  onChange={(e) => setName(e.target.value)}
  invalid={hasNameError}
  aria-describedby={hasNameError ? nameErrorId : undefined}
/>
{hasNameError && <p id={nameErrorId}>이름을 입력하세요.</p>}
```

## 하면 안 되는 것

- `state` Prop을 만들거나 `className`으로 상태 모양 흉내 내기 → `invalid`·`disabled`·`readOnly`를 씁니다.
- `TextFieldGroup` 안에서 `TextField`를 직접 쓰기 → `TextFieldGroupInput`을 씁니다 (테두리가 이중으로 그려짐).
- 단위(`원`, `세`)를 `placeholder`나 값에 섞어 넣기 → `suffix`를 씁니다.
- 계산된 결과를 `disabled`로 보여 주기 → 읽을 수 있어야 하므로 `readOnly`를 씁니다.
- 날짜 입력에 TextField를 쓰기 → `DatePicker`를 씁니다.

## 알려진 제약

- 비제어형에서 `reset()`·`setValue()`처럼 이벤트 없이 값을 바꾸면 리셋 버튼 표시가 다음 입력 때까지 맞지 않을 수 있습니다.
- 묶음 안 입력창의 `data-slot` 값은 이전 이름(`input-group-control`)을 그대로 씁니다. InputStepper CSS가 이 값을 참조합니다.
