# Radio

> 파일: `src/components/ui/Radio/Radio.tsx` (+ `Radio.module.css`) · 가이드: `/guide/radio` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-02). 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { Radio, RadioGroup } from "@/components/ui";
```

Radix RadioGroup 기반입니다. `Radio`는 반드시 `RadioGroup` 안에서 씁니다.

## Props

**RadioGroup** — 하나만 고르는 묶음 (Radix `RadioGroup.Root` 속성, `role="radiogroup"`)

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `value` + `onValueChange` | `string` / `(value: string) => void` | — | 제어형 (값은 부모 `useState`) |
| `defaultValue` | `string` | — | 처음 선택 값 (비제어형) |
| `disabled` | `boolean` | `false` | 묶음 전체 비활성 |
| `name` · `required` | | | 폼 제출용 |
| `orientation` | `horizontal` · `vertical` | — | 방향키 이동 방향만 바꿉니다. 배치(가로·세로 정렬)는 바뀌지 않으므로 `className`으로 정합니다 |
| `className` | `string` | | 배치용. 기본은 세로 한 줄(`flex-direction: column`, 간격 12px) |
| 그 외 | `id`, `aria-*` 등 | | 묶음(`div`)에 전달 |

**Radio** — 항목 하나 (전체가 `<label>`로 감싸져 글자를 눌러도 선택됨)

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `value` | `string` | — | 항목 구분 값 (필수) |
| `label` | 글자 · 요소 | — | 동그라미 옆 글자 |
| `disabled` | `boolean` | `false` | 이 항목만 선택 불가 |
| `children` | `<Radio.item />` + `<Radio.label>` | — | 라벨에 설명을 덧붙이는 등 직접 구성할 때. 쓰면 `label`은 무시됩니다 |
| `className` · `wrapperClassName` · `labelClassName` | `string` | | 동그라미 / 감싸는 `<label>` / 라벨 글자에 붙음 (아래 "하면 안 되는 것") |
| 그 외 | `id`, `aria-invalid`, `aria-describedby` 등 | | 동그라미(`button role="radio"`)에 전달 |

- `Radio.item` · `Radio.label`은 `Radio.Item` · `Radio.Label`과 같습니다. `Radio.item`은 바깥 `Radio`의 `value`·`disabled` 등을 그대로 이어받으므로 따로 넘기지 않습니다.
- `Radio.label`도 `<div>` 속성(`id` 등)을 그대로 전달합니다.
- **폼 라이브러리(React Hook Form 등):** `register`(네이티브 `onChange`)가 아니라 `Controller`로 `RadioGroup`에 `value`·`onValueChange`·`onBlur`·`name`·`disabled`를 연결합니다. 오류는 각 `Radio`에 `aria-invalid`로 넘깁니다. (`ref`는 묶음 `<div>`에 붙어, 오류 시 자동 포커스는 되지 않습니다)

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 기본 | `RadioGroup` + `<Radio value="…" label="…" />` | 성별, 납입 주기 (월납·연납) |
| 제어형 | `RadioGroup value` + `onValueChange` | 선택에 따라 아래 입력 항목을 바꿀 때 |
| 라벨 + 설명 | `children`에 `Radio.item` + `Radio.label` | "표준형" + 한 줄 설명 |
| 비활성 | 항목 `disabled` (선택/미선택 둘 다) · `RadioGroup disabled`(전체) | 가입 조건상 고를 수 없는 플랜 |
| 오류 | 항목 `aria-invalid="true"` (빨간 테두리, 선택되면 빨간 채움) | 필수 선택 누락 |

- variant·size Props는 없습니다.

## 크기

| 항목 | 값 (`Radio.module.css`) |
| --- | --- |
| 동그라미 (`.radioItem`) | 20 × 20px, 테두리 1px |
| 선택 점 (`.radioDot`) | 8 × 8px |
| 동그라미 ↔ 글자 간격 (`.radioField` gap) | 8px |
| 라벨 글자 (`.radioLabel`) | 14px / 줄 높이 1.4, 굵기 500, 최소 높이 20px |
| 묶음 기본 간격 (`.radioGroup` gap) | 12px (세로) |

## 접근성

- Radix가 `role="radiogroup"` · `role="radio"` · `aria-checked`, 방향키 이동, `Tab`으로 묶음 진입을 자동으로 넣어 줍니다.
- **항목 이름:** `label`(또는 `Radio.label`)이 `<label>` 안에 있어 항목 이름이 됩니다. `label` 없이 쓸 때는 `aria-label`을 반드시 넣습니다.
- **묶음 이름:** `RadioGroup`에 `aria-labelledby`(묶음 제목 id)를 넣습니다. 컴포넌트가 자동으로 넣어 주지 않습니다.
- 오류는 `aria-invalid="true"`(빨간 표시)와 함께 오류 문구를 보이게 쓰고 `aria-describedby`로 연결합니다. 색만으로 알리지 않습니다.
- id는 `useId()`로 만듭니다. 하드코딩하지 않습니다.

```tsx
const titleId = useId();

<p id={titleId}>납입 주기</p>
<RadioGroup aria-labelledby={titleId} value={cycle} onValueChange={setCycle} className="flex flex-col gap-2">
  <Radio value="monthly" label="월납" />
  <Radio value="yearly" label="연납" />
</RadioGroup>
```

## 하면 안 되는 것

- `wrapperClassName`·`labelClassName`에도 `className`과 같은 규칙(배치·간격만)을 적용합니다.
- `RadioGroup` 밖에서 `Radio` 쓰기 → Radix가 오류를 냅니다.
- `Radio`에 `value` 빠뜨리기 → 빈 문자열(`""`)로 처리되어 항목을 구분할 수 없습니다.
- `orientation="horizontal"`만 주고 가로로 놓이길 기대하기 → 배치는 `className`(`flex-row` 등)으로 정합니다.
- 여러 개를 고르는 선택에 라디오 쓰기 → `Checkbox`를 씁니다.

## 알려진 제약

- 비활성 항목의 라벨 글자는 색이 그대로이고 커서만 바뀝니다. (동그라미만 회색으로 바뀜)
- `children`으로 구성하면 `Radio`에 준 `ref`가 동그라미에 연결되지 않습니다.
- 가이드 예시의 `RadioGroup`에는 묶음 이름(`aria-labelledby`)이 없습니다. 가이드 샘플은 이번 작업(문서 작성) 범위가 아니라 그대로 둡니다.
