# a2ui 컴포넌트 디자인 요청서

Dec 7, 2026 · @종원

디자인 요청은 **공통 컴포넌트 33개**와 **a2ui용 추가 항목**입니다. 컴포넌트마다 props(variant·옵션)만 정리했고, 크기·간격 같은 수치는 디자인팀이 정합니다.

## 요청 배경

a2ui는 Google이 만든 규격입니다. AI 에이전트가 화면 구성을 JSON으로 보내면, 앱은 미리 정해 둔 컴포넌트로 그 화면을 그립니다.

아래 공통 컴포넌트와 a2ui 추가 항목을 디자인해 주세요. 배치만 하는 요소(Row·Column·List)는 디자인이 필요 없어 뺐습니다.

**읽는 법:** 공통 컴포넌트 → a2ui 추가 요청 순서로 보시면 됩니다.

## 공통 컴포넌트 (33개)

| 컴포넌트 | 역할 | props |
| --- | --- | --- |
| Accordion | 접고 펴는 목록 | type `single` · `multiple` |
| AlertDialog | 확인 대화상자 | 확인·취소 버튼(Button), 닫기(×) |
| Button | 동작 버튼 | variant `default` · `outline` · `soft` · `text` · `ghost` / color `default` · `black` · `gray` / size `default` · `md` · `sm` / iconSize `default` · `md` · `sm` / shape `capsule` · `rounded` · `square` / underline |
| Card | 묶음 상자 | 제목 · 설명 · 오른쪽 작은 버튼 · 본문 · 아래 줄 |
| Chart | 차트 | Line · Area · Pie · Radar 등 / 격자선 / 범례 |
| Checkbox | 체크 | variant `default` · `spec` · `btn` / label |
| Chip | 꼬리표 | variant `tint` · `solid` · `stateYes` · `stateNo` · `iconData` / color `blue` · `green` · `yellow` · `red` · `purple` · `gray` |
| Collapsible | 한 영역 접기 | type `single` · `multiple` |
| DatePicker | 날짜 선택 | label / 지우기(×) / 기간(두 칸) / 달력: 오늘 · 선택 · 기간 · 선택 불가 |
| EmptyState | 데이터 없음 | 아이콘 + 문구 |
| Icon | 아이콘 | size `sm` · `md` · `lg` |
| Input | 한 줄 입력 | shape `rounded` · `capsule` / label / 지우기(×) / 앞뒤 붙임(단위 글자 · 버튼) |
| InputStepper | 숫자 증감 | mode `number` · `date` / stepperVariant `plusMinus` · `chevron` |
| Loading | 로딩 표시 | fullscreen / size `sm` · `md` · `lg` |
| Modal | 대화상자 | size `alert` · `small` · `medium` · `large` · `full` / 머리 · 본문 · 버튼 줄 / 닫기(×) |
| PageChangePanel | 레이아웃 전환 | `default` · `twoCol` · `twoCol2` · `threeCol` |
| Pagination | 페이지 이동 | 번호 · 이전 · 다음 / ellipsis |
| Popover | 말풍선 패널 | placement 12방향 / size `sm` · `md` · `lg` / 제목 · 설명 |
| Radio | 하나 선택 | orientation `horizontal` · `vertical` / label |
| ScrollArea | 스크롤 영역 | type `hover` · `auto` · `always` · `scroll` / orientation `vertical` · `horizontal` |
| Select | 목록 선택 | size `default` · `sm` / label / 지우기(×) / 펼친 목록(항목 · 선택 · 비활성) |
| Skeleton | 로딩 자리 | variant `default` · `muted` / rounded `sm` · `md` · `lg` · `full` |
| Slider | 범위 선택 | size `sm` · `md` · `lg` / orientation `horizontal` · `vertical` |
| SortableList | 순서 바꾸기 | 드래그 손잡이 |
| Swiper | 슬라이드 | navigation / 페이지 점 / 스크롤바 |
| Switch | 켜기 · 끄기 | size `default` · `sm` |
| Table | 표 | variant `default` · `sub` / type `horizontal` · `vertical` / 칸 정렬 |
| Tabs | 탭 | variant `default` · `btn` / size `sm` / type `line` / orientation `horizontal` · `vertical` |
| Textarea | 여러 줄 입력 | — |
| TextList | 글머리표 목록 | type `dot` · `star` · `square` · `decimal` · `circled` / size `sm` · `md` · `lg` |
| Toast | 알림 | `success` · `info` · `warning` · `error` · `loading` / 닫기(×) / position |
| Tooltip | 도움말 말풍선 | variant `default` · `light` · `dark` · `warning` · `error` · `success` · `info` / size `sm` · `md` · `lg` / arrow |
| TreeView | 트리 | 펼침 · 접힘 / 체크 / 드래그 |

## a2ui 추가 요청

a2ui 화면에 필요한데 위 공통 컴포넌트에 없는 것입니다. 새 컴포넌트 6개와, 공통 컴포넌트에 더할 것 6가지입니다.

### 새 컴포넌트

| 컴포넌트 | 역할 | props |
| --- | --- | --- |
| Text | 글자 표시 | variant `body` · `caption` / 마크다운 제목 h1\~h5 · 목록 · 굵게 · 링크 |
| Image | 이미지 | variant `icon` · `avatar` · `smallFeature` · `mediumFeature` · `largeFeature` · `header` / fit `contain` · `cover` · `fill` · `none` · `scaleDown` |
| Divider | 구분선 | axis `horizontal` · `vertical` |
| Video | 영상 플레이어 | posterUrl(포스터 이미지) / 재생 · 일시정지 · 탐색 · 소리 컨트롤 |
| AudioPlayer | 오디오 플레이어 | description(설명 글) / 재생 · 일시정지 · 탐색 · 소리 컨트롤 |
| ChoicePicker (칩형) | 눌러서 고르는 칩 | variant `mutuallyExclusive` · `multipleSelection` / displayStyle `chips` |

### 공통 컴포넌트에 더할 것

| 대상 | 더할 props |
| --- | --- |
| Icon | a2ui 아이콘 이름 59개 (아래 아이콘 목록) |
| Input | type 숫자 · 비밀번호(보기 · 숨기기) |
| Radio · Checkbox 묶음 | 묶음 label / filterable(위에 붙는 검색 입력, "검색 결과 없음") |
| DatePicker | 시간 선택 / 날짜 + 시간 |
| Modal | 모바일 바텀시트 |
| Card | 카드 안 카드 |

**뺀 것:** Row · Column · List는 배치만 해서 디자인이 필요 없습니다. Button · Tabs · Slider · CheckBox · TextField는 공통 컴포넌트(Button · Tabs · Slider · Checkbox · Switch · Input · Textarea)로 그립니다.

## a2ui 아이콘 목록 (59개)

에이전트는 아래 이름으로 아이콘을 요청하므로, 이름마다 아이콘이 하나씩 있어야 합니다.

| 분류 | 아이콘 이름 |
| --- | --- |
| 이동·탐색 | home, menu, arrowBack, arrowForward, moreVert, moreHoriz, search, refresh |
| 기본 동작 | add, close, check, edit, delete, send, share, download, upload, print, attachFile, settings |
| 사람·연락 | person, accountCircle, call, phone, mail |
| 상태·알림 | info, help, warning, error, notifications, notificationsOff, visibility, visibilityOff, lock, lockOpen |
| 평가·즐겨찾기 | star, starHalf, starOff, favorite, favoriteOff |
| 미디어 재생 | play, pause, stop, fastForward, rewind, skipNext, skipPrevious, volumeUp, volumeDown, volumeMute, volumeOff |
| 파일·사진 | folder, photo, camera |
| 일정·장소 | calendarToday, event, locationOn |
| 쇼핑·결제 | shoppingCart, payment |

## 모든 컴포넌트 공통 상태

에이전트 화면은 나눠서 도착하고 서버 응답을 기다리는 일이 많아서, 아래 상태가 화면 전체에 필요합니다.

| 상태 | 대상 | 내용 |
| --- | --- | --- |
| 오류 + 오류 문구 | Input · Textarea · Checkbox · Switch · Radio · 선택 칩 · Slider · DatePicker · Select | 입력값 검사에 실패했을 때 표시와 오류 문구 자리 |
| 처리 중 | Button | 누른 뒤 서버 응답을 기다리는 동안 (스피너 등) |
| 로딩 | 화면 전체 · Image · Video · AudioPlayer | 화면이나 미디어가 도착하기 전 (Skeleton · Loading 활용) |
| 실패 · 빈 자리 | 화면 전체 · Image | 연결 실패, 이미지를 불러오지 못했을 때 (EmptyState · Toast 활용) |
| 반응형 | Modal · 화면 전체 | 모바일 바텀시트, 좁은 화면에서 가로 배치가 줄어드는 방식 |

## 디자인팀과 정할 것

- [ ] **수치:** 크기 · 간격 · 모서리 등 모든 수치 (a2ui Image variant 6종의 크기 포함)
- [ ] **아이콘:** 위 59개를 새로 그릴지, Material Symbols 같은 공개 세트를 쓸지
- [ ] **다크모드:** 다크모드를 만들지
