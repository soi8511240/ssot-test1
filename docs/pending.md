# 보류 목록

> 사용자가 "나중에 하자"고 미룬 **결정**과 **작업(할 일)**을 적습니다.
> AI가 몰라서 아직 묻지 않은 것은 보류가 아닙니다. 먼저 질문하고(`AGENTS.md` 6장 4번), 사용자가 미루면 여기에 적습니다.

- AI는 보류를 스스로 정하지 않고, `지금 처리`대로 진행합니다.
- 작업 대상에 걸린 보류가 있으면 작업을 시작할 때 알립니다.
- 결정되면 해당 문서에 반영하고, 작업은 마치면, 이 표에서 행을 지운 뒤 기록합니다. (`AGENTS.md` 5장)
- 표는 **영향도가 높은 것부터** 둡니다. 행을 추가하거나 고칠 때마다 영향도를 매기고 순서에 맞는 자리에 넣습니다(같은 영향도 안에서는 먼저 다시 볼 것을 위로). 번호는 바꾸지 않습니다.
    - `상`: 현재·다음 프로젝트 단계 전환을 막거나, 프로젝트 전체·모든 화면의 기준이 걸림
    - `중`: 여러 컴포넌트·화면에 걸치지만 지금 작업을 막지 않음
    - `하`: 문서 한 곳의 표현, 예시, 사용자가 직접 처리하기로 한 것, 검수에서 제외한 기준

| 번호 | 영향도 | 대상 | 미룬 결정·작업 | 지금 처리 | 다시 볼 때 |
| --- | --- | --- | --- | --- | --- |
| P4 | 상 | 프로젝트 전체 | `docs/requirements.md` 1·2장의 목표, 에셋 제공 방식, 시안 전달 방식, 기존 사이트, 레퍼런스 | 빈칸 `{…}` | 기획·디자인 정보를 받을 때 |
| P12 | 상 | `docs/phase.md` 5.1 1단계 완료 조건 | 확정 대상 8개 문서 밖에 있는 A 항목(`docs/design_token.md`의 토큰 이름, `docs/design.md`의 앱 구조)을 1단계 완료 조건에 넣을지 | 반영 여부만 확인하고 확정은 요구하지 않음 | 1단계 완료를 점검할 때 |
| P1 | 상 | `docs/phase.md` 5.1 | 완료 조건을 재는 기준 (A 항목 목록, 4단계 "90%"의 분모, 두 단계 승격, 7단계 잠금을 누가 푸는지) | 문장 그대로 둠 | 2단계로 넘어가기 전 |
| P13 | 상 | `docs/stack.md` 13장 | 반응형 기준 폭(Tablet 768~1023, Desktop 1024+)은 B 분류(환경 의존) 값 | 지금 값 그대로 | 디자인 원본이 올 때 |
| P19 | 상 | `docs/design_token.md` 1장, 다크모드 검수(`AGENTS.md` 7.2) | 다크모드 색 값. Figma 변수에 Light 모드만 있어 다크 값을 두지 않음 | `.dark` 값 없음. 가이드 다크모드 스위치를 켜도 색이 바뀌지 않고, 7.2 다크모드 검수는 해당 없음 | Figma에 Dark 모드가 생길 때 |
| P17 | 중 | 공통 컴포넌트 (Button·Input·Select·DatePicker·Table 외) | 남은 컴포넌트의 글자 굵기 500·600을 400·700으로, px 글자 크기를 텍스트 스타일 토큰으로 바꾸기 | 그대로 둠 (이번에는 Figma에 있는 5개만) | 해당 컴포넌트를 Figma와 맞출 때 |
| P9 | 중 | 공통 컴포넌트 (Pagination) | `lucide-react` 아이콘을 `src/assets/icons/`로 바꿀지 | `lucide-react` 그대로 | 디자인 원본 아이콘이 올 때 |
| P23 | 중 | `docs/design_token.md` 1장, `Chart` (`ChartPie` `colors`, `series` `color`) | 차트 색 토큰. Figma에 차트 색은 `--color-status-success-chart` 하나뿐이라 여러 항목을 구분할 색이 없음 (안: `--color-chart-1`~`5` 추가) | 상태 토큰을 빌려 씀: `status-info-base`·`status-success-chart`·`status-warning-base`·`status-danger-base`·`icon-subtle` (2026-12-13 사용자 결정). 비교 샘플(`sampleChartChartjs`·`D3`·`Echarts`·`Visx`, `chartLibraryData.ts`)의 hex는 그대로 | 차트 색이 디자인에서 정해질 때 |
| P18 | 중 | `docs/stack.md` 4장 `className` 사용 범위, `docs/render-lint.md` 1.1·4장 | 페이지의 `style` 속성 사용 범위를 규칙에 넣을지. 지금 규칙은 `className`만 다뤄서, `style`로 공통 컴포넌트의 색·크기를 덮거나 간격 `2`·`4`·`6` 밖의 값을 써도 문구상 걸리지 않음(`AGENTS.md` 4.2 "스타일 덮어쓰기" 원칙으로만 막힘). 사례: 템플릿 예시 페이지의 `CardTitle` 글자 크기·굵기 덮기(`dashboard.tsx`), `gap: 20`·`12`·`6`(`home.tsx`·`login.tsx`·`dashboard.tsx`) | 문구 그대로 둠. 템플릿 예시 페이지도 그대로 둠 | 페이지 우회 자동 검사를 만들 때, 늦어도 3단계 파일럿 전 |
| P24 | 중 | `docs/component_token.md`(동작·상태 Props), `docs/stack.md` 4장(코딩 스타일) | 동작·상태 Props 이름 규칙(`value`·`defaultValue`·`onValueChange` 묶음, `on`+동사 콜백, `xxxLabel` 접근성 문구, `leading`·`actions` 끼울 자리)과 코딩 스타일(`data-slot` 이름, 깊은 경로 import 금지, 폴더 `index.ts` 타입 export)을 문서로 정할지 | 규칙 없음. 컴포넌트마다 지금 모양 그대로 (2026-12-13 사용자 결정: 필요가 생기면 그때 정함) | 레이아웃 등 기능·상태가 많이 들어가는 컴포넌트를 개발할 때 |
| P2 | 중 | `docs/phase.md` 5.1 4단계 | "모든 공통 컴포넌트 `확정`"에 쓰지 않는 템플릿 컴포넌트도 넣을지 | 전부 포함으로 읽힘 | 3단계 파일럿이 끝날 때 |
| P14 | 중 | 프로젝트 전체 | 마무리 전체 점검: 반응형 점검(768px / 1024px), 다크모드 점검, 접근성 점검(`alt`, 키보드 포커스), 하드코딩된 색상을 토큰으로 정리, `console.log` 제거·린트 확인(`npm run lint`), 빌드 최종 확인(`npm run build`), 문서와 실제 코드가 일치하는지 확인(requirements, design 업데이트), `publishing.ts`의 목록·경로·상태가 실제 라우트·`docs/pub.ia.md`와 일치하는지 확인 | 작업마다 `AGENTS.md` 7장 검사만 함 | 5단계 안정화 |
| P6 | 중 | `docs/render-lint.md` 5장 | 아직 검사하지 않는 접근성 기준 7개를 검사 항목에 넣을지 | 검사하지 않음 | 첫 페이지 화면 검수 때 |
| P25 | 하 | `temp/offline-deps/` (오프라인 설치 자료) | 패키지 매니저를 npm으로 바꾼 뒤 오프라인 PC 설치 방법. 지금 자료(패키지 목록·tarball·zip)는 pnpm 스토어 기준으로 만든 것 | 손대지 않음. README의 pnpm 오프라인 안내는 지움 | 오프라인 PC에 설치해야 할 때 |
| P20 | 하 | a2ui 데모 카탈로그 (`DateTimeInput` 매핑) | a2ui `DateTimeInput`의 시간 입력(`enableTime`) 지원. 공통 컴포넌트에 시간 입력이 없고 Figma 디자인도 없음 | 날짜만 지원(DatePicker로 매핑), 시간 입력은 그리지 않음 (2026-12-07 사용자 결정) | 시간 입력 디자인이 생기거나 데모에 필요할 때 |
| P21 | 하 | a2ui 전용 `Image` (`docs/components/Image.md`) | `size` 6종(`icon`·`avatar`·`sm`·`md`·`lg`·`header`)의 수치. 디자인 요청서(`docs/personal/a2ui-component-request.md`)의 수치가 아직 오지 않음 | 임시 수치: icon 24·avatar 40(원형)·sm 80·md 160·lg 240px, header 폭 100% (2026-12-11 사용자 결정) | 디자인 수치가 올 때 |
| P22 | 하 | a2ui 전용 `Row`·`Column`·`List` | 항목 간격 `gap` Prop. a2ui 스키마에 간격 값이 없고, 간격 규칙(2·4·6 ↔ Figma 12단계)이 아직 정해지지 않음 | 12px(`--spacing-12`) 고정, Prop 없음 (2026-12-11 사용자 결정) | 간격 규칙이 정해질 때 |
| P3 | 하 | `AGENTS.md` 5.1 | 전역 규칙의 예외 제도를 둘지 (초안: `temp_agent5.1.md`) | 예외 제도 없음 | 첫 예외가 필요할 때 |
| P8 | 하 | `docs/design_token.md` | 라이트모드 Button 글자 대비 미달 5개 조합(기준 4.5:1). 원인이 `--primary`·`--font-g`·`--gradient` 토큰이라 토큰 변경이 필요 | 지금 토큰 그대로 | 디자인 원본 색이 올 때 |
| P7 | 하 | `docs/render-lint.md` | 가이드 셸(`GuideQuickMenu` 바로가기 메뉴)이 본문을 가리는 것을 예외로 어떻게 적을지 | 문제로 보지 않음 (2026-12-01 사용자 판단) | 다음 render-lint 수정 때 |
| P15 | 하 | `/guide/base` 예시 코드 | 글꼴을 NanumSquare Neo로 바꾼 뒤 남은 Pretendard 언급 정리: `sampleBase.tsx` 예시 `font-family: "Pretendard"` | 그대로 둠. AI는 손대지 않음 (사용자가 직접 처리, 2026-12-04) | 쓰지 않는 것이 확정되면 사용자가 지움 |
