---
status: 초안 # 임시 | 초안 | 확정 | 동결
---

# 공통 컴포넌트 (Components)

> 이 문서는 프로젝트의 **공통 컴포넌트 전체 목록과 상태**를 관리합니다. 공통 훅 목록은 `docs/hooks.md`를 따릅니다.
> 컴포넌트별 사용 규칙(Props, variant, 접근성, 금지 사항)은 `docs/components/{이름}.md`, 실제 예시는 `/guide/{경로}` 샘플 페이지가 기준입니다.
> 마지막 수정: 2026-12-11

---

## 1. 관리 규칙

- 화면 분석(`AGENTS.md` 4.2 작업 순서 2)에서 부족한 컴포넌트·variant가 나오면 2장 표에 `상태`를 `임시`로 추가하고, 사용자가 승인하면 `초안`으로 바꿉니다. 기존 컴포넌트의 variant 등은 컴포넌트 행 아래에 `Button: danger variant`처럼 제안 행을 `임시`로 추가합니다(`docs/phase.md` 4.3).
- 새 공통 컴포넌트는 2곳 이상에서 쓰일 때만 만들고, 1곳에서만 쓰는 UI는 해당 페이지 파일 안에 작성합니다.
- 공통 컴포넌트를 추가하거나 `docs/components/{이름}.md`를 새로 만들면 같은 작업에서 2장 표의 `사용 규칙 문서` 열을 갱신합니다.
- `가이드` 열은 찾아가기용 참조입니다. 가이드 메뉴의 공식 원본은 `src/publish/guide/sampleMeta.ts`이며, 둘이 다르면 `sampleMeta.ts`를 기준으로 이 표를 고칩니다.

## 2. 컴포넌트 목록

| 컴포넌트 | 용도 | 위치 (`src/components/ui/`) | 가이드 | 사용 규칙 문서 | 상태 | 비고 |
| --- | --- | --- | --- | --- | --- | --- |
| Accordion | 여러 항목을 묶어 펼침 | `Accordion/` | `/guide/accordion` | [Accordion.md](components/Accordion.md) | 임시 | — |
| AlertDialog | 확인·취소만 받는 창. Modal과 구분 미정 | `AlertDialog/` | `/guide/alert-dialog` | [AlertDialog.md](components/AlertDialog.md) | 임시 | — |
| Button | 일반 동작 버튼 | `Button/` | `/guide/button` | [Button.md](components/Button.md) | 초안 | — |
| Button: Figma variant·size | — | `Button/` | `/guide/button` | [Button.md](components/Button.md) | 초안 | Figma Button. `variant` `solid`·`outline`·`soft`·`ghost`, `size` `lg` 44·`md` 36·`sm` 32, `icon`(앞 아이콘). 기존 `color`·`shape`·`iconSize`·`text`·`underline` 정리는 `component_token.md` 8장 대응대로 |
| Card | 기본 묶음 상자 | `Card/` | `/guide/card` | [Card.md](components/Card.md) | 임시 | — |
| Chart | — | `Chart/` | `/guide/chart` | [Chart.md](components/Chart.md) | 임시 | — |
| Checkbox, CheckboxGroup | 체크하거나 여러 개 고름 | `Checkbox/` | `/guide/checkbox` | [Checkbox.md](components/Checkbox.md) | 임시 | — |
| Checkbox: Figma 모양 | — | `Checkbox/` | `/guide/checkbox` | [Checkbox.md](components/Checkbox.md) | 초안 | Figma Checkbox 20px. `checked`, `disabled` |
| Chip | 눌러서 켜고 끄는 선택 칩 (필터) | `Chip/` | `/guide/chip` | [Chip.md](components/Chip.md) | 임시 | — |
| Chip: Figma 선택 칩 | — | `Chip/` | `/guide/chip` | [Chip.md](components/Chip.md) | 초안 | Figma Chip 32px 선택형(`selected`, `label`). 기존 상태 꼬리표 variant(`tint`·`solid`·`stateYes`·`stateNo`·`iconData`)는 Badge로 옮김 |
| Collapsible | 한 덩어리만 접고 펼침 | `Collapsible/` | `/guide/collapsible` | [Collapsible.md](components/Collapsible.md) | 임시 | — |
| DatePicker, DateRangePicker | — | `DatePicker/` | `/guide/datepicker` | [DatePicker.md](components/DatePicker.md) | 초안 | — |
| DatePicker: Figma 필드 모양 | — | `DatePicker/` | `/guide/datepicker` | [DatePicker.md](components/DatePicker.md) | 초안 | Figma `state` → `invalid`·`disabled`·`readOnly`(`component_token.md` 7.1). 달력 팝업은 Figma에 디자인 없음 → 기존 모양 유지 |
| Icon | — | `Icon/` | `/guide/icon` | [Icon.md](components/Icon.md) | 임시 | — |
| Icon: Figma 아이콘 교체 | — | `Icon/` | `/guide/icon` | [Icon.md](components/Icon.md) | 초안 | Figma 기본 아이콘 41개(24px) + Plump 7개(16·44px)로 교체. `size` `xs` 16·`sm` 20·`md` 24·`lg` 44로 바꿈 |
| TextField | — | `TextField/` | `/guide/text-field` | [TextField.md](components/TextField.md) | 초안 | — |
| TextField: Input에서 이름 변경 | — | `Input/` → `TextField/` | `/guide/text-field` | [TextField.md](components/TextField.md) | 초안 | Figma TextField. `type` `basic`·`suffix`·`search`. Figma `type`은 Prop으로 두지 않고 `suffix`·`search` 구성으로 정함. 쓰는 곳 이름도 함께 바꿈 |
| InputStepper | −/+로 숫자·날짜 증감 | `InputStepper/` | `/guide/input-stepper` | [InputStepper.md](components/InputStepper.md) | 임시 | — |
| Loading | 스피너로 화면·영역을 가림 | `Loading/` | `/guide/loading` | [Loading.md](components/Loading.md) | 임시 | — |
| Modal | 어두운 배경 위 창에 내용·폼. AlertDialog와 구분 미정 | `Modal/` | `/guide/modal` | [Modal.md](components/Modal.md) | 임시 | — |
| PageChangePanel | 떠 있는 패널에서 레이아웃·테마 전환 | `PageChangePanel/` | `/guide/pagechangepanel` | [PageChangePanel.md](components/PageChangePanel.md) | 임시 | — |
| Pagination | — | `Pagination/` | `/guide/pagination` | [Pagination.md](components/Pagination.md) | 임시 | — |
| Popover | 눌러서 여는 작은 패널 | `Popover/` | `/guide/popover` | [Popover.md](components/Popover.md) | 임시 | — |
| Portal | — | `Portal/` | `/guide/portal` | [Portal.md](components/Portal.md) | 임시 | — |
| Radio | 펼쳐 놓고 하나 고름 | `Radio/` | `/guide/radio` | [Radio.md](components/Radio.md) | 임시 | — |
| ScrollArea | — | `ScrollArea/` | `/guide/scrollarea` | [ScrollArea.md](components/ScrollArea.md) | 임시 | — |
| Select | 드롭다운으로 고름 | `Select/` | `/guide/select` | [Select.md](components/Select.md) | 초안 | — |
| Select: Figma 필드 모양 | — | `Select/` | `/guide/select` | [Select.md](components/Select.md) | 초안 | Figma `state` → `invalid`·`disabled`·`readOnly`. 옵션 목록은 Figma에 디자인 없음 → 기존 모양 유지 |
| Skeleton | 불러오는 자리에 회색 상자 | `Skeleton/` | `/guide/skeleton` | [Skeleton.md](components/Skeleton.md) | 임시 | — |
| Slider | — | `Slider/` | `/guide/slider` | [Slider.md](components/Slider.md) | 임시 | — |
| SortableList | 끌어서 순서 바꾸는 목록 | `SortableList/` | `/guide/sortable-list` | [SortableList.md](components/SortableList.md) | 임시 | — |
| Swiper (SwiperCustom) | 좌우로 넘기는 슬라이드 | `SwiperCustom/` | `/guide/swiper` | [Swiper.md](components/Swiper.md) | 임시 | — |
| Switch | 설정 하나를 켜고 끔 | `Switch/` | `/guide/switch` | [Switch.md](components/Switch.md) | 임시 | — |
| Switch: Figma 모양 | — | `Switch/` | `/guide/switch` | [Switch.md](components/Switch.md) | 초안 | Figma Switch. `checked` |
| Table | — | `Table/` | `/guide/table` | [Table.md](components/Table.md) | 초안 | — |
| Table: Figma TableCell 모양 | — | `Table/` | `/guide/table` | [Table.md](components/Table.md) | 초안 | Figma TableCell. `type` `header`·`body`·`body-strong`, `align`. 기존 `TableHead`·`TableCell` 모양을 맞춤(새 컴포넌트 아님) |
| Tabs | 내용 영역 전환 탭 | `Tabs/` | `/guide/tabs` | [Tabs.md](components/Tabs.md) | 임시 | — |
| Textarea | — | `TextArea/` | `/guide/textarea` | [Textarea.md](components/Textarea.md) | 임시 | — |
| TextList | 기호·번호 붙는 글 목록 | `TextList/` | `/guide/text-list` | [TextList.md](components/TextList.md) | 임시 | — |
| Toast | 작업 결과를 잠깐 알림 | `Toast/` | `/guide/toast` | [Toast.md](components/Toast.md) | 임시 | — |
| Tooltip | 올리면 뜨는 짧은 설명 | `Tooltip/` | `/guide/tooltip` | [Tooltip.md](components/Tooltip.md) | 임시 | — |
| TreeView | — | `TreeView/` | `/guide/tree-view` | [TreeView.md](components/TreeView.md) | 임시 | — |
| EmptyState | — | `EmptyState/` | `/guide/empty-state` | [EmptyState.md](components/EmptyState.md) | 임시 | — |
| IconButton | 아이콘만 있는 버튼 | `IconButton/` | `/guide/icon-button` | [IconButton.md](components/IconButton.md) | 초안 | Figma Primitives. 아이콘만 있는 버튼. `variant` `ghost`·`solid`, `size` `sm`·`md`. 기존 Button `iconSize`(아이콘 전용) 대체 |
| LinkButton | 글자 링크 버튼 | `LinkButton/` | `/guide/link-button` | [LinkButton.md](components/LinkButton.md) | 초안 | Figma Primitives. 글자 링크 버튼(뒤 chevron). `tone` `neutral`·`brand`. 기존 Button `variant="text"` 대체 |
| CapsuleButton | 알약형 앞 아이콘 + 라벨 버튼 (헤더) | `CapsuleButton/` | `/guide/capsule-button` | [CapsuleButton.md](components/CapsuleButton.md) | 초안 | Figma Primitives. 알약형 버튼(앞 아이콘 + 라벨). 헤더의 다시 브리핑·업무로 전환 |
| MenuButton | 메뉴를 여는 알약형 버튼 | `MenuButton/` | `/guide/menu-button` | [MenuButton.md](components/MenuButton.md) | 초안 | Figma Primitives. 알약형 메뉴 열기 버튼(라벨 + chevron). 펼쳐지는 메뉴는 Figma에 디자인 없음 |
| CountButton | 라벨 + 숫자 버튼 | `CountButton/` | `/guide/count-button` | [CountButton.md](components/CountButton.md) | 초안 | Figma Primitives. 라벨 + 숫자 배지 버튼 (설계이력 2) |
| RemoveButton | 삭제(×) 버튼 | `RemoveButton/` | `/guide/remove-button` | [RemoveButton.md](components/RemoveButton.md) | 초안 | Figma Primitives. 20px 삭제(×) 버튼. 탭 닫기 |
| AiButton | AI 호출 버튼 | `AiButton/` | `/guide/ai-button` | [AiButton.md](components/AiButton.md) | 초안 | Figma Primitives. AI 호출 버튼. `type` `ai`·`brief`, `state` `active` → `aria-pressed` |
| IconToggle | 원형 아이콘으로 켜고 끔 (음성 AI) | `IconToggle/` | `/guide/icon-toggle` | [IconToggle.md](components/IconToggle.md) | 초안 | Figma Primitives. 원형 아이콘 토글 (음성 AI 켜기). `checked` |
| Badge | 상태·유형 표시. 누를 수 없음 | `Badge/` | `/guide/badge` | [Badge.md](components/Badge.md) | 초안 | Figma Primitives. 상태·유형 배지. `tone` 6개, `shape` `capsule`·`box` |
| CountBadge | 숫자만 표시 | `CountBadge/` | `/guide/count-badge` | [CountBadge.md](components/CountBadge.md) | 초안 | Figma Primitives. 20px 숫자 배지. `tone` `brand`·`brand-strong`·`brand-subtle` |
| StatusDot | 상태를 점으로 표시 | `StatusDot/` | `/guide/status-dot` | [StatusDot.md](components/StatusDot.md) | 초안 | Figma Primitives. 8px 상태 점. `status` `active`·`warning`·`success` |
| ConditionChip | 조건 라벨 + 값 표시 | `ConditionChip/` | `/guide/condition-chip` | [ConditionChip.md](components/ConditionChip.md) | 초안 | Figma Primitives. 조건 칩(라벨 + 값). `status` `default`·`attention` |
| Avatar | 사용자 아바타 | `Avatar/` | `/guide/avatar` | [Avatar.md](components/Avatar.md) | 초안 | Figma Primitives. 32px 사용자 아바타. `type` `initial`·`image` |
| CustomerAvatar | 고객 일러스트 아바타 | `CustomerAvatar/` | `/guide/customer-avatar` | [CustomerAvatar.md](components/CustomerAvatar.md) | 초안 | Figma Primitives. 44px 고객 아바타 일러스트. `gender`·`outfit` (man + casual 조합 없음) |
| BrandMark | 브랜드 마크 (AI·업무) | `BrandMark/` | `/guide/brand-mark` | [BrandMark.md](components/BrandMark.md) | 초안 | Figma Primitives. 브랜드 마크. `type` `ai`·`work` |
| AiMessage | AI 응답 글자 블록 | `AiMessage/` | `/guide/ai-message` | [AiMessage.md](components/AiMessage.md) | 초안 | Figma Primitives. AI 응답 텍스트 블록. `variant` `title-lg`~`caption`. 컴포넌트로 만듦 |
| GlobalNav | 상단 GNB | `../patterns/GlobalNav/` | `/guide/patterns/global-nav` | [GlobalNav.md](components/GlobalNav.md) | 초안 | Figma Patterns. 상단 GNB(로고 + 사용자 메뉴). BrandMark·UserProfile 사용 |
| NavItem | 사이드바 1차 메뉴 | `../patterns/NavItem/` | `/guide/patterns/nav-item` | [NavItem.md](components/NavItem.md) | 초안 | Figma Patterns. 사이드바 1차 메뉴. `state` `active` → `aria-current` |
| SectionLabel | 사이드바 그룹 제목 | `../patterns/SectionLabel/` | `/guide/patterns/section-label` | [SectionLabel.md](components/SectionLabel.md) | 초안 | Figma Patterns. 사이드바 그룹 제목 |
| QuickItem | 사이드바 최근 빠른 대화 | `../patterns/QuickItem/` | `/guide/patterns/quick-item` | [QuickItem.md](components/QuickItem.md) | 초안 | Figma Patterns. 사이드바 최근 빠른 대화 항목 |
| WorkItem | 사이드바 진행 중 업무 | `../patterns/WorkItem/` | `/guide/patterns/work-item` | [WorkItem.md](components/WorkItem.md) | 초안 | Figma Patterns. 사이드바 진행 중인 업무 항목. StatusDot 사용 |
| UserProfile | GNB 사용자 메뉴 버튼 | `../patterns/UserProfile/` | `/guide/patterns/user-profile` | [UserProfile.md](components/UserProfile.md) | 초안 | Figma Patterns. GNB 사용자 메뉴(아바타 + 이름 + chevron). 펼쳐지는 메뉴는 Figma에 디자인 없음 |
| WorkspaceTab | 워크스페이스 문서 탭 (닫기·추가) | `../patterns/WorkspaceTab/` | `/guide/patterns/workspace-tab` | [WorkspaceTab.md](components/WorkspaceTab.md) | 초안 | Figma Patterns. 워크스페이스 문서 탭. `type` `tab`·`add`. RemoveButton 사용. 기존 Tabs와 모양·용도가 달라 따로 둠 |
| ConversationHeader | 대화 화면 헤더 | `../patterns/ConversationHeader/` | `/guide/patterns/conversation-header` | [ConversationHeader.md](components/ConversationHeader.md) | 초안 | Figma Patterns. 대화 화면 상단 헤더(68px) |
| CanvasHeader | 캔버스 화면 헤더 | `../patterns/CanvasHeader/` | `/guide/patterns/canvas-header` | [CanvasHeader.md](components/CanvasHeader.md) | 초안 | Figma Patterns. 캔버스 화면 상단 헤더(68px). PanelControls 사용 |
| PanelControls | 패널 확대·닫기 버튼 묶음 | `../patterns/PanelControls/` | `/guide/patterns/panel-controls` | [PanelControls.md](components/PanelControls.md) | 초안 | Figma Patterns. 패널 확대·닫기 아이콘 버튼 묶음 |
| Composer | 하단 입력창 (첨부·음성·전송) | `../patterns/Composer/` | `/guide/patterns/composer` | [Composer.md](components/Composer.md) | 초안 | Figma Patterns. 하단 입력창(첨부·입력·음성·전송). `state` `active`는 입력값이 있으면 자동 |
| ChatMessage | 사용자 말풍선 | `../patterns/ChatMessage/` | `/guide/patterns/chat-message` | [ChatMessage.md](components/ChatMessage.md) | 초안 | Figma Patterns. 사용자 말풍선. `role` `user`만 있음 |
| SuggestedAction | AI가 추천한 다음 행동 버튼 | `../patterns/SuggestedAction/` | `/guide/patterns/suggested-action` | [SuggestedAction.md](components/SuggestedAction.md) | 초안 | Figma Patterns. AI 추천 다음 행동 버튼 |
| QuickPrompt | 빠른 프롬프트 버튼 | `../patterns/QuickPrompt/` | `/guide/patterns/quick-prompt` | [QuickPrompt.md](components/QuickPrompt.md) | 초안 | Figma Patterns. 새 업무 화면의 빠른 프롬프트 버튼 |
| PromptCard | 누르면 추천 프롬프트 실행 | `../patterns/PromptCard/` | `/guide/patterns/prompt-card` | [PromptCard.md](components/PromptCard.md) | 초안 | Figma Patterns. 새 업무 시작 화면의 추천 프롬프트 카드 (2열, 간격 12) |
| WorkCard | 업무 하나 요약 + 이어서 진행 | `../patterns/WorkCard/` | `/guide/patterns/work-card` | [WorkCard.md](components/WorkCard.md) | 초안 | Figma Patterns. 업무 카드(고객·업무명, 상태·날짜, 이어서 진행 버튼). 내부에서 Card 사용 |
| InteractiveCard | 결과 중 하나를 고르는 카드 | `../patterns/InteractiveCard/` | `/guide/patterns/interactive-card` | [InteractiveCard.md](components/InteractiveCard.md) | 초안 | Figma Patterns. 선택형 결과 카드(설계안 등). `state` `active` → 선택됨 |
| EvidenceCard | AI 판단 근거 + 펼치기 | `../patterns/EvidenceCard/` | `/guide/patterns/evidence-card` | [EvidenceCard.md](components/EvidenceCard.md) | 초안 | Figma Patterns. AI 판단 근거 카드(근거 문장 + 펼치기). 내부에서 Collapsible 사용 |
| PriorityCard | 브리핑 우선순위 할 일 | `../patterns/PriorityCard/` | `/guide/patterns/priority-card` | [PriorityCard.md](components/PriorityCard.md) | 초안 | Figma Patterns. 브리핑 우선순위 카드(순번 + 할 일 + 바로가기). CountBadge·LinkButton 사용 |
| SuggestionHeader | AI 제안 카드의 머리 | `../patterns/SuggestionHeader/` | `/guide/patterns/suggestion-header` | [SuggestionHeader.md](components/SuggestionHeader.md) | 초안 | Figma Patterns. AI 제안 카드 머리(브랜드 아이콘 + 질문 + AI 제안 배지) |
| InfoRow | 키-값 정보 한 줄 | `../patterns/InfoRow/` | `/guide/patterns/info-row` | [InfoRow.md](components/InfoRow.md) | 초안 | Figma Patterns. 키-값 정보 행(키 폭 고정). 제안 카드·상세 패널 |
| Row | a2ui 가로 배치 (일반 페이지는 Tailwind `flex`) | `Row/` | `/guide/a2ui/row` | [Row.md](components/Row.md) | 초안 | a2ui 전용(a2ui 기본 카탈로그 `Row` 매핑, `docs/a2ui.md`). 가로 배치 틀. 연결할 기존 컴포넌트 없음. 간격 12px 고정(P22) |
| Column | a2ui 세로 배치 (일반 페이지는 Tailwind `flex-col`) | `Column/` | `/guide/a2ui/column` | [Column.md](components/Column.md) | 초안 | a2ui 전용(`Column` 매핑). 세로 배치 틀. 연결할 기존 컴포넌트 없음. 간격 12px 고정(P22) |
| List | 아무 컴포넌트나 반복 (a2ui) | `List/` | `/guide/a2ui/list` | [List.md](components/List.md) | 초안 | a2ui 전용(`List` 매핑). 아무 컴포넌트나 담는 반복 항목 틀. 기존 TextList(마커가 붙는 글 목록)와 용도가 달라 따로 둠 |
| Divider | — | `Divider/` | `/guide/a2ui/divider` | [Divider.md](components/Divider.md) | 초안 | a2ui 전용(`Divider` 매핑). 구분선(Radix Separator). 연결할 기존 컴포넌트 없음 |
| Image | a2ui 이미지 (아이콘은 Icon) | `Image/` | `/guide/a2ui/image` | [Image.md](components/Image.md) | 초안 | a2ui 전용(`Image` 매핑). 이미지 표시. 연결할 기존 컴포넌트 없음. size 수치 임시(P21) |

> `용도`: 헷갈리는 묶음과 이 프로젝트 전용 컴포넌트(Figma Primitives·Patterns 포함)만, 비슷한 것과 갈리는 점 위주로 짧게 적습니다. 없으면 `—`.
>
> `비고`: 검증에 실패하면 실패한 검사와 이유를 적습니다(`AGENTS.md` 6장 7번). 없으면 `—`.
>
> `상태`(낮음 → 높음): `임시`(화면 분석에서 제안, 승인 대기) / `초안`(승인됨·사용 중, 검수 전) / `확정`(사람이 검수하고 정함, 수정 시 승인 필요) / `동결`(수정 금지). 규칙·스펙 문서와 같은 상태 값이며, 수정 규칙과 바꾸는 절차는 `docs/phase.md` 4장을 따릅니다.
