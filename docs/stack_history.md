# docs/stack.md 변경 기록 (`docs/stack_history.md`)

> `docs/stack.md`의 결정·변경 기록입니다. 새 기록은 아래 표에 한 줄씩 추가합니다. 관련 커밋·작성자 기재 규칙은 `AGENTS.md` 5장을 따릅니다.

| 날짜 | 결정 | 이유 | 관련 커밋 | 작성자 |
|---|---|---|---|---|
| 2026-12-02 | 상태를 `초안` → `확정`으로 올림. 걸린 보류: P13(반응형 기준 폭) | 1단계 기반 구축 완료 조건(`docs/phase.md` 5.1)의 확정 대상 문서(사용자 결정) | 96e5cf4 | soi8511240 |
| 2026-12-03 | 1장 기술 스택 표에 "차트 비교 샘플 (가이드 전용)" 행 추가 (d3, chart.js, visx, echarts, highcharts, apexcharts, nivo, lightweight-charts, victory 및 React 래퍼) | 97be0c3에서 가이드 차트 라이브러리 비교 샘플용으로 `package.json`에 추가된 라이브러리 반영 (사용자 요청) | 46adaa5 | soi8511240 |
| 2026-12-03 | 3장 폴더 구조 `fonts/` 설명을 `PretendardVariable.woff2` → `NanumSquareNeo-bRg/cBd/dEb.ttf (400·700·800)`로 변경 | 글꼴을 Figma 기준 NanumSquare Neo로 바꾸고 Pretendard 파일을 지움(사용자 승인) | 46adaa5 | soi8511240 |
| 2026-12-07 | 1장 기술 스택 표에 "글꼴"(`@fontsource-variable/noto-sans-kr` 5.3) 행 추가, 3장 폴더 구조에서 `fonts/` 줄 삭제(NanumSquare Neo TTF 3개 삭제) | 디자인 원본 Figma `Test-AI-Native-Sales`의 글꼴 Noto Sans KR을 패키지로 설치(라이브러리 추가·stack.md 갱신 사용자 승인) | ee23922 | soi8511240 |
| 2026-12-07 | 3장 폴더 구조에 `components/patterns/`(Figma Patterns 공통 컴포넌트)와 `assets/images/`(아이콘이 아닌 그림 에셋) 추가, `ui/` 설명에 Figma Primitives 포함 표기 | 새 디자인 원본 적용 5번에서 두 폴더를 만듦(새 폴더·확정 문서 수정 사용자 승인) | ae78085 | soi8511240 |
| 2026-12-07 | 1장 기술 스택 표에 "에이전트 UI (a2ui 데모)" 행 추가 (`@a2ui/react`·`@a2ui/web_core` 0.17, `zod` 3.25) | a2ui 데모를 위해 공식 React 렌더러 설치, `zod`는 a2ui peer 의존성(라이브러리 추가·확정 문서 수정 사용자 승인) | f6e539a | soi8511240 |
| 2026-12-07 | 3장 폴더 구조에 `a2ui/`(`catalog/`·`A2uiView.tsx`·`mocks/`)와 `publish/pages/a2ui/`(데모 페이지) 추가 | a2ui 데모 코드를 한 폴더에 모으고 공통 컴포넌트 폴더와 분리(새 폴더·확정 문서 수정 사용자 승인, A안) | 14a5998 | soi8511240 |
| 2026-12-13 | 1장 기술 스택 표 "차트 비교 샘플" 행에서 `highcharts`·`highcharts-react-official`·`apexcharts`·`react-apexcharts`·`@nivo/*`(core·bar·line·pie)·`lightweight-charts`·`victory` 삭제, 유료 라이선스 안내 삭제 | 가이드 차트 비교 6~10번(Highcharts·ApexCharts·Nivo·Lightweight Charts·Victory) 샘플과 패키지 삭제(사용자 요청) | e628d93 | soi8511240 |
| 2026-12-13 | 3장 폴더 구조 `ui/` 설명과 4장 export 규칙 변경: 컴포넌트 export는 각 폴더 `index.ts`에 두고, `src/components/ui/index.ts`는 폴더마다 `export * from "./{Name}";` 한 줄만 둠. 12장 주석 점검 항목도 맞춤 | `ui/index.ts` 한 파일(404줄)에 모든 export가 몰려 관리가 어려움(사용자 요청·확정 문서 수정 승인) | 19e9b1b | soi8511240 |
| 2026-12-13 | 3장 폴더 구조 `patterns/` 설명과 4장 export 규칙에 patterns도 같은 구조(각 폴더 `index.ts` + `patterns/index.ts`는 폴더마다 `export *` 한 줄)임을 추가 | ui와 같은 구조로 맞춤(사용자 요청) | 19e9b1b | soi8511240 |
| 2026-12-14 | 1장 패키지 매니저 행을 `npm 11.21.3`·`package-lock.json`으로, 2장 주요 명령어를 npm 명령(`npm ci`·`npm run dev`·`npm run build`·`npm run preview`·`npm run lint`·`npm test`)으로, 11장 자동 검사 명령을 `npm run build`·`npm run lint`로 변경 | 패키지 매니저를 pnpm에서 npm으로 바꿈. 직접 의존성 77개는 pnpm 때 버전 그대로 고정(확정 문서 수정, 사용자 승인) | a303f2e | soi8511240 |
