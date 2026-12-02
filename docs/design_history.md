# 설계 결정 기록 (`docs/design_history.md`)

> `docs/design.md` 8장(결정 기록)의 내용입니다. 새 결정은 아래 표에 한 줄씩 추가합니다. 관련 커밋·작성자 기재 규칙은 `AGENTS.md` 5장을 따릅니다.

| 날짜 | 결정 | 이유 | 관련 커밋 | 작성자 |
|---|---|---|---|---|
| 2026-11-25 | publishTemplate(https://github.com/codoly83/publishTemplate)을 프로젝트 기반으로 채택하고, 문서 규칙을 템플릿 방식에 맞춤 | 디자인 원본이 없는 상태에서 검증된 공통 컴포넌트·가이드를 바로 사용 |  |  |
| 2026-11-25 | 스타일 방식을 일반 CSS 3파일 → Tailwind + SCSS/CSS Modules 혼용으로 변경 | 템플릿의 스타일 전략(`/guide/tailwind-strategy`) 유지 |  |  |
| 2026-11-25 | 패키지 매니저 npm → pnpm | 템플릿 `pnpm-lock.yaml` 기준으로 동일 버전 설치 |  |  |
| 2026-11-25 | IA(`/Ia`)·Guide(`/Guide`) 자체 구현을 템플릿의 `/guide/ialist`·`/guide/*`로 대체 | 템플릿에 같은 역할의 화면이 이미 있음 |  |  |
| 2026-11-25 | 공통 컴포넌트 `className`은 배치·간격에만, 간격은 `2`·`4`·`6` 세 단계만 (`AGENTS.md` 5.1.1) | 페이지마다 컴포넌트 모양·간격이 달라지는 것 방지 |  |  |
| 2026-11-25 | 컴포넌트 사용 규칙 문서 `docs/components/{이름}.md`를 필요한 것부터 작성 | 전체를 한 번에 만들면 문서끼리 어긋나기 쉬움 |  |  |
| 2026-11-25 | `vite.config.ts`의 `base`를 `/publishTemplate/` → `/`로 변경, GitHub Pages 배포 워크플로 제외 | 원본 저장소 배포용 설정이므로 이 프로젝트에 맞지 않음 |  |  |
| 2026-11-29 | GitHub Pages 배포 워크플로 추가(`.github/workflows/deploy.yml`), `base`는 `BASE_PATH` 환경 변수로 지정(배포 시 `/ssot-test1/`, 로컬은 `/`) | `https://soi8511240.github.io/ssot-test1/`로 공유하기 위해. 로컬 개발 경로는 그대로 유지 |  |  |
| 2026-12-01 | 설계 고객 목록 화면 분석(가상) 결과 승인: EmptyState 공통 컴포넌트 신규, Table·Pagination·Select 사용 규칙 문서 작성 | 디자인 원본 없이 샘플 페이지를 진행하기 위해 가상 화면으로 분석. 데이터 없음 영역은 모든 조회 목록에 필요 | 97d14b6 | soi8511240 |
| 2026-12-01 | Input 기본 크기(36px · 여백 9px · 14px/20px)는 그대로 두고 render-lint E1 측정 위반은 예외로 봄. 글자가 커지면 줄 높이를 글자에 맞게 늘리고 상자 높이를 함께 늘리는 것을 기본, 높이를 못 바꿀 때만 여백으로 조절 (`docs/components/Input.md` 크기 절) | 기본 14px 글자는 잘리지 않음. 글자만 키우고 높이를 그대로 두면 잘릴 수 있어 규칙으로 남김 | 97d14b6 | soi8511240 |
| 2026-12-02 | 디자인 토큰(색상·폰트 토큰, 색상 사용·반응형·간격 규칙)을 `docs/design.md` 6장에서 `docs/design_token.md`로 분리. design.md 6장은 참조 문구만 남기고, `AGENTS.md` 5장 SSOT 표와 문서들의 참조(`design.md` 6장 → `design_token.md` 장 번호)를 갱신 | 토큰을 설계 문서와 따로 관리하기 위해(사용자 요청) | cce7aab | soi8511240 |
| 2026-12-02 | 공통 컴포넌트 목록·상태와 공통 훅 목록을 `docs/design.md` 2장에서 `docs/components.md`로 분리하고 `사용 규칙 문서` 열 추가. design.md 2장은 "화면 분석"으로 바꾸고 2.1은 번호 유지. design.md 8장(결정 기록 참조)은 삭제하고 9장을 8장으로 당김 | 컴포넌트 전체 목록을 개별 문서(`docs/components/{이름}.md`)와 함께 따로 관리하기 위해(사용자 요청). 2.1 번호를 유지해 기존 참조를 그대로 둠 | 05aa330 | soi8511240 |
| 2026-12-02 | `docs/design.md` 2장(화면 분석, 2.1 설계 고객 목록)을 삭제하고 3~8장을 2~7장으로 당김. 화면 분석을 가리키던 참조(`AGENTS.md` 4.2, `components.md`, `requirements.md`, `tasks.md`)도 제거 | 개별 페이지 관련 내용은 설계 문서에 두지 않음(사용자 요청) | 97b5d16 | soi8511240 |
| 2026-12-02 | 공통 훅 목록을 `docs/components.md`에서 `docs/hooks.md`로 분리하고 훅별 역할·가이드 경로를 표로 정리. `AGENTS.md` 5장 SSOT 표에 행 추가 | 한 줄 나열로는 훅의 역할을 알 수 없어 따로 관리(사용자 요청) | 4ac1cc4 | soi8511240 |
| 2026-12-02 | `docs/design_token.md` 색상 토큰 표에 `역할 (의미·기능)` 열 추가. `--line01`/`--line02`, `--btn-b`/`--btn-g`를 한 행씩 나누고 별칭 빈칸 채움 | 토큰 이름만으로는 어디에 쓰는지 알 수 없어 공통 컴포넌트 사용처 기준으로 역할을 정리(사용자 요청) | e5ace07 | soi8511240 |
| 2026-12-02 | `docs/component_token.md` 추가: `docs/components/` 문서 16개의 Props 값을 Props 이름별(size·variant·color·type 등)·컴포넌트별로 수집하고 불일치 항목을 정리. 컴포넌트 문서는 수정하지 않았고, 공식 원본은 당분간 컴포넌트 문서로 둠 | 컴포넌트 Props 값을 공통으로 관리하기 위한 기초 자료(사용자 요청) | 9bb25fd | soi8511240 |
| 2026-12-02 | `docs/component_token.md`를 컴포넌트 토큰 정의 문서로 다시 작성(초안): color·variant·size·shape·기타 토큰의 이름과 공통 의미만 정의하고, 기존 Props 수집 내용과 현재 값 대응은 넣지 않음. 컴포넌트별 작동은 `docs/components/{이름}.md`에서 설명. `AGENTS.md` 5장 SSOT 표에 추가하고 `design_token.md` 6장에 연동 규칙 추가 | Props 값에 공통 의미를 부여해 컴포넌트마다 같은 뜻을 같은 이름으로 쓰기 위해(사용자 요청). 토큰이 바뀌면 함께 갱신해야 하는 문서 | 9bb25fd | soi8511240 |
| 2026-12-02 | `docs/component_token.md`에 각 토큰의 `선택 기준`·`제한` 열과 7장 선택 순서(판단 단계·기본값·우선순위·짝 규칙·정할 수 없을 때) 추가(초안) | 의미만으로는 AI가 상황마다 다른 토큰을 고를 수 있어, 같은 상황에서 같은 결과가 나오도록 판단 기준을 문서화(사용자 요청) | 9bb25fd | soi8511240 |
