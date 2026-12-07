# 컴포넌트 이름 목록

> 2026-12-07 · 컴포넌트 이름 정리 (작업용)
> 기준: `docs/components.md` 목록 + a2ui 요청서의 새 컴포넌트. 속성 이름은 `component-token-draft.md`를 따릅니다.

## 이름 규칙 (제안)

1. 지금 이름은 그대로 둡니다.
2. 새로 만들 때는 이 순서로 정합니다.
   1. a2ui 카탈로그에 있으면 a2ui 이름 (철자는 우리 규칙: `CheckBox` → `Checkbox`)
   2. 없고 Radix에 있으면 Radix 이름
   3. 둘 다 없으면 역할을 나타내는 이름
3. M3 이름은 아래 "M3" 열에만 적습니다 (디자인팀 참고용).

## 1. 기본 UI

| 컴포넌트 | 역할 | M3 | a2ui | 상태 |
| --- | --- | --- | --- | --- |
| Accordion | 접고 펴는 목록 | — | — | 임시 |
| AlertDialog | 확인 대화상자 | Dialogs (basic) | — | 임시 |
| Button | 동작 버튼 | Buttons | Button | 초안 |
| Card | 묶음 상자 | Cards | Card | 임시 |
| Chart | 차트 | — | — | 임시 |
| Checkbox, CheckboxGroup | 체크 | Checkbox | CheckBox, ChoicePicker(`multipleSelection`) | 초안 |
| Chip | 선택 칩·꼬리표 | Chips (filter) | ChoicePicker(`chips`) | 초안 |
| Collapsible | 한 영역 접기 | — | — | 임시 |
| DatePicker, DateRangePicker | 날짜 선택 | Date pickers | DateTimeInput | 초안 |
| EmptyState | 데이터 없음 | — | — | 임시 |
| Icon | 아이콘 | (Material Symbols) | Icon | 초안 |
| InputStepper | 숫자 증감 | — | — | 임시 |
| Loading | 로딩 표시 | Loading indicator | — | 임시 |
| Modal | 대화상자 | Dialogs, Bottom sheets | Modal | 임시 |
| PageChangePanel | 레이아웃 전환 | — | — | 임시 |
| Pagination | 페이지 이동 | — | — | 임시 |
| Popover | 말풍선 패널 | Tooltips (rich) | — | 임시 |
| Portal | 오버레이 위치 (화면 없음) | — | — | 임시 |
| Radio | 하나 선택 | Radio button | ChoicePicker(`mutuallyExclusive`) | 임시 |
| ScrollArea | 스크롤 영역 | — | — | 임시 |
| Select | 목록 선택 | Menus + Text fields | — | 초안 |
| Skeleton | 로딩 자리 | — | — | 임시 |
| Slider | 범위 선택 | Sliders | Slider | 임시 |
| SortableList | 순서 바꾸기 | — | — | 임시 |
| Swiper (SwiperCustom) | 슬라이드 | Carousel | — | 임시 |
| Switch | 켜기·끄기 | Switch | — | 초안 |
| Table | 표 | — | — | 초안 |
| Tabs | 탭 | Tabs | Tabs | 임시 |
| TextField | 한 줄 입력 | Text fields | TextField | 초안 |
| Textarea | 여러 줄 입력 | Text fields (multi-line) | TextField(`longText`) | 임시 |
| TextList | 글머리표 목록 | — | — | 임시 |
| Toast | 알림 | Snackbar | — | 임시 |
| Tooltip | 도움말 말풍선 | Tooltips (plain) | — | 임시 |
| TreeView | 트리 | — | — | 임시 |

## 2. Figma Primitives

| 컴포넌트 | 역할 | M3 | a2ui | 상태 |
| --- | --- | --- | --- | --- |
| IconButton | 아이콘만 있는 버튼 | Icon buttons | — | 초안 |
| LinkButton | 글자 링크 버튼 | — | Button(`borderless`) 후보 | 초안 |
| CapsuleButton | 알약형 버튼 (앞 아이콘 + 라벨) | Buttons (round) | — | 초안 |
| MenuButton | 메뉴 열기 버튼 | Split buttons에 가까움 | — | 초안 |
| CountButton | 라벨 + 숫자 배지 버튼 | — | — | 초안 |
| RemoveButton | 삭제(×) 버튼 | Icon buttons | — | 초안 |
| AiButton | AI 호출 버튼 | — | — | 초안 |
| IconToggle | 원형 아이콘 토글 | Icon buttons (toggle) | — | 초안 |
| Badge | 상태·유형 배지 | — | — | 초안 |
| CountBadge | 숫자 배지 | Badges (large) | — | 초안 |
| StatusDot | 상태 점 | Badges (small) | — | 초안 |
| ConditionChip | 조건 칩 (라벨 + 값) | Chips (input)에 가까움 | — | 초안 |
| Avatar | 사용자 아바타 | — | Image(`avatar`) | 초안 |
| CustomerAvatar | 고객 아바타 일러스트 | — | — | 초안 |
| BrandMark | 브랜드 마크 | — | — | 초안 |
| AiMessage | AI 응답 텍스트 블록 | (타입 스케일) | Text | 초안 |

## 3. Figma Patterns

| 컴포넌트 | 역할 | M3 | 상태 |
| --- | --- | --- | --- |
| GlobalNav | 상단 GNB | App bars | 초안 |
| NavItem | 사이드바 1차 메뉴 | Navigation rail 항목 | 초안 |
| SectionLabel | 사이드바 그룹 제목 | — | 초안 |
| QuickItem | 사이드바 빠른 대화 항목 | Lists 항목 | 초안 |
| WorkItem | 사이드바 진행 중 업무 항목 | Lists 항목 | 초안 |
| UserProfile | GNB 사용자 메뉴 | — | 초안 |
| WorkspaceTab | 워크스페이스 문서 탭 | Tabs | 초안 |
| ConversationHeader | 대화 화면 헤더 | App bars | 초안 |
| CanvasHeader | 캔버스 화면 헤더 | App bars | 초안 |
| PanelControls | 패널 확대·닫기 버튼 묶음 | Button groups | 초안 |
| Composer | 하단 입력창 | Search (contained)에 가까움 | 초안 |
| ChatMessage | 사용자 말풍선 | — | 초안 |
| SuggestedAction | AI 추천 다음 행동 버튼 | Chips (suggestion) | 초안 |
| QuickPrompt | 빠른 프롬프트 버튼 | Chips (suggestion) | 초안 |
| PromptCard | 추천 프롬프트 카드 | Cards | 초안 |
| WorkCard | 업무 카드 | Cards | 초안 |
| InteractiveCard | 선택형 결과 카드 | Cards | 초안 |
| EvidenceCard | AI 판단 근거 카드 | Cards | 초안 |
| PriorityCard | 브리핑 우선순위 카드 | Cards | 초안 |
| SuggestionHeader | AI 제안 카드 머리 | — | 초안 |
| InfoRow | 키-값 정보 행 | Lists 항목 | 초안 |

## 4. a2ui 전용

| 컴포넌트 | 역할 | M3 | a2ui | 상태 |
| --- | --- | --- | --- | --- |
| Row | 가로 배치 | — | Row | 임시 |
| Column | 세로 배치 | — | Column | 임시 |
| List | 반복 항목 | Lists | List | 임시 |
| Divider | 구분선 | Divider | Divider | 임시 |
| Image | 이미지 | — | Image | 임시 |

## 5. a2ui 요청서의 새 컴포넌트 (아직 없음)

| 이름 (제안) | 역할 | M3 | a2ui | 비고 |
| --- | --- | --- | --- | --- |
| Text | 글자 표시 | (타입 스케일) | Text | `docs/a2ui.md`는 AiMessage로 연결. 새로 만들지 정해야 함 |
| Video | 영상 플레이어 | — | Video | 데모에서는 제외 |
| AudioPlayer | 오디오 플레이어 | — | AudioPlayer | 데모에서는 제외 |
| ChoicePicker | 칩형 선택 | Chips (filter) | ChoicePicker | `docs/a2ui.md`는 Chip(선택 칩)으로 연결. 새로 만들지 정해야 함 |

## 확인할 것

- **Figma `type`을 쓰는 컴포넌트:** `type`은 HTML input 전용으로 바꿨으므로 Figma에서 고쳐 달라고 요청합니다. (대응은 `component-token-draft.md` 8.1)
  - `variant`로: TableCell, BrandMark, AiButton
  - 속성 없앰: TextField, Avatar
  - 컴포넌트 분리: WorkspaceTab `add` → IconButton
- **`state` `active`를 쓰는 컴포넌트:** 수정안에서 `selected`로 바꿨으므로 같이 바뀝니다.
  - AiButton, NavItem, InteractiveCard
  - Composer는 `active`가 "입력값이 있음"이라 `selected`가 아니라 `filled`에 가까움
- **Badge `shape`:** `capsule`·`box` → `round`·`square`
- **이름이 겹칠 수 있는 것:** List(a2ui 전용)와 TextList, Chip과 ChoicePicker, AiMessage와 Text
