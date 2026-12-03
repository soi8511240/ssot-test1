# Swiper

> 파일: `src/components/ui/SwiperCustom/SwiperCustom.tsx` (+ `SwiperCustom.module.css`, `swiperImports.ts`) · 가이드: `/guide/swiper` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-02). 규칙: `docs/stack.md` 4장 className 사용 범위, 7장 슬라이드

```tsx
import {
  Swiper, SwiperSlide,
  Navigation, SwiperPagination, Scrollbar, Autoplay, Keyboard,
  useSwiper, useSwiperSlide,
} from "@/components/ui";
import type { SwiperInstance, SwiperProps, SwiperRef, SwiperSlideProps } from "@/components/ui";
```

`swiper` 패키지(12.x)의 `swiper/react`를 감싼 컴포넌트입니다. 폴더 이름은 `SwiperCustom`, 내보내는 이름은 `Swiper`입니다.

- `swiper` 패키지는 `swiperImports.ts`에서만 직접 불러옵니다. 페이지는 `@/components/ui`에서만 가져옵니다.
- `Swiper`는 `swiper/react`의 `Swiper`에 바깥 클래스(`width: 100%`, `min-width: 0`)만 더하고, 나머지 속성은 그대로 전달합니다. `ref`는 `SwiperRef`입니다.
- `SwiperSlide`는 `box-sizing: border-box`만 더합니다.
- Swiper 기본 CSS(core·navigation·pagination·scrollbar)는 이 컴포넌트를 불러올 때 함께 불러옵니다.

## Props

variant·size가 없습니다. Props는 `swiper/react`의 `SwiperProps`·`SwiperSlideProps`를 그대로 씁니다. 아래는 가이드에서 쓰는 것만 적습니다.

| Props (`Swiper`) | 값 | 기본값 (Swiper) | 설명 |
| --- | --- | --- | --- |
| `modules` | `[Navigation, SwiperPagination, …]` | 없음 | 쓸 모듈. 아래 옵션은 해당 모듈을 넣어야 동작 |
| `navigation` | `boolean` | `false` | 이전/다음 버튼 (`Navigation` 모듈) |
| `pagination` | `{ clickable: true }` | 없음 | 아래 점 페이지네이션 (`SwiperPagination` 모듈). 가이드는 모두 `clickable: true` |
| `scrollbar` | `{ draggable: true }` | 없음 | 스크롤바 (`Scrollbar` 모듈) |
| `autoplay` | `{ delay, disableOnInteraction: false }` | 없음 | 자동 재생 (`Autoplay` 모듈). 가이드 `delay`: `3000`·`2200` |
| `keyboard` | `{ enabled: true }` | 없음 | 좌우 방향키 이동 (`Keyboard` 모듈) |
| `loop` | `boolean` | `false` | 마지막 다음에 처음으로 이어짐 |
| `slidesPerView` | `number` | `1` | 한 화면에 보이는 슬라이드 수. 소수(`1.2`)면 옆 슬라이드가 살짝 보임 |
| `spaceBetween` | `number` (px) | `0` | 슬라이드 사이 간격. 가이드 값 `0`·`8`·`12`·`16`·`20`·`24` |
| `centeredSlides` | `boolean` | `false` | 활성 슬라이드를 가운데 배치 (`slidesPerView`가 1보다 클 때) |
| `breakpoints` | `{ [폭]: { slidesPerView, spaceBetween } }` | 없음 | 화면 폭별 설정 |
| `autoHeight` | `boolean` | `false` | 활성 슬라이드 높이에 맞춰 높이 조절 |
| `initialSlide` | `number` | `0` | 처음 슬라이드 |
| `onSwiper` | `(swiper: SwiperInstance) => void` | | 인스턴스 받기 (외부 버튼으로 이동할 때) |
| `onSlideChange` | `(swiper: SwiperInstance) => void` | | 슬라이드가 바뀔 때. 현재 위치는 `swiper.realIndex` |
| `onAutoplayStart` / `onAutoplayStop` | `() => void` | | 자동 재생 시작·정지 |
| `onBeforeInit` / `onInit` | `(swiper) => void` | | 버튼·페이지네이션을 바깥 요소에 붙일 때 |
| `className` | `string` | | 바깥 `<div class="swiper">`에 붙음 (배치용) |

| 내보내는 것 | 종류 | 설명 |
| --- | --- | --- |
| `Swiper` · `SwiperSlide` | 컴포넌트 | 슬라이더 · 슬라이드 하나 |
| `Navigation` · `SwiperPagination` · `Scrollbar` · `Autoplay` · `Keyboard` | 모듈 | `modules`에 넣음. `SwiperPagination`은 Swiper의 `Pagination` 모듈 (공통 `Pagination` 컴포넌트와 이름이 겹쳐 바꿈) |
| `useSwiper` · `useSwiperSlide` | 훅 | 슬라이드 안에서 인스턴스·슬라이드 상태 받기 (가이드 예시 없음) |
| `SwiperInstance` · `SwiperProps` · `SwiperRef` · `SwiperSlideProps` | 타입 | |

- 값·현재 위치를 Props로 제어하는 방식(`value`/`onChange`)은 없습니다. 바깥에서 이동하려면 `onSwiper`로 받은 인스턴스의 `slidePrev()`·`slideNext()`·`slideTo(index)`·`slideToLoop(index)`를 씁니다.
- `modules`·`loop` 등은 처음 만들 때만 반영됩니다. 바꿔야 하면 `key`를 바꿔 다시 그립니다. (가이드 Playground)

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 기본형 | `Navigation` + `SwiperPagination` (+ `Scrollbar`), `loop`, `slidesPerView={1}` | 홈 메인 배너 (`/publish/home`) |
| 자동 재생 | `Autoplay` + `autoplay={{ delay: 3000, disableOnInteraction: false }}` | 이벤트·공지 배너 |
| 자동 재생 + 재생/정지 버튼 | 위 + 바깥 버튼에서 `swiper.autoplay.stop()`·`start()`, `onAutoplayStart`·`onAutoplayStop`으로 상태 표시 | |
| 반응형 + 키보드 | `Keyboard` + `keyboard={{ enabled: true }}` + `breakpoints` | 추천 상품 카드 목록 |
| 바깥 버튼 제어 | `onSwiper`로 인스턴스 받기 + 버튼에서 `slidePrev`·`slideNext`·`slideTo`, `onSlideChange`로 현재 번호 표시 | |
| 버튼·페이지네이션 별도 영역 | `onBeforeInit`에서 `navigation.prevEl`·`nextEl`, `pagination.el`에 바깥 요소 연결 + `onInit`에서 `init()`·`update()` | |
| 자동 높이 | `autoHeight` | 슬라이드마다 길이가 다른 안내 문구 |
| 양옆 살짝 보이기 | `slidesPerView={1.2}` + `centeredSlides` + `loop` | |
| 오른쪽만 살짝 보이기 | `slidesPerView={1.2}` (`centeredSlides` 없음) + `loop` | |

```tsx
<div className="w-full min-w-0 overflow-hidden">
  <Swiper
    modules={[Navigation, SwiperPagination]}
    navigation
    pagination={{ clickable: true }}
    loop
    spaceBetween={16}
    slidesPerView={1}
  >
    {banners.map((banner) => (
      <SwiperSlide key={banner.id}>{/* … */}</SwiperSlide>
    ))}
  </Swiper>
</div>
```

- 가이드 예시는 모두 `<div className="w-full min-w-0 overflow-hidden">`로 감쌉니다. flex·grid 안에서 슬라이더가 부모 폭을 넘지 않게 합니다.
- 자동 재생·페이지네이션·이전/다음 버튼은 디자인·요구사항에 있을 때만 넣습니다. (`docs/stack.md` 7장)
- `loop`·`slidesPerView` 3 조합은 슬라이드 수가 부족하면 제대로 돌지 않습니다. 가이드 Playground는 6장을 씁니다.

## 접근성

- 슬라이더 영역에 이름을 붙입니다. 예: `<Swiper aria-label="메인 배너">` (`<div>` 속성이 그대로 전달됨)
- 기본 이전/다음 버튼은 Swiper가 만드는 `<div>`이고, 점 페이지네이션은 `<span>`입니다. 키보드로 갈 수 없고 이름도 없습니다. (A11y 모듈은 내보내지 않음)
    - 키보드로 넘겨야 하면 가이드 "바깥 버튼 제어"처럼 `<button type="button">`을 바깥에 두고 글자(`이전`·`다음`) 또는 `aria-label`을 붙입니다.
- 자동 재생을 쓰면 멈출 수 있는 버튼을 함께 둡니다. 가이드 "자동 재생 + 재생/정지 버튼" 형태이며, 버튼 이름은 상태에 맞게 바꿉니다. (`aria-label="자동재생 정지"` / `"자동재생 시작"`)
- 슬라이드 안 이미지는 의미가 있으면 `alt`를 적고, 장식이면 `alt=""`를 씁니다.

## 하면 안 되는 것

- 슬라이드·캐러셀을 직접 구현하거나 `swiper` 패키지를 페이지에서 직접 불러오기 → `@/components/ui`의 `Swiper`를 씁니다. (`docs/stack.md` 7장)
- `className`·`style`로 슬라이더·버튼·점의 색·크기·모양 바꾸기
    - 허용: 바깥 `className`의 배치(`w-full`, `min-w-0`, `mt-4`), 슬라이드 안 내용의 배치
- 디자인에 없는 자동 재생·페이지네이션·이전/다음 버튼 넣기
- 정지할 방법 없이 자동 재생만 켜기
- 공통 `Pagination`(페이지 번호) 컴포넌트를 슬라이더 점 대신 쓰기 → `SwiperPagination` 모듈을 씁니다.

## 알려진 제약

- variant·size가 없고, 이전/다음 버튼·점의 색은 Swiper 기본 CSS 그대로입니다. (`--swiper-theme-color`를 프로젝트 토큰으로 맞춘 곳이 없음)
- 기본 이전/다음 버튼·점은 키보드·화면낭독기로 쓸 수 없습니다. (위 접근성)
- 클래스 병합에 `cn()`이 아니라 `clsx`를 씁니다.
- 가이드 샘플의 바깥 버튼은 `Button`이 아닌 `<button>`에 직접 클래스를 주고, 재생/정지 아이콘은 `lucide-react`(`Play`, `Square`)입니다. 가이드 샘플은 이번 작업(문서 작성) 범위가 아니라 그대로 둡니다.
- `/publish/home`의 슬라이더는 `style`로 테두리·배경·여백을 줍니다. 페이지는 이번 작업 범위가 아니라 그대로 둡니다.
