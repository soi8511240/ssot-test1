---
status: 초안 # 임시 | 초안 | 확정 | 동결
---

# 공통 컴포넌트 (Components)

> 이 문서는 프로젝트의 **공통 컴포넌트 전체 목록과 상태**를 관리합니다. 공통 훅 목록은 `docs/hooks.md`를 따릅니다.
> 컴포넌트별 사용 규칙(Props, variant, 접근성, 금지 사항)은 `docs/components/{이름}.md`, 실제 예시는 `/guide/{경로}` 샘플 페이지가 기준입니다.
> 마지막 수정: 2026-12-02

---

## 1. 관리 규칙

- 화면 분석(`AGENTS.md` 4.2 작업 순서 2)에서 부족한 컴포넌트·variant가 나오면 2장 표에 `상태`를 `임시`로 추가하고, 사용자가 승인하면 `초안`으로 바꿉니다. 기존 컴포넌트의 variant 등은 컴포넌트 행 아래에 `Button: danger variant`처럼 제안 행을 `임시`로 추가합니다(`docs/phase.md` 4.3).
- 새 공통 컴포넌트는 2곳 이상에서 쓰일 때만 만들고, 1곳에서만 쓰는 UI는 해당 페이지 파일 안에 작성합니다.
- 공통 컴포넌트를 추가하거나 `docs/components/{이름}.md`를 새로 만들면 같은 작업에서 2장 표의 `사용 규칙 문서` 열을 갱신합니다.
- `가이드` 열은 찾아가기용 참조입니다. 가이드 메뉴의 공식 원본은 `src/publish/guide/sampleMeta.ts`이며, 둘이 다르면 `sampleMeta.ts`를 기준으로 이 표를 고칩니다.

## 2. 컴포넌트 목록

| 컴포넌트 | 위치 (`src/components/ui/`) | 가이드 | 사용 규칙 문서 | 상태 | 비고 |
| --- | --- | --- | --- | --- | --- |
| Accordion | `Accordion/` | `/guide/accordion` | [Accordion.md](components/Accordion.md) | 초안 | — |
| AlertDialog | `AlertDialog/` | `/guide/alert-dialog` | [AlertDialog.md](components/AlertDialog.md) | 초안 | — |
| Button | `Button/` | `/guide/button` | [Button.md](components/Button.md) | 초안 | — |
| Card | `Card/` | `/guide/card` | [Card.md](components/Card.md) | 초안 | — |
| Chart | `Chart/` | `/guide/chart` | [Chart.md](components/Chart.md) | 초안 | — |
| Checkbox, CheckboxGroup | `Checkbox/` | `/guide/checkbox` | [Checkbox.md](components/Checkbox.md) | 초안 | — |
| Chip | `Chip/` | `/guide/chip` | [Chip.md](components/Chip.md) | 초안 | — |
| Collapsible | `Collapsible/` | `/guide/collapsible` | [Collapsible.md](components/Collapsible.md) | 초안 | — |
| DatePicker, DateRangePicker | `DatePicker/` | `/guide/datepicker` | [DatePicker.md](components/DatePicker.md) | 초안 | — |
| Icon | `Icon/` | `/guide/icon` | [Icon.md](components/Icon.md) | 초안 | — |
| Input | `Input/` | `/guide/input` | [Input.md](components/Input.md) | 초안 | — |
| InputStepper | `InputStepper/` | `/guide/input-stepper` | [InputStepper.md](components/InputStepper.md) | 초안 | — |
| Loading | `Loading/` | `/guide/loading` | [Loading.md](components/Loading.md) | 초안 | — |
| Modal | `Modal/` | `/guide/modal` | [Modal.md](components/Modal.md) | 초안 | — |
| PageChangePanel | `PageChangePanel/` | `/guide/pagechangepanel` | [PageChangePanel.md](components/PageChangePanel.md) | 초안 | — |
| Pagination | `Pagination/` | `/guide/pagination` | [Pagination.md](components/Pagination.md) | 초안 | — |
| Popover | `Popover/` | `/guide/popover` | [Popover.md](components/Popover.md) | 초안 | — |
| Portal | `Portal/` | `/guide/portal` | [Portal.md](components/Portal.md) | 초안 | — |
| Radio | `Radio/` | `/guide/radio` | [Radio.md](components/Radio.md) | 초안 | — |
| ScrollArea | `ScrollArea/` | `/guide/scrollarea` | [ScrollArea.md](components/ScrollArea.md) | 초안 | — |
| Select | `Select/` | `/guide/select` | [Select.md](components/Select.md) | 초안 | — |
| Skeleton | `Skeleton/` | `/guide/skeleton` | [Skeleton.md](components/Skeleton.md) | 초안 | — |
| Slider | `Slider/` | `/guide/slider` | [Slider.md](components/Slider.md) | 초안 | — |
| SortableList | `SortableList/` | `/guide/sortable-list` | [SortableList.md](components/SortableList.md) | 초안 | — |
| Swiper (SwiperCustom) | `SwiperCustom/` | `/guide/swiper` | [Swiper.md](components/Swiper.md) | 초안 | — |
| Switch | `Switch/` | `/guide/switch` | [Switch.md](components/Switch.md) | 초안 | — |
| Table | `Table/` | `/guide/table` | [Table.md](components/Table.md) | 초안 | — |
| Tabs | `Tabs/` | `/guide/tabs` | [Tabs.md](components/Tabs.md) | 초안 | — |
| Textarea | `TextArea/` | `/guide/textarea` | [Textarea.md](components/Textarea.md) | 초안 | — |
| TextList | `TextList/` | `/guide/text-list` | [TextList.md](components/TextList.md) | 초안 | — |
| Toast | `Toast/` | `/guide/toast` | [Toast.md](components/Toast.md) | 초안 | — |
| Tooltip | `Tooltip/` | `/guide/tooltip` | [Tooltip.md](components/Tooltip.md) | 초안 | — |
| TreeView | `TreeView/` | `/guide/tree-view` | [TreeView.md](components/TreeView.md) | 초안 | — |
| EmptyState | `EmptyState/` | `/guide/empty-state` | [EmptyState.md](components/EmptyState.md) | 초안 | — |

> `비고`: 검증에 실패하면 실패한 검사와 이유를 적습니다(`AGENTS.md` 6장 7번). 없으면 `—`.
>
> `상태`(낮음 → 높음): `임시`(화면 분석에서 제안, 승인 대기) / `초안`(승인됨·사용 중, 검수 전) / `확정`(사람이 검수하고 정함, 수정 시 승인 필요) / `동결`(수정 금지). 규칙·스펙 문서와 같은 상태 값이며, 수정 규칙과 바꾸는 절차는 `docs/phase.md` 4장을 따릅니다.
