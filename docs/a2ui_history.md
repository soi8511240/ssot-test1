# docs/a2ui.md 변경 기록 (`docs/a2ui_history.md`)

> `docs/a2ui.md`의 결정·변경 기록입니다. 새 기록은 아래 표에 한 줄씩 추가합니다. 관련 커밋·작성자 기재 규칙은 `AGENTS.md` 5장을 따릅니다.

| 날짜 | 결정 | 이유 | 관련 커밋 | 작성자 |
|---|---|---|---|---|
| 2026-12-07 | 2장 대조표: a2ui 전용 5개(Row·Column·List·Divider·Image)의 공통 컴포넌트 상태를 `임시` → `초안`. List 연결 방식에 "기존 TextList와 용도가 달라 따로 둠"을 적음 | `docs/components.md` a2ui 전용 5행을 사용자가 승인 | 8e13576 | soi8511240 |
| 2026-12-07 | 4장 커스텀 카탈로그: 후보였던 PriorityCard·SuggestedAction 2개로 확정하고 표로 정리. 데모 시나리오는 AI 브리핑(우선순위 카드 목록 + 다음 행동 버튼). Props(Zod 스키마) 대응은 5번 구현 때 적기로 함 | a2ui 데모 순서 4번 화면 분석에서 사용자 결정 | 8e13576 | soi8511240 |
| 2026-12-11 | 3장 Props 대응에 Row·Column·List·Divider·Image 행 추가(`spaceBetween`→`between`, `axis`→`orientation`, Image `variant`→`size`, `scaleDown`→`scale-down`). 값 변환은 어댑터에서만 하고 Row·Column·List 간격은 12px 고정(P22)이라고 적음 | a2ui 데모 순서 5번 구현에서 a2ui 전용 공통 컴포넌트의 Props를 우리 이름으로 정함(사용자 결정) | 9873184 | soi8511240 |
| 2026-12-11 | 4장에 PriorityCard·SuggestedAction의 Props(Zod 스키마) 대응 표를 적고, 5장 구현 현황(연결한 컴포넌트 10개, 아직 연결하지 않은 8개, Text 제목 규칙, 컴포넌트 id 규칙, 데모 페이지 경로)을 추가 | a2ui 데모 순서 5번 구현에서 카탈로그 어댑터와 데모 페이지 `/publish/a2ui/playground`를 만듦(사용자 요청: 챗봇 UI + 샘플 JSON) | 9873184 | soi8511240 |
| 2026-12-11 | 5장: 기본 카탈로그 나머지 8개(CheckBox·ChoicePicker·DateTimeInput·Icon·Modal·Slider·Tabs·TextField)를 연결해 "아직 연결하지 않은 것"을 지우고, 그리는 방식(fieldset·Textarea label·Modal·Slider), Icon 이름 대응표(15개), 샘플 화면 5개와 쓰는 컴포넌트 표를 추가 | 사용자 요청: 모든 컴포넌트를 한 번씩 쓰는 샘플 화면 5개. Icon은 뜻이 같은 아이콘만 연결(AGENTS.md 4.1 임의 대체 금지) | 9873184 | soi8511240 |
| 2026-12-11 | 4장: 커스텀 카탈로그를 2개 → 6개로 늘림(PromptCard·WorkCard·InteractiveCard·EvidenceCard 추가), 속성 대응표 추가. 5장: 샘플 화면 6개(설계안 추천 추가) | 사용자 요청("4개 추가"). 기존 결정(패턴 2개만 등록)을 바꿈 | 9873184 | soi8511240 |
| 2026-12-11 | 5장 Icon 이름 대응을 15개 → 31개로 늘림(새 기본 아이콘 사용), 연결 안 된 28개 목록과 새로 연결하는 방법, 59개 밖 이름은 보낼 수 없음을 추가 | 사용자가 아이콘 180개를 추가해 a2ui 아이콘을 더 연결하기로 함(사용자 결정) | 78f862d | soi8511240 |
| 2026-12-15 | 7장 추가: Claude 에이전트 플레이그라운드(`/publish/a2ui/playground-claude`). 페이지 → dev 서버 브리지(inbox 파일) → Claude Code `/a2ui-agent` 스킬(outbox 파일) → 페이지 구조, 검사 스크립트, id·surfaceId 규칙 | 사용자 요청: a2ui 샘플 페이지를 복사해 Claude가 프롬프트를 받아 JSON으로 떨궈 주는 에이전트 역할. 프롬프트 경로(페이지 입력 → 파일)와 폴더(`src/a2ui/agent/`, git에 남김)는 사용자 결정 | d7c0a5c | soi8511240 |
| 2026-12-15 | 7장: 응답을 세 부분(`analysis` 프롬프트 분석 · `backendData` 백엔드가 줄 법한 데이터 · `messages` A2UI 화면)으로 늘리고, 프롬프트를 Claude Code 채팅에서도 받도록 함. 페이지는 history를 계속 확인하고 오른쪽을 탭 3개로 보여 줌 | 사용자 요청: 프롬프트 분석·백엔드 데이터까지 Claude가 만들고 채팅에서 바로 받기(가능성 가늠용 샘플) | d7c0a5c | soi8511240 |
