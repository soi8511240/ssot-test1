# Column

> 파일: `src/components/ui/Column/Column.tsx` (+ `Column.module.css`) · 가이드: `/guide/a2ui/column` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-11). **a2ui 전용**: a2ui 기본 카탈로그 `Column`을 그리는 배치 틀입니다 (`docs/a2ui.md`).

```tsx
import { Column } from "@/components/ui";
```

## Props

`<div>` 속성을 그대로 전달합니다.

| Prop | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `justify` | `start` · `center` · `end` · `between` · `around` · `evenly` · `stretch` | `start` | 세로 방향 배치. Column에 높이가 있을 때만 차이가 보임 |
| `align` | `start` · `center` · `end` · `stretch` | `stretch` | 가로 방향 정렬. `stretch`는 항목이 폭을 채움 |

- 항목 간격은 12px(`--spacing-12`) 고정입니다. 간격 규칙이 정해지면 `gap` Prop을 추가합니다 (`docs/pending.md` P22).
- a2ui 값과의 대응은 `docs/a2ui.md` 3장, 변환은 카탈로그 어댑터에서만 합니다.

## 접근성

- 배치만 하는 `<div>`라 역할(role)이 없습니다. 목록이면 `List`를 씁니다.

## 하면 안 되는 것

- a2ui 화면이 아닌 일반 페이지 배치에 쓰기 → Tailwind `flex flex-col` 클래스로 배치합니다.
- `className`으로 간격 바꾸기. 높이(`h-60` 등)와 폭은 배치라 허용합니다.
