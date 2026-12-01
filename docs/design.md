# 설계 (Design)

> 이 문서는 **어떻게 만드는지** 정의하는 설계 문서입니다.
> 기능 요구사항은 `docs/requirements.md`, AI 작업 규칙은 `AGENTS.md`, React 코드 작성 규칙(폴더·이름·스타일·명령어)은 `docs/stack.md`를 따릅니다.
> 마지막 수정: 2026-11-30

---

## 1. 화면 구조

### 1.1 전체 화면 구조

```text
App (ThemeProvider)
├── /                       → /guide/ialist 로 이동
├── /guide (Guide 셸: 헤더·검색·사이드바·다크모드)
│   ├── /guide/ialist       퍼블리싱 목록 (PublishingList)
│   └── /guide/{샘플}       컴포넌트·훅·레이아웃·기본설정 샘플
├── /guide/layout           DefaultLayout 레이아웃 샘플 (독립 화면)
├── /guide/layout-basic     PageLayoutBasic 레이아웃 샘플 (독립 화면)
└── /publish (PageLayoutBasic)
    ├── /publish            → 첫 번째 페이지로 이동
    └── /publish/{페이지}   src/publish/pages/ 파일 기준 자동 라우트
```

- 라우트 정의: `src/routes/routes.tsx`
- 실제 서비스 화면은 `/publish/*`에 만들고, `/guide/*`는 관리·가이드 화면입니다.

### 1.2 레이아웃

| 컴포넌트 | 위치 (`src/` 기준) | 역할 |
| --- | --- | --- |
| `RootLayout` | `components/layout/RootLayout.tsx` | `/` 루트 (`.app-layout` > `.app-body` > `.app-content`) |
| `DefaultLayout` | `components/layout/DefaultLayout.tsx` | 사이드바형 기본 레이아웃 샘플 (`/guide/layout`) |
| `PageLayoutBasic` | `components/layout/pageLayoutBasic/` | Header·본문·Footer 기본 페이지 레이아웃. `/publish/*` 페이지에 적용 |

- 레이아웃 타입은 `useLayoutClass("type2")`처럼 페이지에서 지정합니다. (`/guide/layout-basic` 참고)
- 레이아웃 공통 스타일은 `src/assets/styles/_layout.css`와 각 레이아웃의 CSS 모듈(`PageLayoutBasic`은 `.module.scss`, `DefaultLayout`은 `.module.css`)에 있습니다.

### 1.3 폴더 구조

`docs/stack.md` 3장을 따릅니다.

## 2. 컴포넌트 명세

> 프로젝트에 포함된 공통 UI 컴포넌트 목록입니다. 사용 규칙은 `docs/components/{이름}.md`, 실제 예시는 `/guide/{경로}` 샘플 페이지가 기준입니다.
> 화면 분석(`AGENTS.md` 4.2 2단계)에서 부족한 컴포넌트·variant가 나오면 `상태`를 `제안`으로 추가하고, 승인 후 `승인`으로 바꿔 `docs/tasks.md`에 등록합니다.
> 새 공통 컴포넌트는 2곳 이상에서 쓰일 때만 만들고, 1곳에서만 쓰는 UI는 해당 페이지 파일 안에 작성합니다.

| 컴포넌트 | 위치 (`components/ui/`) | 가이드 | 상태 |
| --- | --- | --- | --- |
| Accordion | `Accordion/` | `/guide/accordion` | 기본 |
| AlertDialog | `AlertDialog/` | `/guide/alert-dialog` | 기본 |
| Button | `Button/` | `/guide/button` | 기본 |
| Card | `Card/` | `/guide/card` | 기본 |
| Chart | `Chart/` | `/guide/chart` | 기본 |
| Checkbox, CheckboxGroup | `Checkbox/` | `/guide/checkbox` | 기본 |
| Chip | `Chip/` | `/guide/chip` | 기본 |
| Collapsible | `Collapsible/` | `/guide/collapsible` | 기본 |
| DatePicker, DateRangePicker | `DatePicker/` | `/guide/datepicker` | 기본 |
| Icon | `Icon/` | `/guide/icon` | 기본 |
| Input | `Input/` | `/guide/input` | 기본 |
| InputStepper | `InputStepper/` | `/guide/input-stepper` | 기본 |
| Loading | `Loading/` | `/guide/loading` | 기본 |
| Modal | `Modal/` | `/guide/modal` | 기본 |
| PageChangePanel | `PageChangePanel/` | `/guide/pagechangepanel` | 기본 |
| Pagination | `Pagination/` | `/guide/pagination` | 기본 |
| Popover | `Popover/` | `/guide/popover` | 기본 |
| Portal | `Portal/` | `/guide/portal` | 기본 |
| Radio | `Radio/` | `/guide/radio` | 기본 |
| ScrollArea | `ScrollArea/` | `/guide/scrollarea` | 기본 |
| Select | `Select/` | `/guide/select` | 기본 |
| Skeleton | `Skeleton/` | `/guide/skeleton` | 기본 |
| Slider | `Slider/` | `/guide/slider` | 기본 |
| SortableList | `SortableList/` | `/guide/sortable-list` | 기본 |
| Swiper (SwiperCustom) | `SwiperCustom/` | `/guide/swiper` | 기본 |
| Switch | `Switch/` | `/guide/switch` | 기본 |
| Table | `Table/` | `/guide/table` | 기본 |
| Tabs | `Tabs/` | `/guide/tabs` | 기본 |
| Textarea | `TextArea/` | `/guide/textarea` | 기본 |
| TextList | `TextList/` | `/guide/text-list` | 기본 |
| Toast | `Toast/` | `/guide/toast` | 기본 |
| Tooltip | `Tooltip/` | `/guide/tooltip` | 기본 |
| TreeView | `TreeView/` | `/guide/tree-view` | 기본 |
| EmptyState | `EmptyState/` | `/guide/empty-state` | 승인 |

> `상태`: `기본`(기본 제공) / `제안`(화면 분석 후 승인 대기) / `승인`(구현 대상)

### 2.1 화면 분석: 설계 고객 목록 (`/publish/customer/list`)

> 디자인 원본이 없어 **가상으로 예측한 화면 구성**입니다(사용자 요청, 2026-12-01). 디자인 원본이 나오면 이 절을 다시 분석합니다.

| 영역 | 구성 | 사용 컴포넌트 |
| --- | --- | --- |
| 페이지 제목 | 제목 `설계 고객 목록` + 오른쪽 [신규 설계] 버튼 | Button |
| 검색 조건 | 고객명, 연락처(Input) · 설계 상태(전체/작성중/설계완료/청약완료) · 설계일 기간 · [초기화] [조회] | Card, Input, SelectSimple, DateRangePicker, Button |
| 결과 요약 | `총 N건` | (페이지 마크업) |
| 결과 목록 | No · 고객명 · 생년월일/성별 · 연락처 · 상품명 · 월 보험료 · 설계일 · 상태 · [상세] | Table, Chip, Button |
| 페이지 이동 | 10개씩 | Pagination |
| 데이터 없음 | 조회 결과 0건일 때 목록 대신 표시 | **EmptyState (제안)** |

**부족한 것 (2026-12-01 승인)**

| 항목 | 내용 | 이유 |
| --- | --- | --- |
| EmptyState 신규 | 아이콘 + 안내 문구(+ 선택 보조 문구) 묶음. 아이콘은 기존 에셋 `search.svg` 사용 | 모든 조회 목록에 필요(`AGENTS.md` 4.2)해 2곳 이상에서 쓰임 |
| Table 사용 규칙 문서 | `docs/components/Table.md` 작성 | 코드는 있으나 문서 없음 |
| Pagination 사용 규칙 문서 | `docs/components/Pagination.md` 작성 | 코드는 있으나 문서 없음 |
| Select 사용 규칙 문서 | `docs/components/Select.md` 작성 | 코드는 있으나 문서 없음 |

**문서와 코드 차이 (보고)**

- `Pagination`(`ellipsis` 표시), `Select`, `Accordion`, `AlertDialog`, `Toast`가 `lucide-react` 아이콘을 씁니다. 아이콘 규칙(`AGENTS.md` 2장: `src/assets/icons/`만 사용)과 다릅니다. 이번 페이지는 `ellipsis`를 쓰지 않아 영향이 없고, Select의 화살표 아이콘은 그대로 둡니다.

**공통 훅** (`src/hooks/`, 가이드 `hooks` 섹션): `useHtmlRootClass`, `useHtmlTag`, `useLayoutClass`, `useMediaDevice`, `useNearestScrollableMetrics`, `useRemainingHeight`, `useScrollSpy`

## 3. 데이터 타입

- 여러 파일에서 공유하는 타입은 사용하는 모듈 가까이에 두되, 2곳 이상에서 쓰면 해당 컴포넌트 파일에서 `export type`으로 내보내 재사용합니다. (예: `DateRange`, `ModalSize`)
- 목업 데이터에도 타입을 명시합니다.

## 4. 상태 관리

| 상태 | 위치 | 방식 |
| --- | --- | --- |
| 테마(라이트/다크) | `ThemeProvider` | Context (`useTheme`), `localStorage` 키 `ui-theme` |
| 컴포넌트 내부 상태 | 각 컴포넌트 | `useState` / Radix 내부 상태 |
| 여러 페이지 공유 상태 | 필요 시 | Context 또는 `zustand` |

## 5. 인터랙션

- 오버레이·메뉴·탭 등 인터랙션은 공통 컴포넌트(Radix 기반)의 동작을 그대로 사용합니다.
- 실제 API가 연결되지 않은 기능은 퍼블리싱용 목업 동작으로 구현합니다.

## 6. 디자인 토큰

> 토큰은 `src/assets/styles/_color.css`(색상), `_font.css`(폰트)에 정의합니다. Tailwind에서는 `@theme inline` 별칭으로 `text-primary`, `bg-base`, `border-line01` 등으로 사용합니다.
> `.dark` 클래스가 붙으면 같은 토큰 이름으로 다크 값이 적용됩니다.

| 토큰 | 라이트 | 다크 | Tailwind 별칭 |
| --- | --- | --- | --- |
| `--primary` | `#00997a` | `#04bc90` | `primary` |
| `--font-b` | `#1f2533` | `#ffffff` | `font-b` |
| `--font-g` | `#7a8599` | `#8d9199` | `font-g` |
| `--font-lg` | `#aab2bd` | `#5e6166` | `font-lg` |
| `--font-w` | `#ffffff` | `#17181a` | `font-w` |
| `--bg-base` | `#ffffff` | `#17181a` | `base` |
| `--bg-container` | `#ebf0f5` | `#000000` | `container` |
| `--bg-box` | `#f5f8fa` | `#222426` | `box` |
| `--bg-row` | `#ffffff` | `#222426` | `row` |
| `--blue` / `--red` / `--purple` / `--yellow` | 상태 색 | 상태 색 | 같은 이름 |
| `--green-50` ~ `--gray-50` | 상태 배경 | 상태 배경 | 같은 이름 |
| `--line01` / `--line02` | `#ebf0f5` / `#dde4eb` | `#2d2f33` / `#363940` | `line01` / `line02` |
| `--btn-b` / `--btn-g` | 버튼 색 | 버튼 색 | |
| `--gradient` | `--gr01` → `--gr02` | | |

- 폰트: Pretendard Variable (`src/assets/fonts/PretendardVariable.woff2`)
- 전체 값은 `/guide/color`, `/guide/font`에서 확인합니다.

**색상 사용**

- 색상은 하드코딩하지 않고 토큰(`var(--primary)`, `--font-*`, `--bg-*`, `--line*` 등, 위 표)이나 대응되는 Tailwind 색(`text-primary`, `bg-base` 등)을 사용합니다. 다크모드는 `.dark` 클래스로 토큰 값이 바뀌므로 hex 직접 사용을 최소화합니다.

**반응형 기준**

- `docs/requirements.md` 5장 반응형 항목을 참조합니다.

**간격**

- 간격(`gap-*`, `space-*`, `m*-*`, `p*-*`)은 **`2`(8px)·`4`(16px)·`6`(24px) 세 단계만** 씁니다.
    - `2`: 라벨과 입력창, 버튼끼리 등 작은 묶음
    - `4`: 입력 항목 사이, 카드 사이 (기본)
    - `6`: 페이지 안 구역 사이
- 세 단계로 표현할 수 없는 간격이 디자인에 있으면 임의 값(`gap-[13px]` 등)을 쓰지 않고 사용자에게 확인합니다.

## 7. API / 데이터 소스

- 현재 단계에서는 실제 API 연동을 구현하지 않습니다.
- 환경 변수는 `.env.*` 파일에 `VITE_` 접두사로 관리합니다. (`VITE_USE_MOCK_API`, `VITE_API_BASE_URL`, `VITE_API_TIMEOUT`, `VITE_BACKEND_URL`)
- 실제 비밀키나 인증 정보는 클라이언트 환경 변수에 저장하지 않습니다.

## 8. 결정 기록 (ADR)

결정 기록은 `docs/design_history.md`에 있습니다. 새 결정도 그 파일에 추가합니다.

## 9. 설계 변경 관리

- 기능 요구사항이 변경되면 `docs/requirements.md`를 먼저 확인합니다.
- 컴포넌트 구조, 데이터 흐름, 인터랙션 등이 변경되면 이 문서를 갱신합니다.
- 라이브러리 설치 정책은 `AGENTS.md` 2장, 사용 기술 목록과 React 코드 작성 규칙은 `docs/stack.md`에서 관리합니다.
- 실제 코드와 설계 문서가 다를 때의 처리는 `AGENTS.md` 5장을 따릅니다.
- 화면 검수는 `docs/render-lint.md`(화면 검수 체크리스트)를 기준으로 하고, 그 문서의 보고 형식을 따릅니다.
