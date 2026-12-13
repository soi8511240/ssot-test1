---
status: 임시 # 임시 | 초안 | 확정 | 동결
---

# 설계 (Design)

> 이 문서는 **어떻게 만드는지** 정의하는 설계 문서입니다.
> 기능 요구사항은 `docs/requirements.md`, AI 작업 규칙은 `AGENTS.md`, React 코드 작성 규칙(폴더·이름·스타일·명령어)은 `docs/stack.md`, 디자인 토큰은 `docs/design_token.md`, 공통 컴포넌트 목록은 `docs/components.md`를 따릅니다.
> 마지막 수정: 2026-12-02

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

## 2. 데이터 타입

- 공통 컴포넌트(`src/components/ui`)의 Props 타입은 쓰는 곳이 없어도 모두 `{이름}Props`로 내보냅니다. 컴포넌트 파일에서 `export type`으로 내보내고 `src/components/ui/index.ts`에도 추가합니다. (예: `ButtonProps`, `CardHeaderProps`)
- 그 밖에 여러 파일에서 공유하는 타입은 사용하는 모듈 가까이에 두되, 2곳 이상에서 쓰면 해당 컴포넌트 파일에서 `export type`으로 내보내 재사용합니다. (예: `DateRange`, `ModalSize`)
- 목업 데이터에도 타입을 명시합니다.

## 3. 상태 관리

| 상태 | 위치 | 방식 |
| --- | --- | --- |
| 테마(라이트/다크) | `ThemeProvider` | Context (`useTheme`), `localStorage` 키 `ui-theme` |
| 컴포넌트 내부 상태 | 각 컴포넌트 | `useState` / Radix 내부 상태 |
| 여러 페이지 공유 상태 | 필요 시 | Context 또는 `zustand` |

## 4. 인터랙션

- 오버레이·메뉴·탭 등 인터랙션은 공통 컴포넌트(Radix 기반)의 동작을 그대로 사용합니다.
- 실제 API가 연결되지 않은 기능은 퍼블리싱용 목업 동작으로 구현합니다.

## 5. 디자인 토큰

색상·폰트 토큰, 색상 사용·반응형·간격 규칙은 `docs/design_token.md`에 있습니다.

## 6. API / 데이터 소스

- 현재 단계에서는 실제 API 연동을 구현하지 않습니다.
- 환경 변수는 `.env.*` 파일에 `VITE_` 접두사로 관리합니다. (`VITE_USE_MOCK_API`, `VITE_API_BASE_URL`, `VITE_API_TIMEOUT`, `VITE_BACKEND_URL`)
- 실제 비밀키나 인증 정보는 클라이언트 환경 변수에 저장하지 않습니다.

## 7. 설계 변경 관리

- 기능 요구사항이 변경되면 `docs/requirements.md`를 먼저 확인합니다.
- 컴포넌트 구조, 데이터 흐름, 인터랙션 등이 변경되면 이 문서를 갱신합니다.
- 라이브러리 설치 정책은 `AGENTS.md` 2장, 사용 기술 목록과 React 코드 작성 규칙은 `docs/stack.md`에서 관리합니다.
- 실제 코드와 설계 문서가 다를 때의 처리는 `AGENTS.md` 5장을 따릅니다.
- 화면 검수는 `docs/render-lint.md`(화면 검수 체크리스트)를 기준으로 하고, 그 문서의 보고 형식을 따릅니다.
