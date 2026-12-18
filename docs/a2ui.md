---
status: 임시 # 임시 | 초안 | 확정 | 동결
---

# a2ui 카탈로그 매핑 (a2ui)

> 이 문서는 a2ui 데모(브랜치 `component/v2-a2ui`)에서 **a2ui 컴포넌트를 어떤 공통 컴포넌트로 그리는지** 정한 대조표입니다.
> 설치 패키지는 `docs/stack.md` 1장, 폴더 위치는 `docs/stack.md` 3장, 공통 컴포넌트 목록과 상태는 `docs/components.md`를 따릅니다.
> 마지막 수정: 2026-12-15

---

## 1. 범위

- 퍼블리싱 전용 데모입니다. 실제 에이전트 연결 없이 목업 JSON으로 화면을 그립니다.
- 프로토콜: **A2UI v1.0** (설치된 `@a2ui/web_core` 0.17 기본 카탈로그 v1과 같음)
- a2ui 컴포넌트는 직접 그리지 않고 커스텀 카탈로그(`src/a2ui/catalog/`)에서 **공통 컴포넌트에 연결**합니다. 연결할 공통 컴포넌트가 없으면 공통 컴포넌트로 새로 만들고 `docs/components.md`에 "a2ui 전용"으로 등록합니다.
- 공통 컴포넌트의 상태가 `임시`여도 지금 모양 그대로 연결합니다. 컴포넌트가 바뀌면 데모도 따라갑니다.

## 2. 기본 카탈로그 대조표

| a2ui 컴포넌트 | 공통 컴포넌트 | 연결 방식 | 공통 컴포넌트 상태 |
| --- | --- | --- | --- |
| Button | Button | 3장 Props 대응 | 초안 |
| Card | Card | 그대로 | 임시 |
| CheckBox | Checkbox | 그대로 | 초안 |
| ChoicePicker | Radio / CheckboxGroup / Chip | `variant: mutuallyExclusive` → Radio, `multipleSelection` → CheckboxGroup, `displayStyle: chips` → Chip(Figma 선택 칩) | 임시 / 임시 / 초안 |
| DateTimeInput | DatePicker | 날짜만 지원. 시간 입력(`enableTime`)은 그리지 않음 (`docs/pending.md` P20) | 초안 |
| Icon | Icon | a2ui 아이콘 이름 ↔ Figma 아이콘 대응표가 필요 (5번 구현 때 작성) | 초안 |
| Modal | Modal | 그대로 | 임시 |
| Slider | Slider | 그대로 | 임시 |
| Tabs | Tabs | 그대로 | 임시 |
| Text | AiMessage | `variant: body` → `body`, `caption` → `caption`. 마크다운 제목은 AiMessage 제목 variant로 | 초안 |
| TextField | TextField / Textarea | 3장 Props 대응 | 초안 / 임시 |
| Row | Row (a2ui 전용, 새로) | 가로 배치. `justify`·`align` 전달 | 초안 |
| Column | Column (a2ui 전용, 새로) | 세로 배치. `justify`·`align` 전달 | 초안 |
| List | List (a2ui 전용, 새로) | 반복 항목. `direction`·`align` 전달. 기존 TextList(마커가 붙는 글 목록)와 용도가 달라 따로 둠 | 초안 |
| Divider | Divider (a2ui 전용, 새로) | `axis` `horizontal`·`vertical` | 초안 |
| Image | Image (a2ui 전용, 새로) | `fit`(object-fit)·`variant`(크기) 전달 | 초안 |
| AudioPlayer | — | **데모에서 제외** (디자인 원본에 없음) | — |
| Video | — | **데모에서 제외** (디자인 원본에 없음) | — |

## 3. Props 대응

| a2ui | a2ui 값 | 공통 컴포넌트 |
| --- | --- | --- |
| Button `variant` | `primary` | Button `variant="solid"` |
| | `default` | Button `variant="outline"` |
| | `borderless` | Button `variant="ghost"` (또는 LinkButton) |
| TextField `variant` | `shortText` | TextField |
| | `number` | TextField `type="number"` |
| | `obscured` | TextField `type="password"` |
| | `longText` | Textarea |
| Row·Column `justify` | `start`·`center`·`end`·`stretch` | 같은 이름 |
| | `spaceBetween`·`spaceAround`·`spaceEvenly` | `between`·`around`·`evenly` |
| Row·Column·List `align` | `start`·`center`·`end`·`stretch` | 같은 이름 |
| List `direction` | `vertical`·`horizontal` | 같은 이름 |
| Divider `axis` | `horizontal`·`vertical` | Divider `orientation` (같은 값) |
| Image `variant` | `icon`·`avatar`·`header` | Image `size` 같은 이름 |
| | `smallFeature`·`mediumFeature`·`largeFeature` | Image `size` `sm`·`md`·`lg` |
| Image `fit` | `contain`·`cover`·`fill`·`none` | 같은 이름 |
| | `scaleDown` | `scale-down` |

- 값 변환은 카탈로그 어댑터(`src/a2ui/catalog/`)에서만 합니다. 공통 컴포넌트는 우리 이름만 받습니다 (2026-12-11 결정).
- Row·Column·List 간격은 a2ui 스키마에 없어 12px로 고정합니다 (`docs/pending.md` P22).

## 4. 커스텀 카탈로그

- 기본 카탈로그 밖의 공통 컴포넌트는 아래 **24개**를 커스텀 컴포넌트로 등록합니다. (12-11 카드 패턴 4개 추가, 12-15 `docs/components.md` 대조 후 1차 8개·2차 10개 추가 — 6장)
- 커스텀 컴포넌트의 값 이름은 우리 이름(`docs/component_token.md`)을 그대로 씁니다. 변환이 없습니다.
- 카드 아이콘과 차트 색은 에이전트가 정하지 않고 공통 컴포넌트 기본값을 씁니다.

| 커스텀 컴포넌트 | 공통 컴포넌트 | 쓰임 | 공통 컴포넌트 상태 |
| --- | --- | --- | --- |
| PriorityCard | PriorityCard (Figma Patterns) | 브리핑 우선순위 카드(순번 + 할 일 + 바로가기) | 초안 |
| SuggestedAction | SuggestedAction (Figma Patterns) | AI 추천 다음 행동 버튼 | 초안 |
| PromptCard | PromptCard (Figma Patterns) | 누르면 추천 프롬프트 실행 | 초안 |
| WorkCard | WorkCard (Figma Patterns) | 업무 하나 요약 + 이어서 진행 | 초안 |
| InteractiveCard | InteractiveCard (Figma Patterns) | 결과 중 하나를 고르는 카드 | 초안 |
| EvidenceCard | EvidenceCard (Figma Patterns) | AI 판단 근거 + 펼치기 | 초안 |
| Badge | Badge | 상태·유형 표시 | 초안 |
| ConditionChip | ConditionChip | 조건 라벨 + 값 | 초안 |
| InfoRow | InfoRow (Figma Patterns) | 키-값 정보 한 줄 | 초안 |
| SuggestionHeader | SuggestionHeader (Figma Patterns) | AI 제안 카드의 머리 | 초안 |
| EmptyState | EmptyState | 조회 0건 ("데이터 없음") | 임시 |
| Switch | Switch | 설정 하나 켜고 끔 | 임시 |
| Select | Select (`SelectSimple`) | 드롭다운으로 하나 고름 | 초안 |
| Table | Table | 비교표 (머리글 위쪽 한 줄) | 초안 |
| TextList | TextList | 기호·번호 붙는 글 목록 | 임시 |
| Accordion | Accordion | 여러 항목을 묶어 펼침 | 임시 |
| CustomerAvatar | CustomerAvatar | 고객 일러스트 아바타 | 초안 |
| Avatar | Avatar | 사용자 아바타 (이니셜·사진) | 초안 |
| StatusDot | StatusDot | 상태를 점으로 표시 | 초안 |
| CountBadge | CountBadge | 숫자만 표시 | 초안 |
| LinkButton | LinkButton | 글자 링크 버튼 | 초안 |
| QuickPrompt | QuickPrompt (Figma Patterns) | 빠른 프롬프트 버튼 | 초안 |
| Chart | ChartLine·ChartArea·ChartBar·ChartPie·ChartRadar | 차트 (`chartType`으로 고름) | 임시 |
| InputStepper | InputStepper | −/+로 숫자·날짜 증감 | 임시 |

**Props 대응 (Zod 스키마, `src/a2ui/catalog/customApis.ts`)**

| 커스텀 컴포넌트 | a2ui 속성 | 타입 | 공통 컴포넌트 Props |
| --- | --- | --- | --- |
| PriorityCard | `order` | DynamicNumber | `order` |
| | `text` | DynamicString | `text` |
| | `linkLabel` (선택) | DynamicString | `linkLabel` |
| | `action` (선택) | Action | `onLinkClick` (action 보냄) |
| SuggestedAction | `label` | DynamicString | children |
| | `action` | Action | `onClick` (action 보냄) |
| PromptCard | `tag` | DynamicString | `tag` |
| | `prompt` | DynamicString | `prompt` |
| | `reason` (선택) | DynamicString | `reason` |
| | `action` | Action | `onClick` (action 보냄) |
| WorkCard | `title` | DynamicString | `title` |
| | `caption` (선택) | DynamicString | `caption` |
| | `actionLabel` (선택) | DynamicString | `actionLabel` (기본 "이어서 진행"). `actionAriaLabel`은 `title` + `actionLabel`로 만듦 |
| | `action` (선택) | Action | `onAction` (action 보냄) |
| InteractiveCard | `label` | DynamicString | `label` |
| | `text` | DynamicString | `text` |
| | `value` | string | 이 카드의 값 |
| | `selection` | DynamicString (데이터 경로에 묶음) | `selected` = `selection === value`. 누르면 `selection`에 `value`를 씀 → 같은 경로에 묶은 카드끼리 하나만 선택 |
| | `actionLabel` (선택) | DynamicString | `actionLabel` |
| | `action` (선택) | Action | `onClick` (선택 후 action 보냄) |
| EvidenceCard | `text` | DynamicString | `text` |
| | `detail` (선택) | DynamicString | children (없으면 펼치기 버튼 없음) |
| Badge | `label` | DynamicString | children |
| | `tone` (선택) | `ai`·`neutral`·`brand`·`danger`·`warning`·`success` | `tone` (기본 `neutral`) |
| | `shape` (선택) | `round`·`square` | `shape` (기본 `round`) |
| ConditionChip | `label` · `value` | DynamicString | `label` · `value` |
| | `status` (선택) | `default`·`attention` | `status` |
| InfoRow | `label` · `value` | DynamicString | `label` · `value` |
| SuggestionHeader | `title` | DynamicString | `title` |
| | `badgeLabel` (선택) | DynamicString | `badgeLabel` (기본 "AI 제안") |
| EmptyState | `title` | DynamicString | `title` |
| | `description` (선택) | DynamicString | `description` |
| | `icon` (선택) | a2ui 아이콘 이름 (string) | `icon` (5장 Icon 대응표로 바꿈. 대응이 없거나 생략하면 `search`) |
| | `child` (선택) | ComponentId | children (버튼 영역) |
| Switch | `label` | DynamicString | 어댑터가 `<label>`로 연결 (Switch에 label Prop 없음) |
| | `value` | DynamicBoolean (데이터 경로에 묶음) | `checked` · `onCheckedChange` |
| Select | `label` | DynamicString | `label` (상자 안 왼쪽 레이블) |
| | `options` | `{ label: DynamicString, value: string }[]` | `options` |
| | `value` | DynamicString (데이터 경로에 묶음) | `value` · `onValueChange` |
| | `placeholder` (선택) | DynamicString | `placeholder` |
| Table | `caption` | DynamicString | `TableCaption` (화면에 숨김, 표 이름) |
| | `columns` | `{ label: DynamicString, align?: left·center·right }[]` | `TableHead` (`orientation="vertical"`) |
| | `rows` | DynamicString 2차원 배열 (셀 글자를 바로 적거나 `@path`) | `TableRow` · `TableCell` (열 `align`을 따름) |

| TextList | `items` | DynamicStringList | `items` |
| | `markerType` (선택) | `dot`·`star`·`square`·`decimal`·`circled` | `markerType` (기본 `dot`) |
| | `size` (선택) | `sm`·`md`·`lg` | `size` (기본 `md`) |
| Accordion | `items` | `{ title: DynamicString, child: ComponentId }[]` | `AccordionItem` (`value`는 순서 번호) · `AccordionTrigger` · `AccordionContent` |
| | `multiple` (선택) | boolean | `true` → `type="multiple"`, 없으면 `type="single"` + `collapsible` |
| CustomerAvatar | `gender` (선택) | `woman`·`man` | `gender` (기본 `woman`) |
| | `outfit` (선택) | `suit`·`casual` | `outfit` (기본 `suit`. `man`은 `suit`로 고정) |
| | `description` (선택) | DynamicString | `alt` (없으면 장식) |
| Avatar | `initial` · `url` · `description` (모두 선택) | DynamicString | `initial` · `src` · `alt` |
| StatusDot | `status` (선택) | `active`·`warning`·`success` | `status` (기본 `active`) |
| | `label` (선택) | DynamicString | `label` (없으면 장식) |
| CountBadge | `count` | DynamicNumber | `count` |
| | `tone` (선택) | `brand`·`brand-strong`·`brand-subtle` | `tone` (기본 `brand`) |
| | `label` (선택) | DynamicString | `aria-label` |
| LinkButton | `label` | DynamicString | children |
| | `tone` (선택) | `neutral`·`brand` | `tone` (기본 `neutral`) |
| | `action` | Action | `onClick` (action 보냄) |
| QuickPrompt | `label` | DynamicString | children |
| | `action` | Action | `onClick` (action 보냄) |
| Chart | `chartType` | `line`·`area`·`bar`·`pie`·`radar` | 공통 차트 하나를 고름 |
| | `label` | DynamicString | 바깥 상자 `role="img"` + `aria-label` |
| | `data` | DynamicValue (객체 배열 또는 데이터 경로) | `data` |
| | `categoryKey` | string | line·area·bar `xKey`, pie `series.nameKey`, radar `angleKey` |
| | `series` | `{ dataKey, name? }[]` | `series` (pie는 첫 번째만 씀). 색·높이·격자·범례는 기본값 |
| InputStepper | `label` | DynamicString | 어댑터가 `<label>`로 연결 (InputStepper에 label Prop 없음) |
| | `value` | DynamicString (데이터 경로에 묶음) | `value` · `onValueChange` |
| | `mode` · `step` · `min` · `max` (선택) | `number`·`date` / number / number·string | 같은 이름 (`variant`는 기본 `plus-minus`) |

- Select는 기본 카탈로그 ChoicePicker를 늘리지 않고 커스텀으로 둡니다. ChoicePicker는 `displayStyle`이 `checkbox`·`chips`뿐이고 스키마가 닫혀 있어(`strict`) 드롭다운 값을 더할 수 없습니다. ChoicePicker는 펼쳐 놓는 선택(Radio·CheckboxGroup·Chip)으로 그대로 씁니다.
- Table 행 반복 템플릿(List처럼 데이터 목록으로 행 만들기)은 행이 많은 조회 표가 생길 때 정합니다.

## 5. 구현 현황 (2026-12-11)

- 카탈로그: `src/a2ui/catalog/` (카탈로그 id `https://example.com/a2ui/ssot-demo-catalog/v1.json`, 프로토콜 1.0)
- **연결한 것:** 2장 기본 카탈로그 16개 전부(AudioPlayer·Video 제외) + 4장 커스텀 24개. 카탈로그에 없는 컴포넌트가 든 JSON은 화면 대신 오류 문구가 나옵니다.
- ChoicePicker 그룹 이름(`label`)은 `<fieldset>`·`<legend>`로, longText TextField는 Textarea + `<label>`로 그립니다.
- Modal: `trigger`를 누르면 `content`를 Modal(`size="sm"`)로 엽니다. 제목은 Modal 기본 숨김 제목("알림")을 씁니다.
- Slider: `steps`는 `(max − min) / steps` 간격으로 바꿉니다. 이름과 현재 값을 위에 글자로 보여 줍니다.

**Icon 이름 대응** (a2ui 59개 중 31개. 뜻이 같은 아이콘만 연결하고, 나머지는 그리지 않음)

| a2ui | `src/assets/icons` | a2ui | `src/assets/icons` |
| --- | --- | --- | --- |
| `add` | `add` | `locationOn` | `pin-01` |
| `arrowBack` | `arrow-left-line` | `menu` | `menu-01` |
| `attachFile` | `attachment` | `moreHoriz` | `menu-dots` |
| `calendarToday` | `calendar` | `moreVert` | `menu-dots-vertical` |
| `check` | `check-line` | `notifications` | `bell` |
| `close` | `cross` | `refresh` | `refresh` |
| `delete` | `trash` | `search` | `search` |
| `download` | `download-01` | `send` | `send` |
| `edit` | `edit-01` | `settings` | `settings-01` |
| `error` | `x-circle` | `share` | `share-01` |
| `event` | `calendar` | `stop` | `stop-circle-01` |
| `favorite` | `heart` | `upload` | `upload-01` |
| `folder` | `folder` | `visibility` | `eye` |
| `help` | `help-circle` | `visibilityOff` | `eye-off` |
| `home` | `home-01` | `warning` | `error-warning` |
| `info` | `info-circle` |  |  |

- 연결 안 됨(28개): accountCircle · arrowForward · call · camera · fastForward · favoriteOff · lock · lockOpen · mail · notificationsOff · pause · payment · person · phone · photo · play · print · rewind · shoppingCart · skipNext · skipPrevious · star · starHalf · starOff · volumeDown · volumeMute · volumeOff · volumeUp
- 새로 연결하려면 SVG를 `src/assets/icons/`에 넣고 `IconName`에 등록한 뒤, `src/a2ui/catalog/components.tsx`의 `ICON_NAME`에 한 줄 추가합니다.
- a2ui가 정한 59개 밖의 이름은 에이전트가 보낼 수 없습니다(JSON 검사에서 거절). 필요하면 커스텀 컴포넌트로 따로 만듭니다.

**샘플 화면 (목업 응답 6개, 12-11 기준 컴포넌트 22개를 모두 한 번 이상 씀. 12-15에 추가한 커스텀 18개는 목업에 넣지 않음)**

| 질문 | 쓰는 컴포넌트 |
| --- | --- |
| 오늘 브리핑 보여줘 | Column · Text · List · PriorityCard · WorkCard · Divider · Row · SuggestedAction |
| 김민수 고객 정보 보여줘 | Card · Column · Row · Image · Text · Divider · Button |
| 상담 신청서 작성해줘 | Card · Column · Text · TextField(4종) · DateTimeInput · ChoicePicker(라디오·체크박스) · CheckBox · Row · Button |
| 보장 금액 조정해줘 | Column · Text · Slider · ChoicePicker(칩) · Row · Icon · Button |
| 상품 비교 보여줘 | Column · Text · Tabs · Card · List · Row · Modal · Button(borderless·default) |
| 설계안 추천해줘 | Column · Text · InteractiveCard · EvidenceCard · Row · PromptCard |
- Text: `#`·`##`·`###`로 시작하면 AiMessage `title-lg`·`title-md`·`title-sm`(h2~h4), 그 밖은 `body`·`caption`. Button 안의 Text는 글자만 그립니다(버튼 글자색을 따름).
- 컴포넌트 id는 UAX #31 식별자만 됩니다(`-` 불가, `_` 가능).
- 데모 페이지: `/publish/a2ui/playground` (챗봇 + A2UI JSON + action 보기), 목업 응답은 `src/a2ui/mocks/scenarios.ts`

## 6. `docs/components.md` 대조 (2026-12-15)

> `docs/components.md` 2장 72행을 카탈로그와 대조한 결과입니다. 사용자 승인으로 1차 8개, 2차 10개를 4장에 연결했습니다.

### 6.1 대조 결과 요약

| 구분 | 수 | 컴포넌트 |
| --- | --- | --- |
| 이미 연결 | 24 | Button · Card · Checkbox(CheckboxGroup) · Radio · Chip · DatePicker · Icon · TextField · Textarea · Modal · Slider · Tabs · AiMessage(Text) · Row · Column · List · Divider · Image · PriorityCard · SuggestedAction · PromptCard · WorkCard · InteractiveCard · EvidenceCard |
| 12-15 1차 연결 | 8 | Badge · ConditionChip · InfoRow · SuggestionHeader · EmptyState · Switch · Select · Table (4장) |
| 12-15 2차 연결 | 10 | TextList · Accordion · CustomerAvatar · Avatar · StatusDot · CountBadge · LinkButton · QuickPrompt · Chart · InputStepper (4장) |
| 제외 — 대화 앱 틀 | 13 | GlobalNav · NavItem · SectionLabel · QuickItem · WorkItem · UserProfile · WorkspaceTab · ConversationHeader · CanvasHeader · PanelControls · Composer · ChatMessage · PageChangePanel |
| 제외 — 앱 틀 버튼·마크 | 5 | AiButton · IconToggle · CountButton · MenuButton · BrandMark |
| 제외 — 렌더러·앱 동작이 씀 | 6 | Loading · Skeleton · Toast · AlertDialog · Portal · ScrollArea |
| 제외 — 숨김·조작형 | 6 | Tooltip · Popover · Pagination · TreeView · SortableList · Swiper |

**나눈 기준**
- **추가:** 에이전트 응답(surface) 안에서 정보를 보여 주거나 값을 받는 것. Props가 글자·정해진 값이라 JSON으로 보내기 쉬운 것을 먼저 연결했습니다.
- **대화 앱 틀:** GNB·사이드바·헤더·입력창·사용자 말풍선은 앱이 그리고, 에이전트가 그리는 surface 밖에 있습니다.
- **렌더러·앱 동작:** Loading·Skeleton은 응답이 도착하기 전 자리(A2uiView가 씀), Toast·AlertDialog는 action 결과를 앱이 알리는 것이라 에이전트가 화면 요소로 보내지 않습니다. Portal·ScrollArea는 배치 도구입니다.
- **숨김·조작형:** 올려야 보이거나(Tooltip·Popover) 페이지·트리·순서·슬라이드를 조작하는 UI는 대화 응답에 맞지 않습니다. 응답 안 반복은 List로 그립니다.
- 다른 컴포넌트 안에서만 쓰는 것(EvidenceCard 안 Accordion, PriorityCard 안 CountBadge·LinkButton, SuggestionHeader 안 BrandMark)은 단독 등록 여부를 따로 판단했습니다.

## 7. Claude 에이전트 플레이그라운드 (2026-12-15)

> `/publish/a2ui/playground-claude` (pub.ia A2UI-002). 목업 대신 **Claude Code가 에이전트 역할**을 해 프롬프트마다 A2UI JSON을 만듭니다. 실제 API 연동이 아니라 파일을 사이에 둔 주고받기라 퍼블리싱 범위 안입니다.

| 단계 | 하는 쪽 | 파일·경로 |
| --- | --- | --- |
| 1. 프롬프트 보냄 | Claude Code 채팅(Claude가 inbox 파일을 만듦) 또는 페이지 → dev 서버 브리지 | `POST /__a2ui-agent/prompts` → `src/a2ui/agent/inbox/{id}.json` (`{ id, prompt, createdAt }`) |
| 2. 응답 만듦 | Claude Code `/a2ui-agent` 스킬 (`.claude/skills/a2ui-agent/SKILL.md`) | `src/a2ui/agent/outbox/{id}.json` (`{ id, prompt, reply, generatedBy, analysis, backendData, messages }`) |
| 3. 검사 | 스킬 | `npx vite-node src/a2ui/agent/validate.ts {id}` (MessageProcessor + 카탈로그 Zod 스키마) |
| 4. 그림 | 페이지 | `GET /__a2ui-agent/history`를 1.5초마다 확인해 새 프롬프트·답을 그림. 오른쪽 탭: ① 프롬프트 분석 ② 백엔드 데이터 ③ A2UI 화면 JSON |

- 브리지는 `vite.config.ts`의 dev 전용 플러그인(`a2uiAgentBridge`, `apply: "serve"`)입니다. 빌드 결과물(GitHub Pages)에는 없어서 배포 화면에서는 "dev 서버에서만 동작" 안내가 나옵니다.
- id 형식 `YYYYMMDD-HHmmss-SSS`, surfaceId는 `s_{id의 -를 _로}`. inbox·outbox JSON은 git에 남겨 샘플로 다시 씁니다. dev 서버는 이 두 폴더를 감시하지 않습니다(`server.watch.ignored`).
- 응답을 만드는 규칙(쓸 수 있는 컴포넌트, 바인딩, id, action 모양)은 스킬 파일이 이 문서 2~5장을 가리키는 방식으로 둡니다. 카탈로그가 바뀌면 이 문서만 고치면 됩니다.
- 계속 받아 주려면 Claude Code에서 `/loop /a2ui-agent`로 돌립니다.

**응답의 세 부분** (2026-12-15)

| 키 | 내용 |
| --- | --- |
| `analysis` | 프롬프트 분석: `intent`(필수) · `target` · `conditions[{label, value}]` · `approach`(화면 구성 이유) |
| `backendData` | 백엔드가 줄 법한 데이터: `endpoint`(필수) · `request` · `response`(필수) |
| `messages` | A2UI 화면. `updateDataModel.value`에 `backendData.response`를 그대로 넣고 `@path`로 묶음 |

- 가능성을 가늠하는 샘플이며, 실제 연동 구조(백엔드 API·에이전트 위치)를 정한 것이 아닙니다.
