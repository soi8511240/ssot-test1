# a2ui 전체 흐름 (작업용)

> 2026-12-16 · 개인 작업 메모 · SOT 아님
> 정식 기준: `docs/a2ui.md`(카탈로그 매핑·플레이그라운드), `docs/components.md`(컴포넌트 목록)
> 이 문서는 a2ui SOT를 쓰기 전에 **전체 그림과 단계별 범위**를 정리한 것입니다. 정해진 내용은 정식 문서로 옮깁니다.

---

## 1. 단계 (목표)

| 차수 | 목표 | 에이전트 | 렌더러 | 데이터 | 상태 |
| --- | --- | --- | --- | --- | --- |
| **1차** | **샘플이 돌아가는 것을 보여 줌** | Claude Code 하나 (`/a2ui-agent` 스킬) | 퍼블리싱 프로젝트 안 `A2uiView` | 목업 (`backendData`를 에이전트가 만듦) | **진행 중** |
| 2차 | 렌더러를 서버(실제 앱)에 올림 | 실제 에이전트 (위치 미정) | 실제 앱에 이식 | 목업 또는 일부 연동 | 예정 |
| 3차 | 백엔드 연결 | 실제 에이전트 | 실제 앱 | 실제 API | 예정 |

- **1차의 중점은 UI**입니다. "JSON을 받아 화면을 어떻게 그리는가"를 정하고 보여 주는 것이 목표이고, 전송·인증·오류 복구 같은 연결 문제는 2차부터 다룹니다.
- 1차 결과물은 2차에서 개발팀이 그대로 가져갈 **렌더링 기준(SOT) + 카탈로그 + 샘플 JSON**입니다.

---

## 2. 1차 전체 흐름

```
[사용자 프롬프트]
   │  ① 채팅(Claude Code) 또는 플레이그라운드 페이지 입력
   ▼
src/a2ui/agent/inbox/{id}.json        { id, prompt, createdAt }
   │  ② /a2ui-agent 스킬이 읽음
   ▼
[에이전트 = Claude Code]
   ├─ analysis     : 의도·대상·조건 분석, 화면 구성 이유
   ├─ backendData  : 백엔드가 줄 법한 데이터 (목업)
   └─ messages     : A2UI v1.0 화면 JSON (createSurface → updateComponents → updateDataModel)
   │  ③ validate.ts로 검사 (MessageProcessor + 카탈로그 스키마)
   ▼
src/a2ui/agent/outbox/{id}.json
   │  ④ 페이지가 dev 브리지(/__a2ui-agent/history)로 1.5초마다 가져옴
   ▼
[렌더러 = A2uiView]
   │  MessageProcessor가 메시지를 처리 → surface 생성 → 커스텀 카탈로그(공통 컴포넌트)로 그림
   ▼
[화면]  ── 사용자가 버튼·선택 등 조작 → action 발생 (1차에서는 로그로만 보여 줌)
```

- 페이지: `/publish/a2ui/playground-claude` (pub.ia A2UI-002), 목업 고정판은 `/publish/a2ui/playground`
- 브리지는 dev 서버 전용이라 배포 화면에서는 동작하지 않습니다.
- 자세한 파일·키 규칙은 `docs/a2ui.md` 7장.

---

## 3. 에이전트의 역할과 할 일

| 역할 | 할 일 | 1차 | 2차 이후 |
| --- | --- | --- | --- |
| 프롬프트 분석 | 의도(`intent`)·대상·조건을 뽑고, 어떤 화면이 맞는지 판단 | Claude가 함 | 실제 에이전트 |
| 데이터 준비 | 필요한 데이터를 정함 (`backendData.endpoint·request·response`) | 목업을 지어냄 | 실제 API 호출 |
| 화면 조립 | 카탈로그 안의 컴포넌트로 A2UI JSON 작성, 데이터는 `@path`로 묶음 | Claude가 함 | 실제 에이전트 |
| surface 선택 | 어느 영역(chatbot / right / left)에 그릴지 고름 | **정해야 함 (5장)** | 같음 |
| 검사 | 카탈로그에 없는 컴포넌트·잘못된 Props 거절 | `validate.ts` | 서버 쪽 검사 |
| action 응답 | 사용자 조작을 받아 다음 화면을 만듦 | 로그만 | 실제 처리 |

- 에이전트가 **하지 않는 것**: 앱 틀(GNB·사이드바·입력창·말풍선) 그리기, 패널 열기·닫기·위치 정하기. 이것은 앱이 맡습니다(`docs/personal/a2ui-dev-meeting-agenda.md` 1장).

---

## 4. 구성 요소 연결

| 구성 요소 | 무엇 | 위치 | 기준 문서 |
| --- | --- | --- | --- |
| 프로토콜 | A2UI v1.0 (`@a2ui/web_core` 0.17) | 패키지 | `docs/a2ui.md` 1장 |
| 카탈로그 스키마 | a2ui 컴포넌트 ↔ 공통 컴포넌트 대응, Props 스키마(Zod) | `src/a2ui/catalog/` | `docs/a2ui.md` 2~4장 |
| 공통 컴포넌트 | 실제로 그려지는 컴포넌트 | `src/components/` | `docs/components.md`, `docs/components/{이름}.md` |
| 렌더러 | 메시지 처리 + surface 그리기 | `src/a2ui/A2uiView.tsx` | (SOT에 새로 정리 — 6장) |
| 에이전트 규칙 | 응답 만드는 방법 | `.claude/skills/a2ui-agent/SKILL.md` | `docs/a2ui.md`를 가리킴 |
| 샘플 | 입력·출력 JSON | `src/a2ui/agent/inbox·outbox`, `src/a2ui/mocks/scenarios.ts` | — |

---

## 5. surface 정의 (초안 — 정해야 함)

| surface | 위치 | 용도 | 누가 열고 닫나 | 에이전트가 그리나 |
| --- | --- | --- | --- | --- |
| left (토글 영역) | 왼쪽, 토글로 열고 닫음 | (미정) 필터·조건·목록 등 보조 영역? | 앱 | 미정 |
| chatbot | 가운데 대화 흐름 | 응답 본문. 말풍선 아래에 쌓임 | 항상 있음 | 예 |
| right (상세 영역) | 오른쪽 패널 | 상세·비교·작성 폼처럼 넓게 보는 내용 | 앱 (에이전트가 요청 가능?) | 예 |

**정할 것**
- 한 응답이 여러 surface에 동시에 그릴 수 있나? (예: chatbot에 요약 + right에 상세)
- surfaceId 규칙: 지금은 응답마다 `s_{id}` 하나. 영역별 고정 id(`left`·`chat_{id}`·`right`)로 바꿀지
- right에 새 응답이 오면 덮어쓰나, 탭으로 쌓나?
- chatbot 안의 버튼이 right를 여는 흐름 (action → right surface 생성)
- left의 정체: 사용자가 여는 영역인지, 에이전트가 채우는 영역인지

---

## 6. 중점: JSON → UI 렌더링 (SOT로 쓸 부분)

1차에서 정식 SOT로 정리할 범위입니다. "JSON이 오면 화면이 이렇게 나온다"를 누구나(사람·에이전트·2차 개발팀) 같은 결과로 재현할 수 있게 하는 것이 목표입니다.

| # | 항목 | 내용 | 지금 있는 곳 |
| --- | --- | --- | --- |
| 1 | 렌더링 파이프라인 | 메시지 3종이 처리되는 순서, surface 생성·삭제, 화면에 붙는 과정 | `A2uiView.tsx` 코드뿐 |
| 2 | surface ↔ 화면 영역 | 5장 표 확정본. 영역별 폭·스크롤·여러 surface 쌓는 방식 | 없음 |
| 3 | 컴포넌트 매핑 | a2ui 컴포넌트·Props → 공통 컴포넌트·Props | `docs/a2ui.md` 2~4장 ✅ |
| 4 | 레이아웃 규칙 | Row·Column·List·Card 중첩 시 간격·정렬·폭 기본값, 영역 폭에 따른 줄바꿈 | 일부 (컴포넌트별) |
| 5 | 배치 패턴 (UI 플로우) | 의도별로 어떤 구성으로 나오는지. 예: 조회 → chatbot 요약 List + right 상세 Card | 샘플 6개에 흩어져 있음 |
| 6 | 데이터 바인딩 표시 | `@path` 값이 비었거나 배열이 0개일 때 화면 (데이터 없음·EmptyState) | 없음 |
| 7 | 그리기 전·실패 상태 | 응답 기다릴 때(Skeleton·Loading), 검사 실패·알 수 없는 컴포넌트일 때 화면 | 오류 문구만 있음 |
| 8 | action 표시 | 조작 후 화면 변화(버튼 비활성·선택 유지 등) — 1차는 화면 쪽 반응만 | 로그만 |
| 9 | 골든 샘플 | 패턴마다 입력 JSON + 기대 화면(스크린샷) | inbox·outbox 5개, mocks 6개 |

**문서 배치 (제안)**
- `docs/a2ui.md`는 지금처럼 카탈로그 매핑(3번)을 맡음
- 렌더링 기준(1·2·4~8번)은 새 정식 문서 하나로 (`docs/a2ui-render.md` 등, `status: 임시`로 시작)
- AGENTS.md 5장 SSOT 표 등록은 승인 후

---

## 7. 2차부터 필요한 것 (지금은 메모만)

| 항목 | 내용 |
| --- | --- |
| 데이터 모델·바인딩 규칙 | 백엔드 응답 JSON ↔ 화면 JSON 분리, path 규칙 확정 |
| action 루프 | userAction → 에이전트 → 다음 메시지. action 이름·payload 규칙 |
| 메시지 생명주기 | 부분 업데이트·삭제, 스트리밍 중 화면 |
| 검증·폴백 | 서버 쪽 스키마 검사, 모르는 컴포넌트·버전 차이 처리 |
| 전송 | 파일 주고받기 → 실제 전송 방식 (SSE·WebSocket 등) |
| 버전 관리 | 카탈로그 id·버전, 프로토콜 버전 올릴 때 호환 |
| 반응형·접근성 | 좁은 화면에서 left/right 처리, 동적 삽입 `aria-live`, 패널 포커스 이동 |
| 용어집 | surface · component · dataModel · action · catalog |
