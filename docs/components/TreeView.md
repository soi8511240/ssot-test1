# TreeView

> 파일: `src/components/ui/TreeView/TreeView.tsx` (+ `TreeView.scss`) · 가이드: `/guide/tree-view` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-02). 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { TreeView } from "@/components/ui";
import type { TreeViewNode, TreeViewNodeId, TreeViewProps } from "@/components/ui";
```

`@minoru/react-dnd-treeview`(react-dnd) 기반의 폴더·파일형 트리입니다. 노드 한 줄의 모양(펼침 버튼, 아이콘, 체크박스)은 컴포넌트가 그리지 않고 **`renderNode`로 직접 그립니다.** 수정·추가·삭제도 `treeData`를 바꿔서 합니다.

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `treeData` | `TreeViewNode[]` | — (필수) | 평평한 노드 배열 (아래) |
| `rootId` | `string \| number` | `0` | 최상위 노드들의 `parent` 값 |
| `onTreeDataChange` | `(next: TreeViewNode[]) => void` | 없음 | 드래그로 바뀐 트리. **있으면 제어형**(받은 값을 `treeData`로 다시 넘김) |
| `dragEnabled` | `boolean` | `false` | 드래그로 순서·위치 바꾸기 |
| `enablePlaceholder` | `boolean` | `false` | 드래그 중 놓일 위치를 2px 선(`--primary`)으로 표시. 켜면 자동 정렬·폴더 우선 배치가 꺼짐 |
| `dropTargetOffsetPx` | `number` | 라이브러리 기본 | 드롭 판정 여백(px) |
| `withDndProvider` | `boolean` | `true` | 내부에서 `DndProvider`를 만듦. 바깥에서 이미 감쌌으면 `false` |
| `checkedIds` / `defaultCheckedIds` | `TreeViewNodeId[]` | 없음 / `[]` | 체크된 노드 (제어형 / 비제어형) |
| `onCheckedIdsChange` | `(next: TreeViewNodeId[]) => void` | 없음 | 체크가 바뀔 때 |
| `checkCascade` | `boolean` | `false` | 부모·자식 체크 연동 (아래) |
| `renderNode` | `(node, ctx) => ReactNode` | 없음 | 노드 한 줄 그리기. 없으면 기본 렌더(글자 + `[+]`/`[-]`) |
| `indentPerDepthPx` | `number` | `10` | 깊이당 들여쓰기. **기본 렌더와 placeholder에만 적용** (`renderNode`에서는 `ctx.depth`로 직접 지정) |
| `className` | `string` | | 바깥 `<div class="treeView">`에 붙음. 배치용 |

**`TreeViewNode`**

| 키 | 값 | 설명 |
| --- | --- | --- |
| `id` | `string \| number` | 필수. 고유 값 |
| `parent` | `string \| number` | 필수. 부모 `id` (최상위는 `rootId`) |
| `text` | `string` | 필수. 노드 이름 |
| `droppable` | `boolean` | 폴더 노드. 자식을 가질 수 있고 드래그로 안에 넣을 수 있음 |
| 그 외 | `unknown` | 화면에 쓸 값을 자유롭게 추가 |

**`renderNode`의 `ctx`**

| 키 | 설명 |
| --- | --- |
| `depth` | 깊이 (0부터). 들여쓰기에 씀 |
| `isOpen` · `onToggle` | 펼침 상태 / 펼치기·접기 |
| `handleRef` | 드래그 손잡이 요소에 붙이는 ref |
| `draggable` · `isDragging` · `isDropTarget` | 드래그 상태 |
| `isChecked` · `onCheckToggle` | 체크 상태 / 체크 바꾸기 (`checkCascade` 반영) |

**`checkCascade` 동작**

- 체크: 그 노드와 모든 하위 노드가 체크되고, 형제가 모두 체크된 부모도 위로 차례로 체크됩니다.
- 해제: 그 노드와 모든 하위 노드, 그리고 모든 상위 노드가 해제됩니다.
- 일부만 체크된 상태(indeterminate)는 없습니다.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 읽기 전용 | `treeData` + `renderNode` | 상품 분류(보장성 > 암보험 > 상품) 보기 |
| 드래그 순서 변경 | `dragEnabled` + `onTreeDataChange` (+ `enablePlaceholder`) | 상품 분류 순서 정리 |
| 멀티 체크 | `checkedIds` + `onCheckedIdsChange` + `checkCascade`, `renderNode` 안에 체크박스 | 담보 분류 여러 개 선택 |
| 수정 · 추가 · 삭제 | `renderNode` 안 버튼에서 `treeData`를 바꿈 | 분류 이름 변경, 하위 분류 추가 |
| 여러 영역 사이 이동 | 같은 `treeData`를 `rootId`만 다르게 여러 개 + 바깥 `DndProvider` 하나 + `withDndProvider={false}` | 담보를 "선택 / 미선택" 영역으로 옮기기 |

```tsx
const [treeData, setTreeData] = useState<TreeViewNode[]>(initialData);
const [checkedIds, setCheckedIds] = useState<TreeViewNodeId[]>([]);

<TreeView
  treeData={treeData}
  onTreeDataChange={setTreeData}
  checkedIds={checkedIds}
  onCheckedIdsChange={setCheckedIds}
  checkCascade
  renderNode={(node, { depth, isOpen, onToggle, isChecked, onCheckToggle }) => (
    <div style={{ marginLeft: depth * 10 }} className="flex items-center gap-2">
      {node.droppable ? (
        <button type="button" onClick={onToggle} aria-label={`${node.text} ${isOpen ? "접기" : "펼치기"}`}>
          {/* 펼침 아이콘 (aria-hidden) */}
        </button>
      ) : null}
      <Checkbox label={node.text} checked={isChecked} onCheckedChange={onCheckToggle} />
    </div>
  )}
/>
```

- 들여쓰기는 `ctx.depth`로 인라인 `marginLeft`를 줍니다. (가이드 예시와 같음)
- `dragEnabled`를 쓰면 `onTreeDataChange`로 `treeData`를 갱신합니다. 없으면 놓아도 원래 자리로 돌아갑니다.
- 체크박스는 `Checkbox`(`label` 포함)를 씁니다. (가이드 Playground 예시)
- 한 화면에 드래그하는 TreeView가 여러 개면 바깥을 `DndProvider` 하나로 감싸고 각 TreeView에 `withDndProvider={false}`를 줍니다.

## 접근성

- 트리는 `role="list"`/`listitem` 목록으로 나옵니다. `tree`/`treeitem` 역할, `aria-expanded`, 방향키 이동은 **없습니다.** 키보드 조작은 `renderNode` 안에 둔 `<button>`·`Checkbox`의 Tab 이동과 Enter·Space뿐입니다.
- 펼치기·접기는 `<button type="button">`으로 만들고, 어느 노드인지 알 수 있는 `aria-label`을 줍니다. 예: `"접기"` (X) → `"암보험 접기"` (O)
- 아이콘 버튼(수정·추가·삭제)에는 한국어 `aria-label`을 주고, 아이콘에는 `aria-hidden`을 줍니다.
- 드래그 이동은 마우스·터치로만 됩니다(키보드 드래그 없음). 키보드 사용자도 할 수 있어야 하는 이동이면 따로 버튼을 둡니다.

## 하면 안 되는 것

- `className`으로 트리 테두리·여백 바꾸기 → 기본 모양(1px `--line01` 테두리, 안쪽 여백 20px)을 그대로 씁니다.
    - 허용: `className="mt-4"`, 폭 같은 배치
- `renderNode` 없이 기본 렌더(`[+]`/`[-]`) 쓰기 → 펼침 표시가 `<span onClick>`이라 키보드로 누를 수 없습니다.
- 펼침·체크를 `<span onClick>`·`<div onClick>`으로 만들기 → `<button>`·`Checkbox`를 씁니다.
- 체크박스를 `<input type="checkbox">`로 직접 만들기 → `Checkbox`를 씁니다.

## 알려진 제약

- `onTreeDataChange` 없이 `dragEnabled`를 켜면 드롭 결과가 반영되지 않습니다(비제어형에서 드롭 시 내부 상태를 갱신하지 않음).
- `className`을 주지 않으면 바깥 `<div>` 클래스에 `undefined`가 붙습니다(`"treeView undefined"`). `cn()`을 쓰지 않습니다.
- 스타일 파일이 CSS Module이 아닌 전역 SCSS(`.treeView`, `.treeViewPlaceholder`)입니다.
- 라이브러리 타입과 맞추느라 `any`를 씁니다. `export default`도 함께 있습니다(`docs/stack.md` 4장은 이름 있는 export).
- 가이드 샘플은 아이콘을 `lucide-react`로 쓰고(아이콘 규칙과 다름), 멀티 체크 예시는 `<input type="checkbox">`, `aria-label`이 영어(`"select …"`, `"edit"`, `"drag handle"`)입니다. 드래그 손잡이는 `role="button" tabIndex={0}`이지만 키보드로 동작하지 않습니다. 가이드 샘플은 이번 작업(문서 작성) 범위가 아니라 그대로 둡니다.
