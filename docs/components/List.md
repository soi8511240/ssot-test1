# List

> 파일: `src/components/ui/List/List.tsx` (+ `List.module.css`) · 가이드: `/guide/a2ui/list` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-11). **a2ui 전용**: a2ui 기본 카탈로그 `List`를 그리는 반복 항목 틀입니다 (`docs/a2ui.md`).

```tsx
import { List } from "@/components/ui";
```

## Props

`<ul>` 속성을 그대로 전달합니다. 자식 하나하나를 `<li>`로 감쌉니다.

| Prop | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `direction` | `vertical` · `horizontal` | `vertical` | 항목을 쌓는 방향. `horizontal`은 넘치면 가로 스크롤 |
| `align` | `start` · `center` · `end` · `stretch` | `stretch` | 교차 방향 정렬 |
| `children` | `ReactNode` | — | 항목들. `null`·`false`인 자식은 `<li>`를 만들지 않음 |

- 항목 간격은 12px(`--spacing-12`) 고정입니다 (`docs/pending.md` P22).

## TextList와 고르는 법

| 쓰임 | 컴포넌트 |
| --- | --- |
| 카드·버튼 등 **아무 컴포넌트**를 반복, 마커 없음 (a2ui `List`) | `List` |
| 글 목록에 **마커**(•·1.·① 등)가 붙음 | `TextList` |

## 접근성

- `<ul role="list">`로 그립니다. `list-style: none`인 목록을 Safari가 목록으로 읽지 않는 문제 때문에 `role`을 다시 줍니다.
- 자식을 `<li>`로 직접 감싸므로 자식에 `<li>`를 넣지 않습니다.

## 하면 안 되는 것

- 마커가 필요한 글 목록에 쓰기 → `TextList`
- 자식으로 `<li>` 넣기 (`<li>` 안에 `<li>`가 생김)
- `className`으로 항목 간격 바꾸기 (12px 고정, Column과 같은 예외)
