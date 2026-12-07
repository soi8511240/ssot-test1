---
status: 임시 # 임시 | 초안 | 확정 | 동결
---

# a2ui 카탈로그 매핑 (a2ui)

> 이 문서는 a2ui 데모(브랜치 `component/v2-a2ui`)에서 **a2ui 컴포넌트를 어떤 공통 컴포넌트로 그리는지** 정한 대조표입니다.
> 설치 패키지는 `docs/stack.md` 1장, 폴더 위치는 `docs/stack.md` 3장, 공통 컴포넌트 목록과 상태는 `docs/components.md`를 따릅니다.
> 마지막 수정: 2026-12-07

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

## 4. 커스텀 카탈로그 (Figma Patterns)

- 기본 카탈로그 밖의 Figma Patterns는 아래 **2개만** 커스텀 컴포넌트로 등록합니다.
- 데모 시나리오: AI 브리핑. 에이전트가 우선순위 카드 목록과 다음 행동 버튼을 보냅니다.

| 커스텀 컴포넌트 | 공통 컴포넌트 | 쓰임 | 공통 컴포넌트 상태 |
| --- | --- | --- | --- |
| PriorityCard | PriorityCard (Figma Patterns) | 브리핑 우선순위 카드(순번 + 할 일 + 바로가기) | 초안 |
| SuggestedAction | SuggestedAction (Figma Patterns) | AI 추천 다음 행동 버튼 | 초안 |

- Props(Zod 스키마) 대응은 5번 구현 때 이 장에 적습니다.
