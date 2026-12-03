# ScrollArea

> 파일: `src/components/ui/ScrollArea/ScrollArea.tsx` (+ `ScrollArea.module.css`) · 가이드: `/guide/scrollarea` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-02). 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { ScrollArea, ScrollBar } from "@/components/ui";
```

Radix ScrollArea 기반입니다. 브라우저 기본 스크롤바를 숨기고, 얇은(8px) 둥근 스크롤바를 대신 그립니다. 세로 스크롤바는 `ScrollArea`에 이미 들어 있고, 가로 스크롤바는 `ScrollBar orientation="horizontal"`을 직접 넣습니다.

## Props

**`ScrollArea`** (Radix `ScrollArea.Root` 속성)

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `type` | `hover` · `auto` · `always` · `scroll` | `hover` | 스크롤바 표시 방식. `hover`: 마우스를 올렸을 때 / `auto`: 넘칠 때 항상 / `always`: 항상 / `scroll`: 스크롤하는 동안 |
| `scrollHideDelay` | `number`(ms) | `600` | 스크롤바가 사라지기까지 시간. `hover`·`scroll`에서만 적용 |
| `className` | `string` | | 바깥 묶음(Root)에 붙음. **높이(`h-*`)를 정해야 세로 스크롤이 생깁니다** |
| `children` | `ReactNode` | | 스크롤할 내용 (viewport 안에 들어감) |

**`ScrollBar`** (Radix `ScrollAreaScrollbar` 속성)

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `orientation` | `vertical` · `horizontal` | `vertical` | 방향. 가로 스크롤에 `horizontal`로 씁니다 |
| `className` | `string` | | 스크롤바에 붙음 |

- 스크롤바: 세로 폭 8px(오른쪽 안쪽 여백 10px), 가로 높이 8px. 손잡이 색 `--line02`.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 세로 | `<ScrollArea className="h-64">` + 목록 | 약관 항목 목록 |
| 가로 | `<ScrollArea className="w-full">` + 내용 폭 `max-content` + `<ScrollBar orientation="horizontal" />` | 추천 상품 카드 가로 나열 |
| 긴 글 | `<ScrollArea className="h-40">` + 문단 | 약관 전문 |
| 양방향 | 높이 + 넓은 내용 + `<ScrollBar orientation="horizontal" />` | |
| 레이아웃 영역 | `DefaultLayout` 본문, 가이드 레이아웃 샘플(`contentBoxScrollArea`) | |

```tsx
<ScrollArea className="h-40 rounded-lg border bg-base">
  <p className="whitespace-pre-line p-4 text-sm leading-7 text-font-g">{termsText}</p>
</ScrollArea>

{/* 가로 */}
<ScrollArea className="w-full rounded-lg border bg-base">
  <div className="flex gap-4 p-4" style={{ width: "max-content" }}>{/* 카드 */}</div>
  <ScrollBar orientation="horizontal" />
</ScrollArea>
```

## 접근성

- 스크롤바는 마우스·터치용입니다. 키보드로 스크롤하려면 스크롤 영역(viewport)에 포커스가 가야 합니다.
    - viewport에 `tabIndex`가 없습니다. 안에 버튼·링크 같은 포커스 가능한 요소가 없으면, 브라우저에 따라 키보드로 스크롤할 수 없습니다.
    - viewport에 포커스가 가면 `focus-visible` 테두리가 보입니다.
- 기본 `type="hover"`는 마우스를 올리기 전까지 스크롤바가 보이지 않습니다. 브라우저 기본 스크롤바도 숨겨져 있어, 더 볼 내용이 있는지 알기 어렵습니다.

## 하면 안 되는 것

- `className`·`ScrollBar className`으로 스크롤바 폭·색 바꾸기
    - 허용: 바깥 묶음의 크기·배치·테두리(`h-64`, `w-full`, `max-w-md`, `rounded-lg border bg-base`. 가이드 예시)
- 표(`Table`) 가로 스크롤에 쓰기 → `overflow-x-auto` 묶음을 씁니다. (`docs/components/Table.md`)
- 높이 없이 세로 스크롤 기대하기 → 높이(`h-*`)나 부모 높이를 정해야 스크롤이 생깁니다.

## 알려진 제약

- 가로 `ScrollBar`를 따로 넣는 자리가 없어, `ScrollArea`의 `children`으로 넣으면 viewport 안(내용 옆)에 들어갑니다. Radix가 권하는 구조(Root 바로 아래)와 다릅니다. 가이드 예시는 모두 이 구조입니다. (`docs/components/Table.md` "하면 안 되는 것" 참고)
- `ScrollArea`에 세로 `ScrollBar`가 항상 들어 있어, 세로 스크롤바를 뺄 수 없습니다.
- 세로 스크롤바의 `margin-right: 10px` 때문에 스크롤바가 오른쪽 끝에서 10px 안쪽에 그려집니다.
- `focus-visible` 그림자에 쓰는 `--ring` 토큰이 프로젝트에 없어 대체값 `rgba(0, 0, 0, 0.5)`가 쓰입니다.
- 가이드 샘플 일부가 디자인 토큰이 아닌 색 클래스(`text-slate-*`, `bg-green-100` 등)를 씁니다. 가이드 샘플은 이번 작업(문서 작성) 범위가 아니라 그대로 둡니다.
