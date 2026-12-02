# 작업 완료 기록 (`docs/tasks_history.md`)

> `docs/tasks.md`의 작업 완료 기록입니다. 2026-12-02 이후 새 기록은 추가하지 않습니다(`AGENTS.md` 5장). 관련 커밋·작성자 기재 규칙은 `AGENTS.md` 5장을 따릅니다.

| 날짜 | 작업 | 메모 | 관련 커밋 | 작성자 |
|---|---|---|---|---|
| 2026-11-25 | 1-1 ~ 1-4 | publishTemplate 적용. 직전에 만든 Vite 기본 구성(자체 `/Ia`, `/Guide`)은 템플릿으로 대체 |  |  |
| 2026-11-25 | 1-6, 1-7 | 예시 페이지 3개 유지·화면 확인. 템플릿 원본 린트 오류 29건·경고 2건 정리(variants·훅 파일 분리, Tooltip 훅 순서, TreeView·퀵메뉴 effect 내 setState 제거 등) |  |  |
| 2026-12-01 | 2-1 ~ 2-4 | 설계 고객 목록 화면 분석(디자인 원본 없음, 가상 예측). 제안 4건 승인 | 97d14b6 | soi8511240 |
| 2026-12-01 | 3-1 ~ 3-4 | EmptyState 신규 + 가이드·문서(수동 검수 사용자 확인), Table·Pagination·Select 사용 규칙 문서. render-lint 검수 중 Button 포커스 링·Button 가이드 샘플(줄바꿈, 아이콘 버튼 이름) 수정 | 97d14b6 | soi8511240 |
| 2026-12-01 | 4-1 | 설계 고객 목록 `/publish/customer/list` 완료(사용자 확인). 검색·필터·페이지 이동·0건 EmptyState. 작업 중 PageLayoutBasic 높이(본문 스크롤 안 됨) 수정, 표 가로 스크롤을 ScrollArea → overflow-x-auto로 변경 | 97d14b6 | soi8511240 |
