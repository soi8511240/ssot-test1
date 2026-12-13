# docs/components.md 변경 기록 (`docs/components_history.md`)

> `docs/components.md`의 결정·변경 기록입니다. 새 기록은 아래 표에 한 줄씩 추가합니다. 관련 커밋·작성자 기재 규칙은 `AGENTS.md` 5장을 따릅니다.

| 날짜 | 결정 | 이유 | 관련 커밋 | 작성자 |
|---|---|---|---|---|
| 2026-12-03 | 1장 관리 규칙에서 "승인 후 `docs/tasks.md`에 등록" 삭제. 승인하면 `초안`으로 바꾸는 것까지만 함 | `tasks.md`에 진행 기록을 남기지 않기로 함(사용자 결정) | 08b7d2d | soi8511240 |
| 2026-12-03 | 2장 표에 `비고` 열 추가. 검증에 실패하면 실패한 검사와 이유를 적고, 없으면 `—` | `AGENTS.md` 6장 7번에 검증 실패 표기를 추가함(사용자 결정) | 08b7d2d | soi8511240 |
| 2026-12-04 | 2장 표 상태 변경: Figma(Design-test) 기준으로 작업한 Button·DatePicker·Input·Select·Table 5개만 `초안`으로 두고, 나머지 29개는 `초안` → `임시` | Figma 기준으로 작업한 컴포넌트와 아직 작업하지 않은 컴포넌트를 구분하기로 함(사용자 결정) | 7cc0c6c | soi8511240 |
| 2026-12-07 | 2장 표에 화면 분석(Figma `Test-AI-Native-Sales`) 결과 46행을 `임시`로 추가한 뒤 `초안`으로 올림: 기존 컴포넌트 변경 제안 9행(Button·Checkbox·Chip·DatePicker·Icon·Input→TextField·Select·Switch·Table), 새 Primitives 16행, 새 Patterns 21행(`src/components/patterns/` 새 폴더 포함). 비고의 "승인 때 결정" 항목(Chip 상태 꼬리표의 Badge 이전, TextField `type` 이름 겹침, Icon `size`, AiMessage 컴포넌트 여부, WorkCard·EvidenceCard 조합)은 "5번 작업 전 결정"으로 바꿈 | 새 디자인 원본 적용 순서 4번 화면 분석 제안을 사용자가 전부 승인 | 30e077c | soi8511240 |
| 2026-12-07 | 2장 표: `Input` 행을 `TextField`(`TextField/`, `/guide/text-field`, TextField.md)로 바꾸고 제안 행 이름을 "TextField: Input에서 이름 변경"으로 바꿈. 화면 분석 46행의 `가이드`·`사용 규칙 문서` 열을 채움(Patterns는 `/guide/patterns/{이름}`). 비고의 "5번 작업 전 결정" 항목을 결정대로 고침: Chip 상태 꼬리표는 Badge로 옮김, TextField Figma `type`은 `suffix`·`search` 구성으로 정함, Icon `size`는 `xs` 16·`sm` 20·`md` 24·`lg` 44, AiMessage는 컴포넌트로 만듦, WorkCard는 Card·EvidenceCard는 Collapsible을 내부에서 사용 | 새 디자인 원본 적용 순서 5번 공통 컴포넌트 작업 반영(사용자 결정) | 7056bdb | soi8511240 |
| 2026-12-07 | 2장 표에 a2ui 전용 5행(Row·Column·List·Divider·Image)을 `임시`로 추가한 뒤 `초안`으로 올림. List 비고를 "기존 TextList(마커가 붙는 글 목록)와 용도가 달라 따로 둠"으로 바꾸고, Row 비고에 매핑 문서 `docs/a2ui.md`를 적음 | a2ui 데모 순서 4번 화면 분석(매핑)에서 기존 공통 컴포넌트에 없는 a2ui 기본 카탈로그 컴포넌트를 공통 컴포넌트로 만들기로 하고, 사용자가 5행을 전부 승인 | b8034a6, 8e13576 | soi8511240 |
| 2026-12-09 | 2장 표에 `용도` 열 추가. 헷갈리는 묶음(펼치기·창·고르기·표시·로딩·버튼·카드·목록·탭)과 이 프로젝트 전용 컴포넌트(Figma Primitives·Patterns 포함)만, 비슷한 것과 갈리는 점 위주로 짧게 적고 나머지는 `—`. Chip은 선택 칩, Badge는 누를 수 없는 표시. Modal·AlertDialog 구분은 미정으로 표시 | 에이전트(딥코드·A2UI)가 비슷한 컴포넌트 중에서 고를 수 있게 함(사용자 결정) | 8624dec | soi8511240 |
| 2026-12-11 | 2장 표 a2ui 전용 5행(Row·Column·List·Divider·Image)의 `가이드`·`사용 규칙 문서` 열을 채우고, `용도`(Row·Column·Image)와 비고(간격 고정 P22, Image size 임시 P21, Divider는 Radix Separator)를 적음. 상태는 `초안` 그대로(7.2 수동 검수 전) | a2ui 데모 순서 5번 구현에서 공통 컴포넌트 5개를 만듦. Props는 우리 이름 + 어댑터 변환, 간격 고정, Image 임시 수치로 진행(사용자 결정) | 9873184 | soi8511240 |
| 2026-12-11 | 2장 표 비고: Badge `shape` `capsule`·`box` → `round`·`square`, NavItem·InteractiveCard 비고의 `state` `active` → `selected` | `docs/component_token.md` 수정안 반영(사용자 결정) | 82c9e81 | soi8511240 |
| 2026-12-13 | 2장 표: IconButton·RemoveButton·CapsuleButton·Collapsible 행 삭제, "Button: iconOnly·xs·shape" 행 추가(초안). AlertDialog 용도 "얼럿·컨펌에만 쓰는 창", Modal 용도 "여러 작업을 하는 레이어 팝업"으로 정함("구분 미정" 삭제). WorkspaceTab·EvidenceCard 비고를 Button·Accordion 사용으로 바꿈 | 사용자 결정 (2026-12-13): IconButton·RemoveButton·CapsuleButton은 Button으로 처리, Collapsible 삭제. AlertDialog·Modal 구분은 사용자 정의 | 52d5dff | soi8511240 |
