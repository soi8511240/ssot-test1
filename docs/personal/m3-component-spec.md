# 컴포넌트 명세 (Material 3 기준)

> 2026-12-07 · 디자인팀 요청용
> 원본 문서: [컴포넌트 명세 (Material 3 기준)](https://claude.ai/artifact/7EUtcyEPFJtbJHztfMG6Xs)

Material 3(M3 Expressive 포함) 컴포넌트 전체 목록입니다. 컴포넌트마다 M3가 정한 variant와 옵션을 M3 이름 그대로 적었습니다. 크기·간격 같은 수치는 디자인팀이 정합니다. "권장 안 함"은 M3 Expressive에서 다른 컴포넌트로 대체된 것입니다.

## 버튼 (Buttons)

| 컴포넌트 | variant | 옵션 | 비고 |
| --- | --- | --- | --- |
| Buttons | default · toggle | color: elevated · filled · tonal · outlined · text / size: XS · S · M · L · XL / shape: round · square / 앞쪽 아이콘 | |
| Icon buttons | default · toggle | color: standard · filled · tonal · outlined / size: XS · S · M · L · XL / width: narrow · default · wide / shape: round · square | |
| Button groups | standard · connected | size: XS · S · M · L · XL / shape: round · square / 선택: single-select · multi-select · selection-required | |
| Split buttons | — | size: XS · S · M · L · XL / color: elevated · filled · tonal · outlined | 버튼 + 메뉴 아이콘 버튼 |
| FABs | FAB · medium FAB · large FAB | color: primary · secondary · tertiary · primary container · secondary container · tertiary container | small FAB 권장 안 함 |
| Extended FABs | small · medium · large | color: FAB와 같음 | baseline extended FAB 권장 안 함 |
| FAB menu | — | color: primary · secondary · tertiary / 항목 2~6개 | |
| Segmented buttons | single-select · multi-select | 아이콘 · 글자 · 둘 다 | 권장 안 함 → connected button group |

## 날짜·시간 선택 (Date & time pickers)

| 컴포넌트 | variant | 옵션 | 비고 |
| --- | --- | --- | --- |
| Date pickers | docked · modal · modal input | 날짜 하나 · 기간 | |
| Time pickers | dial · input · scroll | 12시간 · 24시간 / 가로 · 세로 | |

## 로딩·진행 (Loading & progress)

| 컴포넌트 | variant | 옵션 | 비고 |
| --- | --- | --- | --- |
| Loading indicator | 기본 · contained | — | 짧은 대기(5초 안쪽), 당겨서 새로고침 |
| Progress indicators | linear · circular | determinate · indeterminate / 두께 / wavy(물결) | |

## 내비게이션 (Navigation)

| 컴포넌트 | variant | 옵션 | 비고 |
| --- | --- | --- | --- |
| Navigation bar | flexible | 가로 항목(중간 화면) / 항목 3~5개 | baseline 권장 안 함 |
| Navigation rail | collapsed · expanded | expanded: modal · non-modal / 항목 3~7개 + FAB(선택) | baseline 권장 안 함 |
| Navigation drawer | standard · modal | — | 권장 안 함 → expanded navigation rail |

## 시트 (Sheets)

| 컴포넌트 | variant | 옵션 | 비고 |
| --- | --- | --- | --- |
| Bottom sheets | standard · modal | 끌어내리는 손잡이(선택) | |
| Side sheets | standard · modal | 뒤로 가기 아이콘(선택) | |

## 그 밖의 컴포넌트 (All other components)

| 컴포넌트 | variant | 옵션 | 비고 |
| --- | --- | --- | --- |
| App bars | search app bar · small · medium flexible · large flexible | 제목 왼쪽 · 가운데 정렬 / 부제목 | medium · large app bar 권장 안 함 |
| Badges | small · large | 글자 · 숫자(최대 4자) | |
| Cards | elevated · filled · outlined | — | |
| Carousel | multi-browse · uncontained · uncontained multi-aspect ratio · hero · center-aligned hero · full-screen | 시작 정렬 · 가운데 정렬 | |
| Checkbox | — | unselected · selected · indeterminate / 각각 error | |
| Chips | assist · filter · input · suggestion | elevated(선택) | |
| Dialogs | basic · full-screen | — | |
| Divider | — | 가로 · 세로 | |
| Lists | expressive · baseline | style: standard · segmented / 선택 강조 | expressive 권장 |
| Menus | vertical · baseline | color: standard · vibrant / 구분선 · 간격 · 하위 메뉴 | vertical 권장 |
| Radio button | — | selected · unselected | |
| Search | — | style: contained · divided / 추천 검색어 · 결과 목록 | contained 권장 |
| Sliders | standard · centered · range | size: XS · S · M · L · XL / 가로 · 세로 / stops / inset icon(standard만) | |
| Snackbar | — | 자동으로 사라짐 · 사용자가 닫을 때까지 유지 | |
| Switch | — | on · off / 손잡이 안 아이콘(선택) | |
| Tabs | primary · secondary | 가로 스크롤 | |
| Text fields | filled · outlined | 빈 칸 · 입력됨 · error | |
| Toolbars | docked · floating | color: vibrant(강조) | bottom app bar 권장 안 함 → docked toolbar |
| Tooltips | plain · rich | rich: 제목 · 링크 · 버튼(선택) | |

## 상호작용 상태 (States)

모든 컴포넌트에 같은 방식으로 적용합니다. 상태는 겹칠 수 있습니다(예: 선택 + hover).

| 상태 | 뜻 |
| --- | --- |
| enabled | 누를 수 있는 기본 상태 |
| disabled | 누를 수 없는 상태 |
| hover | 마우스를 올린 상태 |
| focused | 키보드 등으로 고른 상태 |
| pressed | 누른 상태 |
| dragged | 누른 채 움직이는 상태 |
