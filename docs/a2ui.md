---
status: 임시 # 임시 | 초안 | 확정 | 동결
---

# a2ui 카탈로그 매핑 (a2ui)

> 이 문서는 a2ui 데모(브랜치 `component/v2-a2ui`)에서 **a2ui 컴포넌트를 어떤 공통 컴포넌트로 그리는지** 정한 대조표입니다.
> 설치 패키지는 `docs/stack.md` 1장, 폴더 위치는 `docs/stack.md` 3장, 공통 컴포넌트 목록과 상태는 `docs/components.md`를 따릅니다.
> 마지막 수정: 2026-12-11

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

## 4. 커스텀 카탈로그 (Figma Patterns)

- 기본 카탈로그 밖의 Figma Patterns는 아래 **6개**를 커스텀 컴포넌트로 등록합니다. (12-11 카드 패턴 4개 추가)
- 카드 아이콘은 에이전트가 정하지 않고 공통 컴포넌트 기본 아이콘을 씁니다.

| 커스텀 컴포넌트 | 공통 컴포넌트 | 쓰임 | 공통 컴포넌트 상태 |
| --- | --- | --- | --- |
| PriorityCard | PriorityCard (Figma Patterns) | 브리핑 우선순위 카드(순번 + 할 일 + 바로가기) | 초안 |
| SuggestedAction | SuggestedAction (Figma Patterns) | AI 추천 다음 행동 버튼 | 초안 |
| PromptCard | PromptCard (Figma Patterns) | 누르면 추천 프롬프트 실행 | 초안 |
| WorkCard | WorkCard (Figma Patterns) | 업무 하나 요약 + 이어서 진행 | 초안 |
| InteractiveCard | InteractiveCard (Figma Patterns) | 결과 중 하나를 고르는 카드 | 초안 |
| EvidenceCard | EvidenceCard (Figma Patterns) | AI 판단 근거 + 펼치기 | 초안 |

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

## 5. 구현 현황 (2026-12-11)

- 카탈로그: `src/a2ui/catalog/` (카탈로그 id `https://example.com/a2ui/ssot-demo-catalog/v1.json`, 프로토콜 1.0)
- **연결한 것:** 2장 기본 카탈로그 16개 전부(AudioPlayer·Video 제외) + 4장 커스텀 6개. 카탈로그에 없는 컴포넌트가 든 JSON은 화면 대신 오류 문구가 나옵니다.
- ChoicePicker 그룹 이름(`label`)은 `<fieldset>`·`<legend>`로, longText TextField는 Textarea + `<label>`로 그립니다.
- Modal: `trigger`를 누르면 `content`를 Modal(`size="small"`)로 엽니다. 제목은 Modal 기본 숨김 제목("알림")을 씁니다.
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

**샘플 화면 (목업 응답 6개, 컴포넌트 22개를 모두 한 번 이상 씀)**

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
