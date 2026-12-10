# 컴포넌트 이름 목록

> 2026-12-07 · 컴포넌트 이름 정리 (작업용)
> 기준: `docs/components.md` 목록 + a2ui 요청서의 새 컴포넌트. 속성 이름은 `component-token-draft.md`를 따릅니다.

## 이름 규칙 (제안)

1. 지금 이름은 그대로 둡니다.
2. 새로 만들 때는 이 순서로 정합니다.
   1. a2ui 카탈로그에 있으면 a2ui 이름 (철자는 우리 규칙: `CheckBox` → `Checkbox`)
   2. 없고 Radix에 있으면 Radix 이름
   3. 둘 다 없으면 역할을 나타내는 이름

## 1. 기본 UI

| 컴포넌트 | 역할 | a2ui | 상태 |
| --- | --- | --- | --- |
| Accordion | 접고 펴는 목록 | — | 임시 |
| AlertDialog | 확인 대화상자 | — | 임시 |
| Button | 동작 버튼 | Button | 초안 |
| Card | 묶음 상자 | Card | 임시 |
| Chart | 차트 | — | 임시 |
| Checkbox, CheckboxGroup | 체크 | CheckBox, ChoicePicker(`multipleSelection`) | 초안 |
| Chip | 선택 칩·꼬리표 | ChoicePicker(`chips`) | 초안 |
| Collapsible | 한 영역 접기 | — | 임시 |
| DatePicker, DateRangePicker | 날짜 선택 | DateTimeInput | 초안 |
| EmptyState | 데이터 없음 | — | 임시 |
| Icon | 아이콘 | Icon | 초안 |
| InputStepper | 숫자 증감 | — | 임시 |
| Loading | 로딩 표시 | — | 임시 |
| Modal | 대화상자 | Modal | 임시 |
| PageChangePanel | 레이아웃 전환 | — | 임시 |
| Pagination | 페이지 이동 | — | 임시 |
| Popover | 말풍선 패널 | — | 임시 |
| Portal | 오버레이 위치 (화면 없음) | — | 임시 |
| Radio | 하나 선택 | ChoicePicker(`mutuallyExclusive`) | 임시 |
| ScrollArea | 스크롤 영역 | — | 임시 |
| Select | 목록 선택 | — | 초안 |
| Skeleton | 로딩 자리 | — | 임시 |
| Slider | 범위 선택 | Slider | 임시 |
| SortableList | 순서 바꾸기 | — | 임시 |
| Swiper (SwiperCustom) | 슬라이드 | — | 임시 |
| Switch | 켜기·끄기 | — | 초안 |
| Table | 표 | — | 초안 |
| Tabs | 탭 | Tabs | 임시 |
| TextField | 한 줄 입력 | TextField | 초안 |
| Textarea | 여러 줄 입력 | TextField(`longText`) | 임시 |
| TextList | 글머리표 목록 | — | 임시 |
| Toast | 알림 | — | 임시 |
| Tooltip | 도움말 말풍선 | — | 임시 |
| TreeView | 트리 | — | 임시 |

## 2. Figma Primitives

| 컴포넌트 | 역할 | a2ui | 상태 | 정리 방향 |
| --- | --- | --- | --- | --- |
| IconButton | 아이콘만 있는 버튼 | — | 초안 | Button으로 표현 (아이콘만 + `shape="round"`) |
| LinkButton | 글자 링크 버튼 | Button(`borderless`) 후보 | 초안 | Button으로 표현 (`variant="link"` + `tone`) |
| CapsuleButton | 알약형 버튼 (앞 아이콘 + 라벨) | — | 초안 | Button으로 표현 (`outline` `md` + `shape="round"` + `icon`) |
| MenuButton | 메뉴 열기 버튼 | — | 초안 | Button으로 표현 (`outline` `md` + `shape="round"` + 뒤 아이콘) |
| CountButton | 라벨 + 숫자 배지 버튼 | — | 초안 | Button으로 표현 (`outline` `sm` + 숫자는 children) |
| RemoveButton | 삭제(×) 버튼 | — | 초안 | Button으로 표현 (`ghost` `xs` + 아이콘만) |
| AiButton | AI 호출 버튼 | — | 초안 | 따로 둠 (모양이 Button과 많이 다름) |
| IconToggle | 원형 아이콘 토글 | — | 초안 | 따로 둠 (역할이 토글) |
| Badge | 상태·유형 배지 | — | 초안 | 유지 |
| CountBadge | 숫자 배지 | — | 초안 | 유지 |
| StatusDot | 상태 점 | — | 초안 | 유지 |
| ConditionChip | 조건 칩 (라벨 + 값) | — | 초안 | 유지 |
| Avatar | 사용자 아바타 | Image(`avatar`) | 초안 | 유지 |
| CustomerAvatar | 고객 아바타 일러스트 | — | 초안 | 유지 |
| BrandMark | 브랜드 마크 | — | 초안 | 유지 |
| AiMessage | AI 응답 텍스트 블록 | Text | 초안 | 유지 |

- **버튼 정리 (제안, 2026-12-08):** 모양·아이콘 위치만 다른 버튼은 Button 하나로 표현합니다. 기준은 `component-token-draft.md` 2장(모양이 다르면 `variant`, 넣은 내용으로 정해지면 속성 없음, 역할이 다르면 별도 컴포넌트)입니다.
- Button으로 표현하려면 추가할 것: `shape`(`round`·`square`), 뒤 아이콘, `size` `xs`(20), `variant` `link`, link 전용 `tone`(`neutral`·`brand`)
- Figma에는 따로 남아 있으므로 Code Connect로 여러 Figma 컴포넌트를 Button 하나에 대응시킵니다.

## 3. Figma Patterns

| 컴포넌트 | 역할 | 상태 |
| --- | --- | --- |
| GlobalNav | 상단 GNB | 초안 |
| NavItem | 사이드바 1차 메뉴 | 초안 |
| SectionLabel | 사이드바 그룹 제목 | 초안 |
| QuickItem | 사이드바 빠른 대화 항목 | 초안 |
| WorkItem | 사이드바 진행 중 업무 항목 | 초안 |
| UserProfile | GNB 사용자 메뉴 | 초안 |
| WorkspaceTab | 워크스페이스 문서 탭 | 초안 |
| ConversationHeader | 대화 화면 헤더 | 초안 |
| CanvasHeader | 캔버스 화면 헤더 | 초안 |
| PanelControls | 패널 확대·닫기 버튼 묶음 | 초안 |
| Composer | 하단 입력창 | 초안 |
| ChatMessage | 사용자 말풍선 | 초안 |
| SuggestedAction | AI 추천 다음 행동 버튼 | 초안 |
| QuickPrompt | 빠른 프롬프트 버튼 | 초안 |
| PromptCard | 추천 프롬프트 카드 | 초안 |
| WorkCard | 업무 카드 | 초안 |
| InteractiveCard | 선택형 결과 카드 | 초안 |
| EvidenceCard | AI 판단 근거 카드 | 초안 |
| PriorityCard | 브리핑 우선순위 카드 | 초안 |
| SuggestionHeader | AI 제안 카드 머리 | 초안 |
| InfoRow | 키-값 정보 행 | 초안 |

## 4. a2ui 전용

| 컴포넌트 | 역할 | a2ui | 상태 |
| --- | --- | --- | --- |
| Row | 가로 배치 | Row | 임시 |
| Column | 세로 배치 | Column | 임시 |
| List | 반복 항목 | List | 임시 |
| Divider | 구분선 | Divider | 임시 |
| Image | 이미지 | Image | 임시 |

## 5. a2ui 요청서의 새 컴포넌트 (아직 없음)

| 이름 (제안) | 역할 | a2ui | 비고 |
| --- | --- | --- | --- |
| Text | 글자 표시 | Text | `docs/a2ui.md`는 AiMessage로 연결. 새로 만들지 정해야 함 |
| Video | 영상 플레이어 | Video | 데모에서는 제외 |
| AudioPlayer | 오디오 플레이어 | AudioPlayer | 데모에서는 제외 |
| ChoicePicker | 칩형 선택 | ChoicePicker | `docs/a2ui.md`는 Chip(선택 칩)으로 연결. 새로 만들지 정해야 함 |

## 확인할 것

- **Figma `type`을 쓰는 컴포넌트:** `type`은 HTML input 전용으로 바꿨으므로 Figma에서 고쳐 달라고 요청합니다. (대응은 `component-token-draft.md` 8.1)
  - `variant`로: TableCell, BrandMark, AiButton
  - 속성 없앰: TextField, Avatar
  - 컴포넌트 분리: WorkspaceTab `add` → IconButton
- **`state` `active`를 쓰는 컴포넌트:** 수정안에서 `selected`로 바꿨으므로 같이 바뀝니다.
  - AiButton, NavItem, InteractiveCard
  - Composer는 `active`가 "입력값이 있음"이라 `selected`가 아니라 `filled`에 가까움
- **Badge `shape`:** `capsule`·`box` → `round`·`square`
- **버튼 정리 전에 정할 것:**
  - 아이콘 크기: 지금 CapsuleButton 16, Button `md` 20, IconButton `md` 24로 서로 다름
  - LinkButton: 토큰 초안 4장·8.1의 "글자 링크는 별도 컴포넌트(LinkButton)"를 `variant="link"`로 바꿔야 함
  - WorkspaceTab `add` → IconButton 분리(8.1)는 Button으로 바뀜
  - 같이 고칠 곳: 패턴 7개(CanvasHeader·Composer·ConversationHeader·EvidenceCard·PanelControls·PriorityCard·WorkspaceTab), 가이드 샘플, `docs/components.md`, `docs/components/*.md`, `docs/a2ui.md`
- **이름이 겹칠 수 있는 것:** List(a2ui 전용)와 TextList, Chip과 ChoicePicker, AiMessage와 Text
