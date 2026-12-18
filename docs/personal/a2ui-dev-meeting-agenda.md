# 개발팀 회의 안건 — 에이전트 화면 구성 경계

> 2026-12-09 작성 · 2026-12-17 갱신(4장 현황, 6~8장 추가) · 작업용 · 회의 일정 미정
> 관련 문서: `docs/a2ui.md`(카탈로그 매핑), `docs/components.md`(컴포넌트 목록·용도), `docs/personal/component-names.md`

에이전트가 화면에 관여하는 일은 **그리기(A2UI)**와 **앱 조작**으로 나뉩니다. 둘을 누가 정의하는지, 에이전트에 어떤 컴포넌트를 넘기는지를 개발팀과 함께 정해야 합니다.

## 1. 두 개념의 차이

| 층 | 무엇을 정하나 | 예 | 누가 정의 (제안) |
| --- | --- | --- | --- |
| 그리기 (A2UI) | 영역 안에 **무엇을 그릴지** | 응답 영역에 카드·표·선택지 조립 | UX/UI: 컴포넌트 카탈로그·용도·레이아웃 패턴 |
| 앱 조작 | 앱이 **무엇을 할지** | "왼쪽 패널 열어 줘", "오른쪽에 파일 띄워 줘", 화면 이동 | 앱·딥코드: 기능(도구)으로 정의, 에이전트는 호출만 |

- **겹치는 지점:** A2UI는 그림을 그릴 영역(surface)을 여러 개 둘 수 있습니다. 앱이 오른쪽 패널을 A2UI 영역으로 열어 두면, 에이전트는 "이 내용은 오른쪽 영역에 그린다"까지 고를 수 있습니다. 패널을 열고 닫는 것과 패널의 위치·모양은 앱이 맡습니다.

## 2. 화면 영역과 컴포넌트

| 영역 | 우리 컴포넌트 | A2UI가 알아야 하나 |
| --- | --- | --- |
| 상단 | GlobalNav, UserProfile | 아니요 (앱 틀) |
| 왼쪽 세션 창 | 사이드바: NavItem, SectionLabel, QuickItem, WorkItem | 아니요 (앱 틀) |
| 가운데 대화 | ConversationHeader, ChatMessage, Composer(하단 입력창) | 아니요 (앱 틀) |
| 가운데 응답 내용 | 카탈로그 컴포넌트 (3장) | **예** |
| 오른쪽 캔버스 패널 | 틀: CanvasHeader, PanelControls, WorkspaceTab / 안쪽 내용 | 틀은 아니요. 안쪽은 A2UI 영역으로 쓰면 예 (4장에서 결정) |

## 3. 카탈로그 범위 (제안)

| 부류 | 컴포넌트 | 설명할 것 |
| --- | --- | --- |
| A2UI 기본 카탈로그 | Button, Card, CheckBox, ChoicePicker(Radio·CheckboxGroup·Chip), DateTimeInput(DatePicker), Icon, Modal, Slider, Tabs, Text(AiMessage), TextField(TextField·Textarea), Row, Column, List, Divider, Image | **차이만**: A2UI 속성 → 우리 variant 대응, 안 쓰는 값 (`docs/a2ui.md` 2·3장) |
| 커스텀 카탈로그 | 확정: PriorityCard, SuggestedAction / 후보: Badge, Loading, Skeleton, EmptyState, Table, InfoRow, EvidenceCard 등 | **전부**: 용도(언제 고르나), 속성 스키마, 비슷한 것과의 차이 |
| 넘기지 않음 | 2장의 앱 틀, Portal·ScrollArea(내부 도구), PageChangePanel(가이드 전용) | 없음. 넣으면 에이전트가 헷갈림 |

- 레이아웃 템플릿(2단·3단 배치 등)은 컴포넌트로 넘기지 않고, Row·Column으로 조립한 **A2UI JSON 예시**(few-shot 레이아웃 패턴 8~10종)로 넘깁니다.
- AudioPlayer·Video는 디자인 원본에 없어 데모에서 뺐습니다.

## 4. 회의에서 정할 것 (12/17 현황)

| 항목 | 현황 | 회의에서 확인할 것 |
| --- | --- | --- |
| 역할 경계 | **우리 쪽 안:** 우리는 컴포넌트 md 작성 + 1차 코드(렌더러 `A2uiView`) 전달. 7장 3층 구분 참고 | 에이전트팀이 A2UI 스펙 SOT를 맡는지 |
| 앱 조작 목록 | 렌더러와 다른 이야기. 패널 열기·닫기·화면 이동은 A2UI 스펙 밖이라 앱이 기능(도구)으로 만들어야 함 | 앱 조작 도구는 누가 만드는지, **surfaceId ↔ 화면 위치(응답 영역·오른쪽 패널 등) 연결은 누가 정하는지** |
| 그리는 범위 | 기획·디자인이 정해져야 확정. **여러 surface 가능성 있음** | 기획·디자인 일정 |
| 커스텀 카탈로그 목록 | **계속 갱신 예정** (고정 목록 아님) | 갱신 시 에이전트 쪽 반영 절차 |
| 넘기는 형식 | 컴포넌트 md를 GitLab에 올리고 LLM이 읽어 응답하는 방식으로 테스트 중 | 사내 런타임(딥코드·GLM)이 **스킬 구조를 지원하는지, md를 프롬프트에 넣는 방식인지** |
| 넣는 위치 | 미정 (테스트 중) | — |
| 길이 기준 | 미정 (테스트 중) | — |
| 연동 수준 | 딥코드에 붙기는 함. **A2UI 자체 학습이 더 필요**(SOT로 처리 가능해 보임). 공식 스킬은 런타임용이 아님(6장) | 스펙 학습 SOT 담당 (7장 제안: 에이전트팀) |
| 개인 설정 | 미논의 | 글자 크기·밀도·테마를 앱에서 제공할지 (제공하면 에이전트는 CSS 대신 앱 설정 단계를 바꿈) |

## 5. 우리 쪽 준비 상태

| 항목 | 상태 |
| --- | --- |
| A2UI 기본 카탈로그 ↔ 공통 컴포넌트 매핑 | 완료 (`docs/a2ui.md` 2·3장) |
| 커스텀 카탈로그 2개(PriorityCard·SuggestedAction) | 확정. Props 스키마는 구현 때 작성 |
| 컴포넌트 용도 (헷갈리는 묶음·전용 컴포넌트) | `docs/components.md` 2장 `용도` 열에 작성 |
| A2UI 아이콘 이름 ↔ Figma 아이콘 대응표 | 미작성 |
| few-shot 레이아웃 패턴 | 미작성 |
| Modal·AlertDialog 구분 기준 | 미정 |
| 글자 크기·밀도 단계별 디자인 토큰 (개인 설정 제공 시) | 미작성 (토큰 단위 rem 여부 확인 필요) |
| 컴포넌트 md ↔ 카탈로그 JSON 필드 대응 (`description`·`instructions`·스키마) | 미작성 (6장 참고) |
| few-shot 예시를 패턴별 JSON 파일로 분리 | 미작성 (7장 참고) |
| A2UI v1.0 변경 영향 (`createSurface`의 `theme` 제거 등) ↔ `docs/a2ui.md`·1차 코드 | 미확인 |

## 6. 공식 A2UI 학습 자료 현황 (12/17 조사)

> 사이드 세션 조사 결과 요약. 링크는 조사 세션이 확인한 것으로, 다시 열어 검증하지는 않았습니다. 저장소는 `google/A2UI` → `a2ui-project/a2ui`로 옮겨짐.

| 자료 | 내용 | 우리에게 주는 의미 |
| --- | --- | --- |
| 공식 스킬 [skills/a2ui/SKILL.md](https://github.com/a2ui-project/a2ui/blob/main/skills/a2ui/SKILL.md) (2026-11-05) | 앱 개발자를 돕는 **코딩 에이전트용**. 프로토콜 규칙·카탈로그·few-shot 없음 | 런타임 LLM 학습용으로는 쓸 수 없음 |
| SkillGenerator ([PR #3397](https://github.com/a2ui-project/a2ui/pull/3397)) | 카탈로그 JSON → 공통 스킬 `a2ui-core` + 카탈로그별 스킬 생성. 공개 문서 없음 | 카탈로그 JSON만 잘 만들면 스킬을 자동으로 뽑을 수 있음 |
| 카탈로그 JSON ([catalogs](https://a2ui.org/concepts/catalogs/)) | 컴포넌트별 JSON Schema, 컴포넌트·속성 `description`, 마크다운 `instructions`. SDK가 시스템 프롬프트에 넣음 | **우리 컴포넌트 md가 결국 옮겨질 자리** |
| SDK 프롬프트 주입 ([agent-integration](https://a2ui.org/guides/agent-integration/)) | Python SDK는 스키마 전체 + 카탈로그 + few-shot(`examples=[...]`, 검증 후 주입). Genkit은 컴포넌트당 한 줄 요약 | 길이 기준은 어느 SDK·방식을 쓰느냐에 달림 |
| 스펙 [v1.0](https://a2ui.org/specification/v1.0-a2ui/) (Current, 2026-12-15 수정) | `createSurface`에서 `theme` 제거, `catalogId` 선택, 여러 surface는 `surfaceId`로 구분(중복 생성 시 오류) | 5장 v1.0 변경 영향 확인 필요 |

## 7. 역할 나누기 (제안)

| 층 | 내용 | 담당 |
| --- | --- | --- |
| A2UI 스펙 | 메시지 형식, surface, 바인딩 문법, 기본 카탈로그 정의 | **에이전트팀** (공식 자료 기반, 공통 SOT) |
| 우리 카탈로그 | 컴포넌트 용도, 속성 스키마, 비슷한 것과의 차이, 기본 카탈로그 → 우리 variant 대응 | **우리** (컴포넌트 md) |
| 우리 화면 패턴 | few-shot 레이아웃 예시, surface별로 그릴 수 있는 것 | 우리가 작성, 형식은 에이전트팀과 합의 |
| 앱 조작·연결 | 패널 열기·닫기, 화면 이동, surfaceId ↔ 화면 위치 | 앱 개발 |

- 우리 md에는 스펙 설명을 다시 쓰지 않고 에이전트팀 스펙 SOT를 참조만 합니다. 두 곳에 쓰면 스펙 버전이 오를 때 어긋납니다.
- **few-shot 예시는 패턴별 JSON 파일로 한 곳(SOT)에 둡니다.** 스킬에는 목록·선택 기준만 적고 파일을 링크합니다. SDK를 쓰면 같은 파일을 `examples`로 넘깁니다. 어느 쪽이든 v1.0 스키마·우리 카탈로그로 검증합니다.
- **스킬은 사용자별 세팅이 아닙니다.** 개발 도구(Claude Code)에서는 저장소로 팀이 공유하고, 서비스 런타임에서는 서버에 에이전트팀이 한 번 설정합니다. 지금의 `.claude/skills/a2ui-agent/`는 플레이그라운드 시연용(개발 도구)입니다.

## 8. 예시 흐름: 카드 → 상세 팝업 → 청약 선택 → 다음 단계

렌더러는 **업무 흐름을 몰라도 됩니다.** 온 JSON을 그리고, 사용자가 누르면 `action`을 서버로 보내기만 합니다. 흐름 판단은 서버(에이전트)가 합니다.

| 단계 | 서버가 보내는 것 | 렌더러가 하는 것 |
| --- | --- | --- |
| 1. 카드 표시 | Card(요약) + Modal(`trigger`: 상세 버튼, `content`: 상세 + "청약"·"안 함" 버튼). 상세 데이터는 data model로 함께 보냄 | 카드를 그림 |
| 2. 상세 팝업 | (보낼 것 없음) | `trigger`를 누르면 Modal을 염. 서버 왕복 없음 |
| 3. 청약 선택 | (보낼 것 없음) | 버튼의 `action`(예: `subscribe`, 상품 id 포함)을 서버로 보냄 |
| 4. 다음 단계 | `updateComponents`/`updateDataModel`로 화면 교체, 또는 새 surface | 받은 대로 다시 그림 |

- 상세 내용이 무겁거나 눌러야만 조회되면 2단계를 `action`(예: `openDetail`) → 서버가 상세를 보내는 방식으로 바꿉니다. 렌더러 입장에서는 같습니다.
- 렌더러가 알아야 하는 것은 **일반 규칙뿐**입니다: Modal의 `trigger`·`content` 그리기, `action` 보내기, data model 바인딩.
- 확인 필요: 선택 후 **Modal을 닫는 방법**(서버가 화면을 교체하면 닫히는지, v1.0 `callRendererFunction` 같은 렌더러 함수를 쓰는지)과 Toast·AlertDialog로 결과를 알리는 주체(지금 `docs/a2ui.md`는 앱이 알림).
