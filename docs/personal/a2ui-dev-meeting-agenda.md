# 개발팀 회의 안건 — 에이전트 화면 구성 경계

> 2026-12-09 · 작업용 · 회의 일정 미정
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

## 4. 회의에서 정할 것

- [ ] **역할 경계:** 그리기(A2UI)는 UX/UI, 앱 조작 기능은 앱·딥코드가 정의하는 것으로 나눌지
- [ ] **앱 조작 목록:** 에이전트가 호출할 기능(패널 열기·닫기, 파일 띄우기, 화면 이동 등)과 담당
- [ ] **그리는 범위:** 에이전트가 응답 영역만 그리는지, 오른쪽 캔버스 패널도 A2UI 영역으로 쓰는지
- [ ] **커스텀 카탈로그 목록:** 3장 후보 중 실제로 넘길 컴포넌트
- [ ] **넘기는 형식:** 카탈로그 스키마·용도 설명·레이아웃 패턴을 어떤 형식으로 넘기는지 (A2UI 카탈로그 JSON, MD 등)
- [ ] **넣는 위치:** 개발 SOT 디렉터리 안 디자인 문서 위치, OKF 머리말에서 참조를 거는 방식
- [ ] **길이 기준:** 내부 모델(GLM)에서 파일 하나에 몇 자까지 괜찮은지
- [ ] **연동 확인:** 딥코드에 A2UI가 붙는지와 그 수준 (12/10 딥코드 측 확인 결과 공유)
- [ ] **개인 설정:** 글자 크기·밀도·테마 같은 개인 설정을 앱에서 제공할지 (제공하면 에이전트는 CSS 대신 앱 설정 단계를 바꿈)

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
