# Checkbox

> 파일: `src/components/ui/Checkbox/Checkbox.tsx` (+ `Checkbox.module.css`) · 가이드: `/guide/checkbox` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `Checkbox`(node `73:5227`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { Checkbox, CheckboxGroup } from "@/components/ui";
```

Radix Checkbox 기반입니다.

## Props

**Checkbox** — 체크박스 하나 (전체가 `<label>`로 감싸져 글자를 눌러도 체크됨)

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `checked` + `onCheckedChange` | `boolean` · `"indeterminate"` / 함수 | — | 제어형 (Figma `checked`) |
| `defaultChecked` | `boolean` | `false` | 처음 체크 상태 (비제어형) |
| `disabled` | `boolean` | `false` | 선택 불가 (Figma `state=disabled`) |
| `label` | 글자 · 요소 | — | 체크박스 옆 글자 |
| `value` | `string` | — | `CheckboxGroup` 안에서 항목 구분 값 |
| `children` | `<Checkbox.item />` + `<Checkbox.label>` | — | 라벨에 설명을 덧붙이는 등 직접 구성할 때. `Checkbox.label`은 `id` 등 `<div>` 속성을 그대로 받습니다 |
| 그 외 | `id`, `name`, `required`, `aria-invalid`, `aria-label` 등 | | 체크박스(버튼)에 전달 |

**CheckboxGroup** — 여러 개를 배열 값으로 묶을 때: `value` + `onValueChange` (제어형) 또는 `defaultValue` (`string[]`)

- **폼 라이브러리(React Hook Form 등):** `Controller`로 연결합니다. 하나짜리는 `checked`·`onCheckedChange`·`onBlur`·`name`·`ref`(체크 상자 `<button>`이라 오류 시 포커스됨), 묶음은 `CheckboxGroup`에 `value`·`onValueChange`(`string[]`, 기본값 `[]`)·`onBlur`를 넘깁니다.

## 모양

| checked | state | 배경 | 테두리 | 체크 |
| --- | --- | --- | --- | --- |
| `true` | `default` | `--color-bg-brand` | 없음 | 12px 흰색 (`--color-icon-inverse`) |
| `true` | `disabled` | `--color-bg-disabled` | 없음 | 12px 흰색 |
| `false` | `default` | `--color-bg-canvas` | `--color-border-strong` | 없음 |
| `false` | `disabled` | `--color-bg-neutral` | `--color-border-strong` | 없음 |

- 크기 20 × 20, 모서리 6(`--radius-xs`). 라벨과의 간격 8, `CheckboxGroup` 기본 세로 간격 12.
- 라벨 글자는 `label/md-strong`(14·500), `--color-text-primary`.
- Figma에 없는 상태: `"indeterminate"`(일부 선택)는 checked와 같은 배경에 빼기(`minus`) 아이콘, `aria-invalid="true"`는 테두리만 `--color-border-error`.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 예 |
| --- | --- | --- |
| 기본 | `<Checkbox label="…" />` | 약관 동의 |
| 글자 없이 | `<Checkbox aria-label="…" />` | 표 안 행 선택 |
| 그룹 | `CheckboxGroup` + `Checkbox value="…"` | 약관 여러 개 |
| 전체 선택 | `checked={true \| "indeterminate" \| false}` | 그룹 위 "전체 동의" |
| 라벨 + 설명 | `children`에 `Checkbox.item` + `Checkbox.label` | "개인정보 수집 동의" + 한 줄 설명 |
| 오류 | `aria-invalid="true"` | 필수 약관 미동의 |
| 비활성 | `disabled` (체크/미체크 둘 다) | 선택 불가 항목 |

## 접근성

- Radix가 `role="checkbox"`, `aria-checked`, `Space` 키 토글을 자동으로 넣어 줍니다.
- **`label`이 없으면 이름이 없는 체크박스가 됩니다.** 글자 없이 쓸 때는 `aria-label`을 반드시 넣습니다. 예: `aria-label="홍길동 고객 선택"`
- 여러 개를 묶을 때는 `CheckboxGroup`에 `role="group"`과 `aria-labelledby`(묶음 제목 id) 또는 `aria-label`을 넣습니다. 컴포넌트가 자동으로 넣어 주지 않습니다.
- 오류는 `aria-invalid="true"`와 함께 오류 문구를 보이게 쓰고 `aria-describedby`로 연결합니다.
- 필수 약관은 `required`를 넣고 라벨에 "(필수)"를 글자로 적습니다.

## 하면 안 되는 것

- `wrapperClassName`·`labelClassName`에도 `className`과 같은 규칙(배치·간격만)을 적용합니다.
- 하나만 고르는 선택에 체크박스 쓰기 → `Radio`. 켜고 끄는 설정은 `Switch`.
- `CheckboxGroup` 안에서 `Checkbox`에 `value` 빠뜨리기 → 그룹 값에 반영되지 않습니다.
