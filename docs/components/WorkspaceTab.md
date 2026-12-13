# WorkspaceTab

> 파일: `src/components/patterns/WorkspaceTab/WorkspaceTab.tsx` (+ `WorkspaceTab.module.css`) · 가이드: `/guide/patterns/workspace-tab` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `WorkspaceTab`(node `100:1112`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { WorkspaceTab } from "@/components/patterns";
import { WorkspaceTabList } from "@/components/patterns/WorkspaceTab/WorkspaceTab";
```

## Props

### WorkspaceTab

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `variant` | `tab` · `add` | `tab` | Figma `type`. HTML `type`과 겹치지 않도록 `variant`로 씁니다 |
| `children` | `ReactNode` | — | 탭 글자 (Figma `label`). `tab`에만 |
| `selected` | `boolean` | `false` | 선택된 탭 (Figma `state=active`) → `aria-selected`. `tab`에만 |
| `onRemove` | `MouseEventHandler` | — | 닫기 버튼(`Button` `iconOnly` ghost xs round, `cross-circle`)을 눌렀을 때. 없으면 닫기 버튼을 그리지 않음 |
| `removeLabel` | `string` | `"탭 닫기"` | 닫기 버튼 `aria-label`. "홍길동 설계 A 탭 닫기"처럼 탭 이름을 넣습니다 |
| `aria-label` | `string` | `add`: `"새 탭 추가"` | |
| 그 외 | `onClick` 등 `<button>` 속성 | | `tab`은 안쪽 탭 버튼, `add`는 버튼에 전달. `className`은 바깥 모양에 |

### WorkspaceTabList

`role="tablist"` 묶음 (`<div>` 속성 전달, 간격 8). `variant="tab"`은 반드시 이 안에 둡니다.

Export 타입: `WorkspaceTabProps`, `WorkspaceTabListProps`, `WorkspaceTabVariant`

## 모양

| variant · 상태 | 배경 | 테두리 · 그림자 | 아이콘 | 글자 |
| --- | --- | --- | --- | --- |
| tab default | `--color-bg-subtle` | 없음 | document 20 `--color-icon-default` | `label/md-regular` |
| tab hover | `--color-bg-neutral` | 없음 | 〃 | 〃 |
| tab selected | `--color-bg-canvas` | `--color-border-brand` + `--shadow-brand` | `--color-icon-brand` | `label/md-strong` |
| add default | `--color-bg-subtle` | — | add 20 `--color-icon-default` | — |
| add hover | `--color-bg-neutral` | — | 〃 | — |

- tab: 높이 36, 왼쪽 12 · 오른쪽 8, 간격 8(아이콘-글자 4), 알약형. 크기가 바뀌지 않도록 항상 1px 투명 테두리를 둡니다.
- add: 36 원형. Figma add에는 active가 없습니다.
- 탭 묶음 간격 8은 Figma에 없어 정했습니다.

## 구성

- `Icon`, `Button` (primitive, `iconOnly` xs)

## 접근성

- 탭 안에 닫기 버튼이 있어 버튼끼리 겹치지 않도록, 바깥 `<div>`가 모양을 맡고 `role="tab"` 버튼과 닫기 버튼을 나란히 둡니다.
- `WorkspaceTabList`에 `aria-label`을 줍니다. 탭이 패널을 바꾸면 `aria-controls`를 넘깁니다.
- 방향키 이동(roving tabindex)은 포함하지 않습니다. 필요하면 사용하는 쪽에서 `tabIndex`·`onKeyDown`을 넘깁니다.
- add 버튼은 탭이 아니므로 `WorkspaceTabList` 바깥 옆에 둡니다.

## 하면 안 되는 것

- `variant="tab"`을 `WorkspaceTabList` 밖에 두기 (role=tab은 tablist 안에 있어야 함)
- `className`으로 색·높이 바꾸기
- 닫기 버튼에 탭 이름 없는 `removeLabel` 그대로 두기 (탭이 여러 개면 구분 불가)
