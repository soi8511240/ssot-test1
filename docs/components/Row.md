# Row

> 파일: `src/components/ui/Row/Row.tsx` (+ `Row.module.css`) · 가이드: `/guide/a2ui/row` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-11). **a2ui 전용**: a2ui 기본 카탈로그 `Row`를 그리는 배치 틀입니다 (`docs/a2ui.md`).

```tsx
import { Row } from "@/components/ui";
```

## Props

`<div>` 속성을 그대로 전달합니다.

| Prop | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `justify` | `start` · `center` · `end` · `between` · `around` · `evenly` · `stretch` | `start` | 가로 방향 배치. `stretch`는 항목이 남는 폭을 나눠 가짐 |
| `align` | `start` · `center` · `end` · `stretch` | `stretch` | 세로 방향 정렬 |

- 항목 간격은 12px(`--spacing-12`) 고정입니다. 간격 규칙이 정해지면 `gap` Prop을 추가합니다 (`docs/pending.md` P22).
- a2ui 값과의 대응(`spaceBetween` → `between` 등)은 `docs/a2ui.md` 3장, 변환은 카탈로그 어댑터에서만 합니다.

## 접근성

- 배치만 하는 `<div>`라 역할(role)이 없습니다. 목록이면 `List`, 내용 묶음이면 `<section>`·`Card`를 씁니다.
- `justify`·`align`은 보이는 순서만 바꾸지 않으므로 Tab 순서와 화면 순서가 같습니다. 순서를 바꾸려고 `flex-direction: row-reverse` 같은 덮어쓰기를 하지 않습니다.

## 하면 안 되는 것

- a2ui 화면이 아닌 일반 페이지 배치에 쓰기 → 일반 페이지는 Tailwind `flex` 클래스로 배치합니다 (`docs/stack.md` 4장).
- `className`으로 간격 바꾸기 (`<Row className="gap-8">`) → 간격 규칙이 정해질 때까지 고정입니다.
