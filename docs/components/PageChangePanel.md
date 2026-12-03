# PageChangePanel

> 파일: `src/components/ui/PageChangePanel/PageChangePanel.tsx` (+ `PageChangePanel.module.css`) · 가이드: `/guide/pagechangepanel` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-02). 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { PageChangePanel, LAYOUTS } from "@/components/ui";
import type { SelectConfig, LayoutType } from "@/components/ui";
```

화면 위에 떠 있는(`position: fixed`) 패널에 라벨 + `Select`를 나란히 두고, 손잡이를 마우스로 끌어 옮길 수 있는 컴포넌트입니다. 같은 화면의 레이아웃·테마처럼 **화면 보기 방식을 바꿔 보는 용도**로 씁니다. (사용처: `/guide/layout`의 레이아웃 전환)

- 패널 안 `Select`는 공통 `Select` + 조각(`SelectTrigger` 기본 크기)으로 그립니다.
- 처음 위치는 `initialPos`, 없으면 화면 가운데 위(위에서 12px)입니다.

## Props

variant·size가 없습니다. `className`·`style` 등 다른 속성은 받지 않습니다.

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `selects` | `SelectConfig[]` | 필수 | 라벨 + Select 묶음 목록. 2개 이상이면 묶음 사이에 세로 구분선 |
| `initialPos` | `{ x: number; y: number }` | 없음 (가운데 위) | 처음 위치(화면 기준 px). **처음 그릴 때만** 적용 |

**`SelectConfig`**

| 속성 | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `label` | `string` | 필수 | Select 왼쪽 글자 |
| `value` | `string` | 필수 | 선택 값 (제어형) |
| `onChange` | `(value: string) => void` | 필수 | 값이 바뀔 때. `Select`의 `onValueChange`로 연결됨 |
| `options` | `{ value: string; label: string }[]` | 필수 | 선택지 |
| `placeholder` | `string` | `"선택"` | 값이 없을 때 글자 |

| 내보내는 것 | 설명 |
| --- | --- |
| `LAYOUTS` | 레이아웃 선택지 상수 (`default` 기본 레이아웃 · `twoCol` 좌우 2분할 · `twoCol2` 상하 2분할 · `threeCol` 3분할) |
| `LayoutType` | `LAYOUTS`의 `value` 타입 |

- 위치는 컴포넌트 안 상태입니다. 바깥에서 위치를 바꾸거나 읽을 수 없습니다. 처음 위치를 다시 적용하려면 `key`를 바꿔 다시 그립니다. (가이드 Playground)

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| Select 1개 | `selects`에 1개 | 레이아웃 전환 (`/guide/layout`) |
| Select 2개 | `selects`에 2개 (구분선으로 나뉨) | 레이아웃 + 테마 |
| 처음 위치 지정 | `initialPos={{ x: 260, y: 160 }}` | 한 화면에 패널이 여러 개일 때 겹치지 않게 |

```tsx
const LAYOUT_OPTIONS = [
  { value: "default", label: "기본 레이아웃" },
  { value: "twoCol", label: "좌우 2분할" },
  { value: "twoCol2", label: "상하 2분할" },
  { value: "threeCol", label: "3분할" },
];
const [layout, setLayout] = useState("default");

<PageChangePanel
  selects={[
    { label: "레이아웃", value: layout, onChange: setLayout, options: LAYOUT_OPTIONS },
  ]}
/>
```

- 옵션 값에 빈 문자열(`""`)을 쓰지 않습니다. (`docs/components/Select.md`)
- 패널은 `z-index: 9999`로 화면 맨 위에 뜹니다. 한 화면에 여러 개를 두면 `initialPos`로 위치를 나눕니다.

## 접근성

- 옮기기는 **마우스 드래그로만** 됩니다. 키보드·터치로는 옮길 수 없습니다. 손잡이(점 6개)는 보조기기에 숨겨져 있습니다(`aria-hidden`).
- 라벨은 `<span>`이라 `SelectTrigger`와 연결되지 않습니다. 화면낭독기는 트리거 이름을 읽지 못합니다. (알려진 제약)
- Select 열기·닫기·방향키 이동·Esc는 `Select`(Radix) 동작을 그대로 씁니다. Tab으로 각 Select에 갈 수 있습니다.

## 하면 안 되는 것

- 페이지 본문의 입력 폼·검색 조건에 쓰기 → 본문 폼은 `Select`·`SelectSimple`을 씁니다. 이 패널은 화면 보기 방식 전환용입니다.
- 패널을 감싸서 색·크기·그림자·모서리 바꾸기 (Props로 `className`을 받지 않음)
- 위치를 바깥 상태로 맞추려고 `initialPos`를 계속 바꾸기 → 처음 그릴 때만 적용됩니다. 필요하면 `key`로 다시 그립니다.

## 알려진 제약

- 라벨이 트리거와 연결되지 않아 트리거에 이름이 없습니다.
- 드래그는 마우스 이벤트(`mousedown`·`mousemove`·`mouseup`)만 씁니다. 터치·키보드로 옮길 수 없고, 화면 밖으로 끌어낼 수도 있습니다(위치 제한 없음).
- 패널 배경·테두리·그림자·글자 크기가 CSS에 값으로 들어 있고(`12px`, `rgba(...)`), 일부 색은 토큰 뒤에 기본값(`#e5e7eb` 등)이 붙어 있습니다. 테마별 모양은 가이드에서 사람이 확인해야 합니다.
- `LAYOUTS`·`LayoutType`은 내보내지만 쓰는 곳이 없습니다. 가이드 샘플(`samplePageChangePanel.tsx`, `sampleLayout.tsx`)은 같은 선택지를 각자 다시 정의합니다.
- 가이드 샘플 Samples 탭은 `text-slate-500` 등 토큰이 아닌 색 클래스를 씁니다. 가이드 샘플은 이번 작업(문서 작성) 범위가 아니라 그대로 둡니다.
