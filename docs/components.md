# 공통 컴포넌트 (Components)

> 이 문서는 프로젝트의 **공통 컴포넌트·공통 훅 전체 목록과 상태**를 관리합니다.
> 컴포넌트별 사용 규칙(Props, variant, 접근성, 금지 사항)은 `docs/components/{이름}.md`, 화면 분석은 `docs/design.md` 2장, 실제 예시는 `/guide/{경로}` 샘플 페이지가 기준입니다.
> 마지막 수정: 2026-12-02

---

## 1. 관리 규칙

- 화면 분석(`AGENTS.md` 4.2 2단계)에서 부족한 컴포넌트·variant가 나오면 2장 표에 `상태`를 `제안`으로 추가하고, 승인 후 `승인`으로 바꿔 `docs/tasks.md`에 등록합니다.
- 새 공통 컴포넌트는 2곳 이상에서 쓰일 때만 만들고, 1곳에서만 쓰는 UI는 해당 페이지 파일 안에 작성합니다.
- 공통 컴포넌트를 추가하거나 `docs/components/{이름}.md`를 새로 만들면 같은 작업에서 2장 표의 `사용 규칙 문서` 열을 갱신합니다.
- `가이드` 열은 찾아가기용 참조입니다. 가이드 메뉴의 공식 원본은 `src/publish/guide/sampleMeta.ts`이며, 둘이 다르면 `sampleMeta.ts`를 기준으로 이 표를 고칩니다.

## 2. 컴포넌트 목록

| 컴포넌트 | 위치 (`src/components/ui/`) | 가이드 | 사용 규칙 문서 | 상태 |
| --- | --- | --- | --- | --- |
| Accordion | `Accordion/` | `/guide/accordion` | [Accordion.md](components/Accordion.md) | 기본 |
| AlertDialog | `AlertDialog/` | `/guide/alert-dialog` | [AlertDialog.md](components/AlertDialog.md) | 기본 |
| Button | `Button/` | `/guide/button` | [Button.md](components/Button.md) | 기본 |
| Card | `Card/` | `/guide/card` | [Card.md](components/Card.md) | 기본 |
| Chart | `Chart/` | `/guide/chart` | [Chart.md](components/Chart.md) | 기본 |
| Checkbox, CheckboxGroup | `Checkbox/` | `/guide/checkbox` | [Checkbox.md](components/Checkbox.md) | 기본 |
| Chip | `Chip/` | `/guide/chip` | [Chip.md](components/Chip.md) | 기본 |
| Collapsible | `Collapsible/` | `/guide/collapsible` | [Collapsible.md](components/Collapsible.md) | 기본 |
| DatePicker, DateRangePicker | `DatePicker/` | `/guide/datepicker` | [DatePicker.md](components/DatePicker.md) | 기본 |
| Icon | `Icon/` | `/guide/icon` | [Icon.md](components/Icon.md) | 기본 |
| Input | `Input/` | `/guide/input` | [Input.md](components/Input.md) | 기본 |
| InputStepper | `InputStepper/` | `/guide/input-stepper` | [InputStepper.md](components/InputStepper.md) | 기본 |
| Loading | `Loading/` | `/guide/loading` | 없음 | 기본 |
| Modal | `Modal/` | `/guide/modal` | 없음 | 기본 |
| PageChangePanel | `PageChangePanel/` | `/guide/pagechangepanel` | 없음 | 기본 |
| Pagination | `Pagination/` | `/guide/pagination` | [Pagination.md](components/Pagination.md) | 기본 |
| Popover | `Popover/` | `/guide/popover` | 없음 | 기본 |
| Portal | `Portal/` | `/guide/portal` | 없음 | 기본 |
| Radio | `Radio/` | `/guide/radio` | 없음 | 기본 |
| ScrollArea | `ScrollArea/` | `/guide/scrollarea` | 없음 | 기본 |
| Select | `Select/` | `/guide/select` | [Select.md](components/Select.md) | 기본 |
| Skeleton | `Skeleton/` | `/guide/skeleton` | 없음 | 기본 |
| Slider | `Slider/` | `/guide/slider` | 없음 | 기본 |
| SortableList | `SortableList/` | `/guide/sortable-list` | 없음 | 기본 |
| Swiper (SwiperCustom) | `SwiperCustom/` | `/guide/swiper` | 없음 | 기본 |
| Switch | `Switch/` | `/guide/switch` | 없음 | 기본 |
| Table | `Table/` | `/guide/table` | [Table.md](components/Table.md) | 기본 |
| Tabs | `Tabs/` | `/guide/tabs` | 없음 | 기본 |
| Textarea | `TextArea/` | `/guide/textarea` | 없음 | 기본 |
| TextList | `TextList/` | `/guide/text-list` | 없음 | 기본 |
| Toast | `Toast/` | `/guide/toast` | 없음 | 기본 |
| Tooltip | `Tooltip/` | `/guide/tooltip` | 없음 | 기본 |
| TreeView | `TreeView/` | `/guide/tree-view` | 없음 | 기본 |
| EmptyState | `EmptyState/` | `/guide/empty-state` | [EmptyState.md](components/EmptyState.md) | 승인 |

> `상태`: `기본`(기본 제공) / `제안`(화면 분석 후 승인 대기) / `승인`(구현 대상)

## 3. 공통 훅

`src/hooks/`, 가이드 `hooks` 섹션: `useHtmlRootClass`, `useHtmlTag`, `useLayoutClass`, `useMediaDevice`, `useNearestScrollableMetrics`, `useRemainingHeight`, `useScrollSpy`
