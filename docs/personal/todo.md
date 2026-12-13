# 할 일 (`docs/personal/todo.md`)

> 개인 메모입니다. 프로젝트 소스나 AI 작업 규칙(SSOT)이 아닙니다.
> 날짜별로 위에 새로 추가합니다. 큰 일정은 `schedule.md`를 봅니다.

---

## 2026-12-13 (일)

### 1. 컴포넌트 토큰 상수 만들기

- [x] `component_token.md` 기준으로 토큰 상수(`size`·`tone`·`shape`·`variant` 등 값 목록)를 코드에 만들고, 공통 컴포넌트 Props 타입을 그 상수에 연결하기
  - [x] 위치·이름 정하기 → `src/lib/tokens.ts` (`Object.freeze` 배열 + `(typeof X)[number]` 타입)
  - [x] md ↔ 코드 중 원본(SSOT)을 어디로 둘지 정하기 → md가 원본, `tokens.ts`는 복사본 (`component_token.md` 1.0)
  - [x] 공통 컴포넌트 연결 — Button·Badge·LinkButton·CountBadge·Tabs·Loading·TextList·Popover·Slider·Tooltip·Modal·Accordion (부분집합은 `Extract`)
    - Modal `size` `small·medium·large` → `sm·md·lg` (AlertDialog는 그대로)
    - Tooltip `variant`(default·light·dark) / `tone`(success·warning·danger) 분리, `info` 삭제
    - Accordion `size` `default` 삭제
  - [x] 여백 예외 방식 정하기 → C안(padding 토큰 Prop). `PADDINGS` 5단계(`xs`~`xl`)만 `tokens.ts`·`component_token.md` 10장에 추가, 컴포넌트 연결은 필요할 때
- [ ] `docs/stack.md` 3장에 `lib/tokens.ts` 한 줄 추가 (확정 문서, 승인 필요)
- [ ] TextList `gap` 간격 값(12단계)을 `tokens.ts`로 옮길지 정하기

> **12-13 배경:** 지금은 토큰이 md에만 있고, 컴포넌트마다 cva에 값을 직접 적어 타입을 따로 만듦 (공용은 Icon `SizeToken`뿐). Tabs `size` 정리 중 나온 이야기
>
> **12-13 정한 것:** 공통값은 Mantine 방식(공용 타입 하나) + 컴포넌트별로 `Extract`·덧붙임. 덧붙임은 그 컴포넌트에서만 뜻이 있을 때만, 컴포넌트 md에 적음. 여러 곳에서 쓰면 md·`tokens.ts`로 올림. 정리 문서: `personal/ai-native-build-plan.md`

### 2. export 정리

- [x] `ui/index.ts`(404줄)를 컴포넌트 폴더별 `index.ts`로 분리 — `ui/index.ts`는 `export * from "./{Name}";`만 둠 (`stack.md` 3·4·11·12장 수정 승인)
- [x] `patterns/index.ts`도 같은 구조로 분리
- [ ] patterns 폴더에 Props 타입 export 넣을지 정하기

### 3. 검수·반영

- [x] 별도 세션 검수 — 누락 4곳 고침 (Tabs Context 타입, Modal CSS 클래스명, Modal·Tooltip md 예시)
- [x] 빌드·린트 통과, 화면 검수(가이드 12개 화면 × 768·1024 × 라이트·다크) 합격 (바로가기 메뉴 겹침은 `pending.md` P7)
- [x] 작업별 커밋 5개 → main 머지·푸시 (`81a20d4`)
- [ ] 7.2 수동 검수 — Tooltip tone 색, Modal sm·md·lg 크기, Tab 키 포커스 표시

### 4. 컴포넌트 토큰 준수 점검 (브랜치 `component/v2-a2ui`)

- [x] 점검 (ui 1~10차 끝, 12-13 main 반영) — 공통 컴포넌트가 `component_token.md`를 따르는지 확인. 기준은 `personal/component-token-checklist.md`
  - 1차
    - [o] Accordion — 12-13 반영(펼침 화살표 lucide → `Icon` `chevron-down` xs, 색 `text-icon-subtle`)
    - [o] AiButton — 12-13 반영(`pressed` → `selected`, 토큰 7.1)
    - [o] AiMessage
    - [o] AlertDialog
    - [o] Avatar
  - 2차
    - [o] Badge
    - [o] BrandMark
    - [o] Button — 12-13 결정: 코드 기본값은 Figma 그대로, 9.2는 고르는 기준이라 다름을 `component_token.md` 9.2·`Button.md`에 적음
    - [o] Card
    - [o] Chart — 12-13 반영(hex → 상태 토큰 임시 사용, 차트 색 토큰은 `pending.md` P23)
  - 3차
    - [o] Checkbox
    - [o] Chip
    - [o] Column
    - [o] ConditionChip
    - [o] CountBadge
  - 4차
    - [o] CountButton
    - [o] CustomerAvatar
    - [o] DatePicker
    - [o] Divider
    - [o] EmptyState
  - 5차
    - [o] Icon
    - [o] IconToggle
    - [o] Image
    - [o] InputStepper — 12-13 반영(`stepperVariant` → `variant`, 값 `plus-minus`. `inputGroupVariant`는 남기고 md에 사전 예외로 적음)
    - [o] LinkButton
  - 6차
    - [o] List
    - [o] Loading
    - [o] MenuButton
    - [o] Modal
    - [o] Pagination
  - 7차
    - [o] Popover
    - [o] Radio — DOM 핸들러 합치기는 Checkbox와 맞춰 제외
    - [o] Row
    - [o] Select — 12-13 반영(목록 체크 `check`·스크롤 화살표 `chevron-up`·`chevron-down` → `Icon`)
    - [o] Skeleton
  - 8차
    - [o] Slider — `thumbLabels` 추가 (12-13)
    - [o] SortableList
    - [o] StatusDot
    - [o] Switch
    - [o] Table
  - 9차
    - [o] Tabs — 12-13 반영(`size` 값 `default` 삭제, `sm`만 받음. `string` 선언도 없앰)
    - [o] TextArea — 12-13 반영(폴더·css를 `Textarea/`·`Textarea.module.css`로 이름 변경, 컴포넌트 이름에 맞춤)
    - [o] TextField
    - [o] TextList — 12-13 반영(`gap`을 간격 토큰 12단계 숫자로 좁힘 → `--spacing-N`, 가이드 `gap={10}` → `12`)
    - [o] Toast — 12-13 반영(아이콘 lucide → `Icon`, warning은 기존 `error-warning`(색 고정), 모서리 `--radius-sm`)
  - 10차
    - [o] Tooltip — 12-13 반영(`closeLabel` 기본 "닫기", `showArrow` 삭제, 닫기 `×` 글자 → `Icon` `cross` 12px)
    - [o] TreeView — 12-13 반영(기본 펼침 `<button aria-expanded>`, 전역 `TreeView.scss` → `TreeView.module.scss`)
- [ ] patterns (ui 점검과 따로 진행)
  - 1차 (12-13 점검만, md 공통 className 줄 삭제·커밋. 수정 후보 5건 미승인 → 다음에 정함)
    - [x] CanvasHeader — 남음: 폴더 `index.ts` Props 타입 export
    - [x] ChatMessage — 남음: 폴더 `index.ts` Props 타입 export
    - [x] Composer — 남음: 타입 export, `inputProps`(안쪽 input에 `name`·`ref` 등, RHF `register`용) 둘지
    - [x] ConversationHeader — 남음: 타입 export(`HeaderSwitchProps` 포함), md 예시 HeaderSwitch 깊은 경로, `SwitchProps` 깊은 경로 import
    - [x] EvidenceCard — 남음: 타입 export, `data-pattern` → `data-slot`, `IconName` 깊은 경로(ui에서 내보낼지)
  - [ ] GlobalNav
  - [ ] InfoRow
  - [ ] InteractiveCard
  - [ ] NavItem
  - [ ] PanelControls
  - [ ] PriorityCard
  - [ ] PromptCard
  - [ ] QuickItem
  - [ ] QuickPrompt
  - [ ] SectionLabel
  - [ ] SuggestedAction
  - [ ] SuggestionHeader
  - [ ] UserProfile
  - [ ] WorkCard
  - [ ] WorkItem
  - [ ] WorkspaceTab
- [ ] 레이아웃 (ui 점검과 따로 진행)
  - [ ] PageChangePanel
- 제외 (토큰 Props 없음, 기능만 하는 컴포넌트)
  - Portal
  - ScrollArea
  - SwiperCustom
- 삭제 (12-13, 컴포넌트 자체를 없앰)
  - CapsuleButton·IconButton·RemoveButton → Button(`shape`·`iconOnly`·`size xs`)으로 처리
  - Collapsible → Accordion으로 처리

> **원칙:** `ui` 47개(지금 51개 중 레이아웃 1개·제외 3개 뺌)를 ABC순으로 5개씩 진행. `patterns` 21개와 레이아웃은 따로 두고 ui 점검 뒤에 진행. 이름은 코드 폴더 이름 기준. 점검만 하고 고치지 않음 (고칠 것은 따로 정리해서 정함)
>
> **12-13 patterns 1차 중 정한 것:** 동작·상태 Props 이름 규칙(`value`·`onValueChange` 묶음, `xxxLabel`, `leading`·`actions`)과 코딩 스타일 규칙(`data-slot`, 깊은 경로 import, 타입 export)은 지금 만들지 않고 필요할 때 정함 → `pending.md` P24 (레이아웃처럼 기능이 많은 컴포넌트를 만들 때)

## 2026-12-07 (월)

### 1. 새 디자인 원본 적용 (Figma `Test-AI-Native-Sales`)

- [x] 1) 디자인 원본 지정 — `docs/requirements.md` 2장
- [x] 2) 토큰 — `design_token.md` → `_color.css`·`_font.css` → 가이드
- [x] 3) `component_token.md`를 새 Props 이름 체계(tone·variant·size·shape, Figma state → 코드 처리)로 정리
- [x] 4) 화면 분석 — `components.md`에 `임시` 행 추가 → 12-07 전부 승인, `초안`
- [x] 5) 공통 컴포넌트 + 가이드 — Primitives 16·Patterns 21 추가, 기존 9개 수정 (7.2 수동 검수 남음)
- [ ] 6) 페이지

> **원칙:** 순서대로 한 개씩 진행. Figma에서 내보낸 4개 파일(`components.manifest.json`·`components.md`·`tokens.json`·`tokens.md`, 다운로드 폴더 `20261207_121934`)은 참고 자료로만 쓰고, 공식 원본(SSOT)은 지금의 md 문서 체계를 유지
>
> **12-07 진행:** 1)은 한 번 작성했다가 되돌림. 2·3·5를 함께 하기로 하고 질문으로 정한 것: 범위 Primitives+Patterns 45개, 이름은 Figma 이름으로 교체(쓰는 곳도 수정), 다크모드는 보류(라이트만), 폰트는 `@fontsource-variable/noto-sans-kr` 설치, 에셋은 Figma 것으로 교체, Figma에 없는 기존 컴포넌트 25개는 새 토큰으로 맞춤. 남은 질문: 간격 규칙(3단계 ↔ Figma 12단계)
>
> **12-07 3) 완료:** Figma에 없는 기존 토큰은 `component_token.md` 8장 별도 표로 분리, 문서만 수정(코드 Props·`docs/components/*.md`는 5)에서)

### 2. a2ui 데모 (브랜치 `component/v2-a2ui`)

- [x] 0) 목적·범위 — 데모 작성 (12-07 결정)
- [x] 1) 패키지 조사 — 공식 패키지 이름·버전, React 렌더러 여부, React 19·Vite 7 호환 → 설치 이유·영향 정리, 승인
- [x] 2) 설치 — `pnpm add`, `docs/stack.md` 1장 표 갱신 + history 기록 → 빌드·린트 → 커밋
- [x] 3) 폴더 위치 — 어댑터·카탈로그·목업 JSON 둘 곳 (새 폴더는 승인) → 12-07 A안: `src/a2ui/`(catalog·A2uiView·mocks) + `src/publish/pages/a2ui/demo.tsx`
- [x] 4) 화면 분석(매핑) — a2ui 컴포넌트 ↔ 기존 공통 컴포넌트 대조표, 부족한 것 `components.md`에 `임시` (코드 없음) → 승인 후 `초안`
- [ ] 5) 구현 — 카탈로그 매핑, 목업 JSON으로 그리는 데모 페이지, 퍼블리싱 목록·가이드 등록, `docs/components/{이름}.md`
- [ ] 6) 검증·커밋 — 빌드·린트, 7.2 수동 검수, 작업 단위로 커밋 (푸시는 요청 시)

> **원칙:** 순서대로 한 개씩 진행. 실제 에이전트 연결 없이 목업 JSON(또는 MSW)으로 대신함 (퍼블리싱 전용)
>
> **12-11 5) 진행 중:** a2ui 전용 공통 컴포넌트 5개(Row·Column·List·Divider·Image) + 가이드(`/guide/a2ui/*`) + `docs/components/*.md` 완료, 빌드·린트 통과. 정한 것: Props는 우리 이름 + 어댑터 변환(`spaceBetween`→`between`, `axis`→`orientation`, Image `variant`→`size`), 간격 12px 고정(P22), Image 크기 임시 수치(P21). 남은 것: 7.2 수동 검수 → 카탈로그 어댑터(`src/a2ui/`) + 데모 페이지 + 퍼블리싱 목록
>
> **12-07 4) 진행 중:** 기존 공통 컴포넌트에 없는 Row·Column·List·Divider·Image는 관리를 위해 공통 컴포넌트(`src/components/ui/`)로 만들기로 함 → `components.md`에 "a2ui 전용" `임시` 5행 추가
>
> **12-07 4) 매핑 결정 (모두 추천안):**
>
> - AudioPlayer·Video: 데모에서 제외 (디자인 원본에 없음)
> - ChoicePicker: 하나 선택 → Radio, 여러 개 → CheckboxGroup, `displayStyle: chips` → Chip(Figma 선택 칩)
> - DateTimeInput: 날짜만(DatePicker), 시간 입력은 `pending.md` P20
> - Text(`body`·`caption` + 마크다운): AiMessage로 매핑
> - Figma Patterns 커스텀 카탈로그: 1~2개만 (예: PriorityCard·SuggestedAction)
> - Card·Modal·Tabs·Slider: `임시` 상태 그대로 지금 모양으로 매핑
> - 프로토콜 v1.0 (설치된 기본 카탈로그와 같음)
> - 대조표는 `docs/a2ui.md`(새 문서, `임시`)에 작성
> - `a2ui.md` 3장 Props 대응(Button·TextField) 제안대로 확인
> - 남은 것: Patterns 1~2개 고르기, `임시` 5행 승인, `AGENTS.md` 5장 SSOT 표에 `a2ui.md` 추가 여부
>
> **12-07 4) 완료:** Patterns는 PriorityCard·SuggestedAction 2개(데모 시나리오: AI 브리핑), a2ui 전용 5행 전부 승인 → `초안`(List는 TextList와 따로 둠), `AGENTS.md` 5장 SSOT 표에는 `a2ui.md`를 추가하지 않음 (데모 실험이라 `AGENTS.md`는 그대로, `components.md` Row 비고에서 `a2ui.md`를 가리킴)
>
> **12-07 1) 조사 결과 (승인, 2) 설치 완료):** `@a2ui/react` + `@a2ui/web_core` 0.17.0 (12-01 배포, Google a2ui-project, Apache-2.0)
>
> - React peer `^17 || ^18 || ^19` → React 19 호환. ESM 제공이라 Vite 7에서 문제 없을 것으로 봄 (설치 전이라 미확인)
> - 같이 들어오는 것: `zod` ^3.25(peer, 프로젝트에 없음 → 직접 추가 필요), `lit`·`@preact/signals-core`·`markdown-it` 등 (web_core 의존성)
> - 프로토콜 v0.9·v1.0 지원, 기본 카탈로그 + Zod로 커스텀 컴포넌트 정의 가능 → 기존 공통 컴포넌트를 카탈로그로 매핑하는 방식에 맞음
> - npm `a2ui`(1.0.7)는 2016년 Angular 2 패키지로 무관 (목)

### 3. 컴포넌트 토큰 수정안 확정

- [x] 수정안 확정 — `personal/component-token-draft.md` (이름 목록 `personal/component-names.md`)
  - [ ] tone을 M3로 할지 정하기 (지금은 우리 값 유지, 보류)
  - [x] 원본 `component_token.md`에 반영 + history 기록 (12-11)
  - [ ] Figma 수정 요청 정리 — `type` → `variant`·속성 없앰·분리, state `active` → `selected`, shape `capsule`·`box` → `round`·`square`

> **12-07 정한 것:** 이름·props는 우리 사전 기준 + M3 대응 열, a2ui는 어댑터에서만 변환. shape는 M3 이름(`round`·`square`), variant는 우리 값 유지. `type`은 HTML input 전용, Figma `type`은 모양이 다르면 `variant`, 내용으로 정해지면 속성 없음, 역할이 다르면 컴포넌트 분리

### 1. 프롬프트 가이드 작성

- [ ] 작업 상황별 프롬프트 가이드 작성 → `prompt-guide.md` 보강으로 결정. 12-03 1장에 임시본 작성
  - [ ] 작업자 기준 (누가 쓰는지: 퍼블리셔·PL 등 역할별)
  - [ ] 페이지 생성 기준
  - [ ] 컴포넌트 수정 기준
  - [ ] 그 밖의 상황 (화면 분석, 문서 수정, 검수 등)

## 2026-11-28 (토)

### 1. 도구 테스트

- [x] ~~a2ui 테스트 — 현재 프로젝트 파일을 새 폴더에 복사해서 그 복사본에서 시험 (원본은 건드리지 않음)~~

### 2. AGENTS.md 정리 (나중에 모아서 작업)

- [x] ~~절 참조 표기 바꾸기 — `(5.3)`처럼 번호만 있으면 눈에 안 들어옴~~
- [x] ~~규칙끼리 부딪히거나 애매한 곳 정리 (아래 점검 결과 참고)~~

> **참조 표기 방향 (11-28 논의, 확정 전)**
>
> - 본문 참조는 `→ 5.3 스타일`처럼 "번호 + 이름"으로 통일. 번호가 밀려도 이름으로 틀린 걸 알아챔
> - 다른 파일은 파일명을 붙임: `(AGENTS.md 2장)`, `react.md 10장(점검 목록)`
> - 9.3 점검 목록은 `점검 | 근거` 표로 바꾸기 (표 안에서는 `- [ ]` 체크박스가 안 보임 → `□` 등으로 대체)
> - 대안: 클릭되는 앵커 링크. 제목의 `(가이드 /guide/...)` 괄호 때문에 주소가 길어짐 → 쓰려면 제목을 줄여야 함
> - 대상: grep 기준 절·장 참조 약 13곳 (2장 표, 6.4 표, 8장 1·7·9번, 9.3)

> **부딪히는 규칙 (11-28 점검, AGENTS.md + react.md + CLAUDE.md만 봄)**
>
> | # | 부딪힘 | 위치 |
> | --- | --- | --- |
> | 1 | "이 문서는 수정하지 않음" ↔ 라이브러리 추가 시 "이 문서 갱신" | AGENTS 1장 ↔ 2장 설치 정책 |
> | 2 | 린트 "새 오류만 안 만들면 됨" ↔ "오류 0건 유지" | AGENTS 9.1 ↔ react.md 9장 |
> | 3 | ~~"package.json에 있으면 우선 사용" ↔ MUI·Emotion은 있어도 안 씀~~ → 11-28: package.json에서 처리되므로 상관없음 | AGENTS 2장 ↔ react.md 1장 |
> | 4 | "유사 아이콘 대체 금지" ↔ "보조로 lucide-react" (현재 lucide 쓰는 파일 11개) → 11-28: asset 폴더 아이콘만 쓰는 쪽으로 수정 예정, 지금은 그대로 | AGENTS 5.4 ↔ 2장 표 |
> | 5 | 컴포넌트 목록 원본이 3곳: design.md / `/guide` / `ui/index.ts` | AGENTS 7장 ↔ 5.1 |
> | 6 | 디자인 원본 없으면 "ui·토큰 기준으로 작업" ↔ "원본에 없는 UI 추가 금지", 2단계는 원본 필요 | AGENTS 1장 ↔ 8장 5번, 6.4 |
> | 7 | 1곳만 쓰는 UI는 "페이지 안에 작성" ↔ 부족하면 "우회 말고 2단계로" | AGENTS 5.1 ↔ 6.4 |
> | 8 | 데이터 없음 문구 "원본 없으면 확인" ↔ 예시에 "검색 결과가 없습니다." 고정 | AGENTS 6.4 ↔ react.md 8장 |
>
> **애매한 규칙**
>
> - 간격 2·4·6: 페이지 className만인지 컴포넌트 SCSS도인지, `gap-0`·`mt-auto`·`px-0`은 되는지 (디자인은 4·12px도 씀)
> - `w-full`은 "배치" 예시인데 너비는 "크기"이기도 함 → `w-40` 같은 고정 너비는?
> - 색: "하드코딩하지 않음"(금지)과 "hex 최소화"(허용)가 한 절에 같이 있음
> - 새 컴포넌트 스타일: SCSS 권장(5.3) ↔ 예시는 module.css(react.md 4장)
> - 슬라이드 이름: `SwiperCustom`(2장) / `Swiper`·`SwiperSlide`(5.6) / + `Navigation`·`SwiperPagination`(react.md 7장)
> - 3단계 완료 조건이 사람 검수(9.2) → AI가 `[x]` 못 함 → "앞 단계 완료 전 시작 금지"와 겹쳐 진행이 막힘. 누가 체크하나
> - "검증되지 않은 페이지"(6.2)의 검증 = 빌드? 사람 확인?
> - `docs/components/*.md`가 12개뿐 (ui 컴포넌트 33개) → 없으면 1장 규칙대로 매번 질문?
> - "테스트가 있는 경우"(9.1) 기준: Vitest 설정은 있음, 테스트 파일 유무로 보나
> - 축약어 약속어 외 금지 → `cn`·`props`·`id`·`ref`·`e`는? 일반 파일명 규칙 없음 (`theme-provider.tsx`는 kebab)
> - tasks.md `[x]` 뒤 tasks_history.md로 옮기는 시점이 없음

## 2026-11-27 (금)

### 1. 도구 테스트

- [x] ~~mobile-agent-testers~~ — 11-27 패스: 모바일 환경 체크 불필요
- [x] ~~safe-anything — 11-27 실행 (v1.1.0, 결과 아래)~~
- [x] ~~renderlint — 11-27 실행 (v0.2.0, init 없이 단발 실행, 결과 아래)~~
- [x] ~~openQodex~~ — 11-27 패스: 비슷한 검증을 이미 하고 있음 (`/code-review`, safe-anything, 화면 검수 도구). Windows 공식 지원도 없음
- [x] ~~rederive~~ — 11-27 패스: 이 프로젝트와 맞지 않음 (복사본에서 `rdv init --dry-run`까지만 확인)

> **조사 결과 (설치 안 함, 웹 README 기준)**
>
> | 도구 | 저장소 | 하는 일 | Windows | 적합도 |
> | --- | --- | --- | --- | --- |
> | safe-anything | erkamyaman/safe-anything | 보안·시크릿·의존성·Claude 설정 스캔, 키 불필요 | 지원 | 높음 |
> | renderlint | ngocanhnckh/renderlint (npm `@yitec/renderlint`) | 실제 브라우저로 화면 넘침·겹침·대비·반응형 검사 | README에 없음 | 높음 |
> | ~~mobile-agent-testers~~ | ~~pierridotite/mobile-agent-testers~~ | ~~GitHub Actions 에뮬레이터에서 Claude가 앱 QA, 유료~~ | ~~setup.ps1 있음~~ | ~~낮음~~ → 패스 (모바일 환경 체크 불필요) |
> | ~~openQodex~~ | ~~openqodex/openqodex~~ | ~~푸시 전 로컬 코드 리뷰~~ | ~~미지원(macOS·Linux)~~ | ~~지금은 불가~~ → 패스 (비슷한 검증 이미 하는 중) |
> | ~~rederive~~ | ~~후보 2개 (rederive/rederive, EricJujianZou/rederive)~~ | ~~A: 함수 동작 잠금 / B: 코드 이해 학습 스킬~~ | ~~A: 부분~~ | ~~낮음, 어느 쪽인지 확인 필요~~ → 패스 (이 프로젝트와 맞지 않음) |
>
> - renderlint의 init, rederive의 init은 CLAUDE.md·AGENTS.md·package.json을 고칠 수 있음 → init 없이 단발 실행으로 시험
> - 복사본 저장소가 여럿 있으니 원본만 사용

> **safe-anything 실행 결과:** 46건 (치명 4, 높음 30, 중간 11, 낮음 1), 313개 파일, 의존성 1,012개 검사
>
> - 44건은 의존성 알려진 취약점 (`pnpm-lock.yaml`). 치명 4건: proxy-addr, tar, tinypool, vitest. 대부분 개발 도구 쪽 패키지
> - `.gitignore`에 `.env` 제외가 없음. 커밋된 `.env.*` 3개는 변수 이름만 보면 API 주소·목업 설정이라 비밀 값은 아닌 것으로 보임 (값은 열어 보지 않음)
> - `GuideBox.tsx:61` `dangerouslySetInnerHTML`: shiki가 만든 코드 강조 HTML이라 사용자 입력이 들어가지 않음 → 실제 위험은 낮다고 봄
>
> **renderlint 실행 결과:** 오류 599, 경고 125 (같은 문제를 묶으면 238건), 라이트 모드만, 360·768·1024·1440px
>
> - 55개 경로 중 19개만 검사 (`--max-pages 20` 제한). `/guide/ialist`와 `/publish/...` 페이지는 검사 안 됨
> - 다크모드는 `.dark` 클래스 방식이라 자동 감지가 안 됨
> - 많은 순: 대비 68, 넘침 55, 텍스트 넘침 19, 겹침 16, 가려짐 13
> - 오류가 몰린 곳: Button 42, GuideBox 25, DatePicker 19, Chip 15
> - 예: 상단 다크모드 스위치 `OFF` 글자 대비 1.81:1 (기준 4.5:1)
> - 결과가 실제 문제인지 하나하나 확인하지는 않음

### 2. View 화면 검증 도구 만들기

- [x] ~~화면이 이상 없는지 검증하는 도구 만들기~~

> **11-27 진행:** 내부망 에이전트용 화면 검수 체크리스트 작성 → `tools/renderlint-rules/RULES.md` (renderlint 추출본을 자체 기준으로 새로 씀, 도구 설치는 취소)
>
> **방향:** renderlint를 먼저 단발 실행해 보고, 우리 규칙(hex 색, 간격 2·4·6, 목록 누락)처럼 renderlint가 못 잡는 것만 직접 만든다.

### 3. 피그마 → 코드화

- [x] ~~피그마 컴포넌트를 정확하게 코드로 옮기기~~
- [x] ~~피그마 화면을 정확하게 코드로 옮기기~~

> **조사 결과:** 시도 순서 ① Figma 공식 플러그인(원격 MCP, Dev/Full 좌석 필요) ② 공통 컴포넌트를 만든 뒤 Code Connect ③ 안 되면 Framelink MCP(PAT) 또는 `get-components-from-figma` 방식을 스킬로 감싸기
>
> - 먼저 확인할 것: 피그마 요금제와 좌석 (View/Collab 좌석이면 MCP 월 20회)
> - `get-components-from-figma`: REST(PAT) 또는 자체 플러그인으로 JSON을 받아 컴포넌트를 생성함. cva·Tailwind·간격 규칙은 우리와 다름
> - 디자인 원본(`requirements.md` 2장)이 아직 없음 → 코드는 Phase 2 승인 뒤

> **11-27 추출 품질 점검** (`D:\workspace\get-components-from-figma`, 피그마 파일 `transfer html`, 비교 갤러리로 눈으로 확인 + 코드 집계. 픽셀 단위 비교는 안 함)
>
> **겉모습:** 자동 생성 Btn(22개 조합)·Cell(21개)·Top과 손질한 `ui/Button`은 피그마 캡처와 거의 같아 보임
>
> - Top: `총 9,999,000건`의 숫자만 파란색인데 React는 전부 검정 → 한 글자 레이어 안의 부분 색·굵기를 생성기가 못 옮김
> - 채움 버튼 글자가 React 쪽이 더 굵어 보이나 계산된 굵기는 둘 다 400 → 렌더링 차이로 추정 (확인 안 됨)
>
> **구조:** 자동 생성 코드는 그대로 가져올 수 없음 (참고·치수 확인용)
>
> | 문제 | 내용 |
> | --- | --- |
> | 시맨틱·접근성 | 버튼이 전부 `<div>` (Btn div 22, `<button>` 0). `type`·포커스·키보드 없음 |
> | variant 방식 | 조합마다 JSX를 따로 만들어 `switch` (Btn 21, Cell 21 case). cva 아님 |
> | 상태를 prop으로 | hover·disable·open·close가 `state` 값 → `:hover`·`disabled`로 바꿔야 함 |
> | 피그마 이름 그대로 | 오타 `nomal`·`bese`, 한글 섞인 값 `green-전결`·`red-반려`, 상태와 용도가 섞인 `Search`·`Reset` |
> | 문구 고정 | 조합별로 글자가 박혀 있음 (Btn 11, Cell 15, Top 8곳). `buttonName` prop이 무시되는 조합 있음 |
> | 토큰 이름 불일치 | 피그마 변수 `--primary-7-bese`, `--neutral-warm-9-1` 등 ↔ 우리 `--primary`, `--font-b`, `--line01`. 우리 `--primary`는 초록(#00997a), 피그마 주색은 파랑 → 토큰 대응표 필요 |
> | hex | `var(--x, #hex)` 대체값 Btn 53·Cell 77·Top 18, var 밖 hex Cell 5·Top 3 |
> | 간격 2·4·6 밖 | 디자인 자체가 1·2·4·6·10·12px를 씀 (Cell: 4px 28회, 12px 24회, 2px 15회) → 규칙 예외를 정할지 디자인과 협의 |
>
> - 손질한 `ui/Button`은 `<button>`, `type="button"`, `disabled`를 갖춰 방향은 맞음. 다만 cva가 아니고 템플릿 `Button`(variant `default/outline/ghost/text`, color `default/gray/black/grayBg`)과 API가 달라, 가져올 때는 새 컴포넌트가 아니라 **템플릿 Button에 variant·color 추가**로 가야 함 (`AGENTS.md` 5.1)
>
> **결론:** 생성기는 "치수·색·변형 목록을 뽑는 도구"로 쓰고, 코드는 그 데이터를 보고 우리 규칙대로 새로 쓴다. 남은 결정: ① `transfer html`이 이 프로젝트 디자인 원본인지(`requirements.md` 2장) ② 피그마 변수 ↔ 우리 토큰 대응표 ③ 4·12px 등 간격 예외

### 4. SSOT 수정 기록

- [x] ~~SSOT 문서가 수정될 때 로그와 변경 내용 남기기~~

> **현재 기록 위치 (확인함)**
>
> | 위치 | 기록 내용 | 방식 | 마지막 기록 |
> | --- | --- | --- | --- |
> | `docs/personal/doc-history.md` 3장 | 문제 → 변경 → 반영 문서 | 손으로 한 줄씩 | 11-25 |
> | `docs/design.md` 8장 | 결정(ADR) | 손으로 | 11-25 |
> | git 커밋 | 파일 변경 | 자동 | SSOT 문서는 `첫날 푸시` 1건뿐 (11-25 작업 전체가 한 커밋) |
>
> - 자동 기록 장치(훅) 없음, `AGENTS.md`에 "SSOT를 고치면 기록하라"는 규칙도 없음
> - `AGENTS.md`가 `docs/personal/`을 "작업 기준으로 읽지 않음"으로 정해서, AI는 `doc-history.md`를 스스로 채우지 않음
> - 11-27에 추가된 `.claude/skills/react-best-practices`는 어디에도 기록되지 않음
