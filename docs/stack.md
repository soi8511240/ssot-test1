---
status: 확정 # 임시 | 초안 | 확정 | 동결
---

# React 스택 규칙 (`docs/stack.md`)

> `docs/requirements.md` 0장의 스택이 **React + TypeScript**일 때 읽는 파일입니다.
> 공통 규칙(무엇을 지킬지)은 `AGENTS.md`에 있고, 이 파일은 그 규칙을 **이 프로젝트에서 어떻게 구현하는지**만 정의합니다.
> 각 장 번호는 `AGENTS.md`에서 "스택 파일 N장"으로 참조합니다. 장 번호를 바꾸면 `AGENTS.md`의 참조도 함께 고칩니다.

---

## 1. 기술 스택

> 버전은 `package.json`의 선언 범위(major.minor) 기준입니다. 정확한 목록과 버전은 `package.json`이 원본입니다.

| 구분 | 사용 기술 | 비고 |
| --- | --- | --- |
| 빌드 | Vite 7.2 (`vite`), `@vitejs/plugin-react` 5, `vite-plugin-svgr` 4, `@tailwindcss/vite` 4.2 | `vite.config.ts` (`@` → `src` 별칭) |
| 프레임워크 | React 19.2 (`react`, `react-dom`) | 함수형 컴포넌트와 Hooks |
| 언어 | TypeScript 5.9 (`~5.9.3`) | `strict: true` |
| 라우팅 | React Router 7 (`react-router-dom`) | `src/routes/routes.tsx` |
| 스타일 | Tailwind CSS 4.2, CSS/SCSS(`sass-embedded` 1.97), CSS Modules, `tw-animate-css` 1.4 | 10장 |
| 공통 UI 기반 | Radix UI(`radix-ui` 1.4, `@radix-ui/react-slot` 1.2), `class-variance-authority` 0.7, `clsx` 2, `tailwind-merge` 3 (`cn()` in `src/lib/utils.ts`) | shadcn CLI(`shadcn` 3, dev) 설정은 `components.json` |
| 글꼴 | Noto Sans KR 가변 글꼴 (`@fontsource-variable/noto-sans-kr` 5.3, SIL OFL) | `src/assets/styles/_font.css`에서 import. 폰트 파일을 저장소에 따로 두지 않음 (`docs/design_token.md` 2장) |
| 아이콘 | `src/assets/icons/*.svg` + `Icon` 컴포넌트 | 아이콘은 이것만 사용. `lucide-react`·`react-icons`는 아래 사용 금지 참고 |
| 슬라이드 | Swiper 12 (`swiper`) | `src/components/ui/SwiperCustom/` |
| 날짜 | `react-day-picker` 9, `date-fns` 4 | DatePicker |
| 차트 | `recharts` 3 | Chart |
| 차트 비교 샘플 (가이드 전용) | `d3` 7(`@types/d3` 7, dev), `chart.js` 4 + `react-chartjs-2` 6, `@visx/*` 4(axis·grid·group·scale·shape), `echarts` 6 + `echarts-for-react` 3 | 가이드 `/guide/chart/*` 비교 샘플(`src/publish/guide/components/sampleChart*.tsx`)에서만 사용. 공통 Chart는 `recharts` |
| 드래그 앤 드롭 | `@dnd-kit/core` 6·`@dnd-kit/sortable` 10·`@dnd-kit/utilities` 3, `@minoru/react-dnd-treeview` 3 + `react-dnd` 16 | SortableList, TreeView |
| 토스트 | `sonner` 2 | Toast |
| 코드 하이라이트 | `shiki` 4 | 가이드 `GuideBox` |
| 에이전트 UI (a2ui 데모) | `@a2ui/react` 0.17 + `@a2ui/web_core` 0.17 (Apache-2.0), `zod` 3.25 (a2ui peer) | 에이전트가 보낸 A2UI JSON을 화면으로 그리는 렌더러. 실제 에이전트 연결 없이 목업 JSON으로 데모만 작성(브랜치 `component/v2-a2ui`) |
| 상태·데이터·목업 | `zustand` 5, `@tanstack/react-query` 5, `msw` 2 | `msw`는 `vitest.setup.ts`에서 사용, `public/`에 워커. 나머지는 현재 `src`에서 미사용 |
| 기타 포함 라이브러리 | `lucide-react` 0.576, `react-icons` 5, `@mui/material` 7, `@emotion/react`·`@emotion/styled` 11, `next-themes`, `@tanstack/react-table` 8, `ag-grid-community`·`ag-grid-react` 35, `@react-pdf-viewer/*` 3, `pdfjs-dist` 3, `axios`·`form-data`·`js-yaml`(dev) | 아이콘 2종은 기존 코드에서만 사용, 나머지는 현재 `src`에서 미사용. 아이콘·MUI·Emotion은 아래 사용 금지 참고 |
| 테스트 | Vitest 3, `@testing-library/react` 16·`jest-dom` 6·`user-event` 14, `jsdom` 26 | `vitest.setup.ts` |
| 린트 | ESLint 9, `typescript-eslint` 8, `eslint-plugin-react-hooks` 7, `eslint-plugin-react-refresh` | `eslint.config.js` |
| 패키지 매니저 | npm 11.21.3 (`packageManager` 필드) | `package-lock.json` |

**명세 문서**

| 문서 | 파일 |
| --- | --- |
| 퍼블리싱 목록(IA) 명세 | `docs/ia-spec-react.md` |
| 가이드 명세 | `docs/guide-spec-react.md` |

**사용 금지**

- 클래스형 React 컴포넌트
- 이미 있는 라이브러리와 같은 역할의 새 라이브러리 (예: MUI·Emotion은 `package.json` 의존성에 있지만 새 화면에서 쓰지 않습니다. 아이콘은 `src/assets/icons/`만 쓰고 `lucide-react`·`react-icons`는 새로 쓰지 않습니다)

## 2. 주요 명령어

npm은 Node.js에 함께 설치됩니다. 의존성 버전은 `package-lock.json`에 고정되어 있으므로 처음 설치할 때는 `npm ci`를 씁니다.

```bash
npm ci            # 의존성 설치 (package-lock.json 버전 그대로)
npm run dev       # 개발 서버 (http://localhost:5173/ → /guide/ialist로 이동)
npm run build     # 프로덕션 빌드 (tsc -b + vite build)
npm run preview   # 빌드 미리보기
npm run lint      # ESLint
npm test          # Vitest
```

## 3. 폴더 구조

```text
src/
├── main.tsx                     # 진입점, global.css import
├── app/App.tsx                  # Provider 조합 (ThemeProvider) + Router
├── routes/
│   ├── Router.tsx
│   ├── routes.tsx               # 라우트 정의 (/guide/*, /publish/*)
│   └── RouteTitleSync.tsx       # 라우트 handle.title → 문서 제목
├── providers/
│   ├── theme-provider.tsx       # ThemeProvider (.dark 클래스 적용)
│   └── theme-context.ts         # 테마 Context, useTheme()
├── components/
│   ├── layout/                  # RootLayout, DefaultLayout, pageLayoutBasic/
│   ├── ui/                      # 공통 UI(Figma Primitives 포함): {Name}/{Name}.tsx + 스타일 파일 + {Name}/index.ts(그 컴포넌트의 export). ui/index.ts는 폴더마다 export * 한 줄
│   └── patterns/                # Figma Patterns: ui 컴포넌트를 조합한 공통 컴포넌트, 구조는 ui와 같음({Name}/index.ts + patterns/index.ts는 폴더마다 export * 한 줄)
├── a2ui/                        # a2ui 데모 전용 (공통 컴포넌트 아님)
│   ├── catalog/                 # a2ui 컴포넌트 ↔ 공통 컴포넌트 매핑 (커스텀 카탈로그)
│   ├── A2uiView.tsx             # 어댑터: MessageProcessor + A2uiSurface 연결
│   └── mocks/                   # 목업 에이전트 메시지 JSON
├── hooks/                       # 공통 커스텀 훅 (useXxx.ts)
├── lib/utils.ts                 # cn() 등 공통 유틸
├── assets/
│   ├── icons/                   # SVG 아이콘 (kebab-case)
│   ├── images/                  # 아이콘이 아닌 그림 에셋 (일러스트·로고 등, kebab-case)
│   └── styles/                  # global.css, _font/_color/_base/_layout.css, _mixin/common/contents.scss
└── publish/
    ├── pages/                   # 퍼블리싱 페이지 (자동 라우팅)
    │   └── a2ui/                # a2ui 데모 페이지 (demo.tsx → /publish/a2ui/demo)
    └── guide/                   # 퍼블리싱 가이드
        ├── Guide.tsx            # 가이드 셸 (헤더·검색·사이드바·다크모드)
        ├── PublishingList.tsx   # 퍼블리싱 목록 화면 (/guide/ialist)
        ├── publishing.ts        # 퍼블리싱 목록 데이터
        ├── sampleMeta.ts        # 가이드 사이드바 메뉴 데이터
        ├── GuideBox.tsx         # 샘플 블록 (제목·설명·코드)
        ├── GuidePlayground.tsx  # Samples/Playground 탭, Playground(Controls·State) 공통 UI
        ├── useGuideEventLog.ts  # Playground 이벤트 로그 훅
        ├── components/          # UI 컴포넌트 샘플 페이지 (sample*.tsx)
        ├── hooks/               # 훅 샘플 페이지
        ├── layout/              # 레이아웃 샘플 페이지
        └── pageFeatures/        # 페이지 기능 샘플 페이지
```

- 트리에 없는 폴더를 추가하면 이 트리를 갱신합니다.

**퍼블리싱 페이지 자동 라우팅**

- `src/publish/pages/**/*.tsx` 파일은 `import.meta.glob`으로 읽어 `/publish/{파일 경로}`로 자동 등록됩니다. `PageLayoutBasic` 레이아웃 안에서 렌더링됩니다.
    - `src/publish/pages/home.tsx` → `/publish/home`
    - `src/publish/pages/login/login.tsx` → `/publish/login/login`
    - `src/publish/pages/foo/index.tsx` → `/publish/foo`
- 페이지 파일은 `export default`로 컴포넌트를 내보내야 합니다.
- 페이지 제목(브라우저 탭)은 `sampleMeta.ts`의 `/pages/{경로}` 항목 → `publishing.ts`의 `name` → 경로 문자열 순서로 정해집니다.

## 4. 컴포넌트 작성

- 기존 코드 방식을 따릅니다. 컴포넌트는 `function` 선언 또는 화살표 함수 모두 허용하며, 같은 파일 안에서는 기존 스타일에 맞춥니다.
- 공통 UI 컴포넌트는 **이름 있는 export**(`export { Button }`)로 내보내고, 그 컴포넌트 폴더의 `index.ts`(`src/components/ui/{Name}/index.ts`)에 추가합니다. `src/components/ui/index.ts`에는 새 폴더를 만들 때만 `export * from "./{Name}";` 한 줄을 추가합니다. `src/components/patterns/`도 같습니다. 사용하는 쪽은 `import { Button } from "@/components/ui";`로 불러옵니다.
- 페이지·가이드 샘플 페이지는 `export default`로 내보냅니다.
- 변형은 `class-variance-authority`(`cva`)로 정의하고, 클래스 병합은 `cn()`(`@/lib/utils`)을 사용합니다. 변형을 다른 파일에서도 쓰려면 `{Name}.variants.ts`로 분리해 내보냅니다. (11장)
- 네이티브 속성은 `React.ComponentProps<"button">` 등을 확장해 `...props`로 전달합니다.
- import 경로는 `@/` 별칭을 사용합니다.

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import styles from "./Sample.module.css";

const sampleVariants = cva(styles.sample, {
  variants: {
    variant: { primary: styles.primary, secondary: styles.secondary },
  },
  defaultVariants: { variant: "primary" },
});

type SampleProps = React.ComponentProps<"div"> & VariantProps<typeof sampleVariants>;

function Sample({ className, variant, ...props }: SampleProps) {
  return <div className={cn(sampleVariants({ variant }), className)} {...props} />;
}

export { Sample };
```

**className 사용 범위**

- 공통 컴포넌트(`src/components/ui`)의 **색·크기·모양**은 `className`으로 덮어쓰지 않습니다. 필요한 모양이 없으면 컴포넌트에 `variant`(cva)를 추가하고 가이드 샘플과 `docs/components/{이름}.md`를 함께 갱신합니다.
- 페이지에서 `className`은 **배치·간격**에만 씁니다. (예: `flex`, `grid`, `grid-cols-2`, `items-center`, `justify-between`, `w-full`, `gap-4`, `mt-6`)
    - 금지 예: `<Button className="bg-red-500 h-12 rounded-none">`, `<Input className="text-lg border-2">`
- 간격 값은 `docs/design_token.md` 5장 **간격**을 따릅니다.

## 5. 상황별 구현 방법

| 상황 | 이 프로젝트에서 쓰는 방법 |
| --- | --- |
| 이벤트 Props | `onClick`, `onCheckedChange` 등 (Radix 규칙 유지). 내부 함수는 `handleXxx` |
| 변형·크기 | `cva`의 `variants` + `defaultVariants` |
| 오버레이 | Radix Portal 또는 공통 `Portal` 컴포넌트 (`container` 지정 가능) |
| 고유 ID | `useId()` |
| 반복 렌더링 키 | `map()` + 고유 `key` |
| 레이아웃 타입 전환 | `useLayoutClass("type2")` 등 공통 훅 사용 |
| 다크모드 | `useTheme()`(`@/providers/theme-context`)의 `setTheme` |

## 6. TypeScript 및 상태 관리

- `any`는 ESLint에서 허용되어 있지만, 새 코드에서는 구체적인 타입이나 `unknown`을 우선 사용합니다.
- 같은 상태를 중복 관리하지 않고, 계산 가능한 값은 원본 상태에서 도출합니다.
- 상태는 그 상태를 쓰는 가장 가까운 공통 부모에서 관리합니다.
- 단순한 화면 상태는 `useState`, 여러 페이지 공유 상태만 Context 또는 `zustand`를 사용합니다.
- 상태 변경 시 배열·객체는 새 값으로 교체합니다. (불변성 유지)
- 직접 등록한 이벤트 리스너는 `useEffect` cleanup에서 해제합니다.

## 7. 슬라이드 (Swiper)

- 슬라이드·캐러셀은 `@/components/ui`에서 export하는 `Swiper`, `SwiperSlide`, `Navigation`, `SwiperPagination`으로 구현하며 직접 구현하지 않습니다. 예시는 `src/publish/pages/home.tsx`와 `/guide/swiper`를 참고합니다.
- 자동 재생·페이지네이션·네비게이션은 디자인·요구사항에 있을 때만 추가합니다.

## 8. 조회 목록: 데이터 없음

```tsx
{filteredList.length > 0 ? (
  <ul>
    {filteredList.map((item) => (
      <li key={item.id}>{item.title}</li>
    ))}
  </ul>
) : (
  <EmptyState title="검색 결과가 없습니다." />
)}
```

- 데이터 없음 영역은 공통 컴포넌트 `EmptyState`로 만듭니다. (`docs/components/EmptyState.md`)
- 테이블은 `TableBody` 안에 `colSpan`을 준 한 행으로 넣습니다.

## 9. 이름 규칙 (가이드 `/guide/naming-convention`)

| 대상 | 규칙 | 예시 |
| --- | --- | --- |
| 컴포넌트 함수, 타입 | PascalCase | `SampleUserCard`, `ButtonProps` |
| 변수, 함수, 객체 key | camelCase | `userName`, `fetchUserList` |
| 이벤트 핸들러 | `handle` + 대상 + 동사 | `handleClickSave` |
| Boolean | `is/has/can/should` 접두어 | `isOpen`, `hasError` |
| 상수 | UPPER_SNAKE_CASE | `MAX_RETRY_COUNT` |
| 커스텀 훅 | `use` + camelCase | `useScrollSpy` |
| 가이드 샘플 파일 | camelCase, `sample` 접두어 | `sampleButton.tsx` |
| 커스텀 CSS 클래스 | camelCase | `.userCardWrap` |
| Tailwind·외부 라이브러리 클래스 | kebab-case 그대로 | `flex`, `swiper-slide` |

- 축약어는 팀 공통 약속어만 허용합니다. 약속어: `icon`, `btn`, `inner`, `area`, `wrap`, `box`, `list`/`item`, `title`/`desc`, `thumb`, `content`, `header`/`body`/`footer`, `form`/`field`

## 10. 스타일 (가이드 `/guide/tailwind-strategy`)

- **컴포넌트 규칙은 SCSS/CSS, 페이지 유동 배치는 Tailwind `className`**으로 혼용합니다.
    - 공통 컴포넌트의 기본 스타일, variant, size, 상태 스타일 → 컴포넌트 폴더의 스타일 파일(`.module.css`/`.module.scss`/`.scss`)
    - 페이지 단위 레이아웃, 반응형 그리드·간격, 정렬 → Tailwind 유틸리티 클래스
- 기존 `module.css` 구간은 점진적으로 SCSS로 통일하는 것을 권장하되, 요청 없이 일괄 변환하지 않습니다.
- 전역 스타일은 `src/assets/styles/global.css`에서 `_font.css` → `_color.css` → `_base.css` → `_layout.css` → `_mixin.scss` → `common.scss` → `contents.scss` 순서로 불러옵니다. 페이지 전용 공통 스타일은 `contents.scss`에 둡니다.
- 인라인 `style`은 런타임에 계산되는 동적 값에만 사용합니다. 고정 값은 Tailwind 클래스나 스타일 파일로 작성합니다.
- 색상 사용 규칙은 `docs/design_token.md` 3장, 반응형 기준은 13장을 따릅니다.

## 11. 자동 검사

| 규칙 | 도구 |
| --- | --- |
| 타입 오류 없음 | `npm run build` (`tsc -b`) |
| ESLint 권장 규칙, Hooks 규칙 | `npm run lint` (`eslint.config.js`) |

- 린트 오류 0건 상태를 유지합니다. 
- `_` 접두어 변수·인자는 "의도적으로 쓰지 않는 값"으로 보고 미사용 검사에서 제외합니다.
- `react-refresh/only-export-components` 규칙 때문에 컴포넌트 파일(`.tsx`)에서는 **컴포넌트와 타입만** 내보냅니다. cva 변형·상수·유틸 함수는 같은 폴더의 `{Name}.variants.ts`, 훅은 별도 `.ts` 파일(예: `Portal/usePortalContainer.ts`, `providers/theme-context.ts`의 `useTheme`)에 두고 그 폴더의 `index.ts`에서 다시 내보냅니다.

## 12. 완료 전 점검

<!--- [ ] 새 공통 컴포넌트를 그 폴더의 `index.ts`에서 export하고, `src/components/ui/index.ts`에 폴더 한 줄을 추가했다.
- [ ] `index.ts`에서 export한 공통 컴포넌트마다 `docs/components/{이름}.md`가 있다. -->
- [ ] 새 페이지를 `src/publish/pages/`에 만들고 `publishing.ts`에 등록했다.
- [ ] 색상은 토큰 또는 토큰 기반 Tailwind 색을 사용했다.
- [ ] `vite.config.ts`, `tsconfig*.json`, `main.tsx`를 이유 없이 수정하지 않았다.
- [ ] 직접 등록한 이벤트 리스너를 cleanup에서 해제했다.

## 13. 비기능 요구사항

- **반응형**: Tablet `768~1023`, Desktop `1024+` (px). 반응형 기준의 원본이며, 다른 문서는 이 값을 참조합니다.
- **브라우저**: 최신 Chrome, Safari, Edge
- **접근성**: 이미지 `alt` 필수, 버튼과 링크는 키보드로 접근 가능
- **성능**: 이미지는 적절한 크기로 최적화, 첫 화면 3초 이내 로딩
