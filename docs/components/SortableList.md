# SortableList

> 파일: `src/components/ui/SortableList/SortableList.tsx` (+ `SortableList.module.css`, `sortableListDragHandleClassName.ts`) · 가이드: `/guide/sortable-list` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-02). 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { SortableList, sortableListDragHandleClassName } from "@/components/ui";
import type {
  SortableListItemShape, SortableListProps, SortableListRenderArgs,
} from "@/components/ui";
```

`@dnd-kit` 기반의 세로 목록입니다. 항목을 끌어서(또는 키보드로) 순서를 바꿉니다. 항목 한 줄의 모양과 드래그 손잡이는 `renderItem`으로 직접 그립니다.

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `items` | `T[]` (`T`는 `{ id: string }`을 포함) | — (필수) | 항목 배열. `id`는 **문자열**이고 목록 안에서 고유 |
| `onReorder` | `(items: T[]) => void` | — (필수) | 순서가 바뀐 새 배열. 받아서 `items`로 다시 넘김(제어형만 있음) |
| `renderItem` | `(args) => ReactNode` | — (필수) | 항목 한 줄 그리기 (아래) |
| `dndId` | `string` | `"sortable-list"` | 드래그 영역 id. 한 화면에 목록이 여러 개면 서로 다르게 |
| `className` | `string` | | `<ul>`에 붙음. 배치용 |

**`renderItem` 인자** (`SortableListRenderArgs<T>`)

| 키 | 설명 |
| --- | --- |
| `item` · `index` | 항목과 현재 순서 |
| `dragHandleProps` | 드래그 손잡이에 펼쳐 넣는 속성(이벤트·`ref`·`role`·`tabIndex`·`aria-*`). **손잡이에만** 붙임 |
| `isDragging` | 끌고 있는 항목이면 `true` |

- `sortableListDragHandleClassName`: 손잡이에 붙이는 클래스. `touch-action: none`(모바일 스크롤과 구분), 마우스 커서 grab/grabbing.
- 목록(`<ul>`) 항목 간격은 8px, 끌고 있는 항목은 반투명(0.65)입니다.

**드래그 시작 조건**

| 입력 | 시작 |
| --- | --- |
| 마우스 | 손잡이를 누르고 8px 이상 움직임 |
| 터치 | 손잡이를 200ms 누르고 있음 (그 전에 5px 넘게 움직이면 스크롤) |
| 키보드 | 손잡이에 포커스 → Space·Enter로 들기 → ↑·↓로 이동 → Space·Enter로 놓기, Esc로 취소 |

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 손잡이 드래그 | `renderItem` 안 `<button>`에 `dragHandleProps` + `sortableListDragHandleClassName` | 설계서 출력 항목 순서 |
| 선택 후 버튼 이동 | 손잡이 드래그 + 항목 선택 버튼 + 바깥 "위로/아래로" 버튼(`arrayMove`로 같은 배열 갱신) | 비교 상품 순서 바꾸기 |

```tsx
const [items, setItems] = useState([
  { id: "customer", label: "고객 정보" },
  { id: "coverage", label: "담보 내역" },
  { id: "premium", label: "보험료" },
]);

<SortableList
  dndId="print-order"
  items={items}
  onReorder={setItems}
  renderItem={({ item, dragHandleProps }) => (
    <div className="flex items-center gap-2">
      <button
        type="button"
        className={sortableListDragHandleClassName}
        {...dragHandleProps}
        aria-label={`${item.label} 순서 변경`}
      >
        {/* 손잡이 아이콘 (aria-hidden) */}
      </button>
      <span>{item.label}</span>
    </div>
  )}
/>
```

- 항목이 0개일 때 목록은 빈 `<ul>`만 남습니다. 빈 상태 문구는 바깥에서 따로 보여 줍니다. (가이드 Playground 예시)

## 접근성

- 손잡이는 `<button type="button">`으로 만들고, 어떤 항목을 옮기는지 알 수 있는 `aria-label`을 줍니다. 예: `"순서 변경"` (X) → `"담보 내역 순서 변경"` (O)
- 손잡이 아이콘에는 `aria-hidden`을 줍니다.
- `dragHandleProps`를 항목 전체(행)에 붙이지 않습니다. 행 안의 다른 버튼을 누를 수 없게 되고, 모바일에서 스크롤과 겹칩니다.
- 손잡이 포커스 표시를 없애지 않습니다. 키보드 드래그는 포커스가 손잡이에 있어야 시작됩니다.

## 하면 안 되는 것

- `className`으로 목록 간격·드래그 중 모양 바꾸기
    - 허용: `className="w-full max-w-md"` 같은 배치, 항목 안쪽 모양은 `renderItem`에서 그림
- 손잡이 없이 `dragHandleProps`를 `<li>`·행 `<div>`에 붙이기
- 한 화면의 목록 두 개에 같은 `dndId`(또는 둘 다 생략) 쓰기
- `id`에 숫자 쓰기 → 문자열로 바꿉니다.

## 알려진 제약

- 화면낭독기 안내(들기·이동·놓기 알림, 조작 설명)가 `@dnd-kit` 기본값인 **영어**로 나옵니다.
- 클래스 병합에 `cn()`이 아니라 `clsx`를 씁니다. 내보내기는 `export function`입니다(`docs/stack.md` 4장은 `cn()`, `export { … }`).
- 가로 목록·여러 목록 사이 이동은 지원하지 않습니다(세로 정렬 전략 고정).
- 가이드 샘플은 아이콘을 `lucide-react`로 쓰고(아이콘 규칙과 다름), "선택 후 버튼 이동" 예시는 역할 없는 `<div>`에 `aria-selected`를 씁니다. 가이드 샘플은 이번 작업(문서 작성) 범위가 아니라 그대로 둡니다.
