# Popover

> 파일: `src/components/ui/Popover/Popover.tsx` (+ `Popover.variants.ts`, `Popover.module.scss`) · 가이드: `/guide/popover` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-02). 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import {
  Popover, PopoverTrigger, PopoverContent, PopoverClose, PopoverAnchor,
  PopoverHeader, PopoverTitle, PopoverDescription,
  POPOVER_PLACEMENTS,
} from "@/components/ui";
import type { PopoverPlacement } from "@/components/ui";
```

Radix Popover 기반입니다. 트리거를 누르면 옆에 뜨는 작은 패널입니다. `SelectMultiple`도 이 컴포넌트로 만들어져 있습니다. (`docs/components/Select.md`)

## Props

**`Popover`** (Radix `Popover.Root` 속성)

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `open` + `onOpenChange` | `boolean` / 함수 | — | 바깥 상태로 열고 닫을 때 |
| `defaultOpen` | `boolean` | `false` | 비제어형 처음 열림 |
| `modal` | `boolean` | `false` | `true`면 열린 동안 바깥 요소와 상호작용을 막고 포커스를 가둠 (Playground에 있음) |

**`PopoverContent`**

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `placement` | `top` · `top-start` · `top-end` · `bottom` · `bottom-start` · `bottom-end` · `left` · `left-start` · `left-end` · `right` · `right-start` · `right-end` | 없음 | 트리거 기준 방향·정렬을 한 번에 지정. **있으면 `side`·`align`보다 우선** |
| `side` · `align` | `top`·`right`·`bottom`·`left` / `start`·`center`·`end` | `bottom` · `center` | `placement`가 없을 때만 씀 |
| `sideOffset` | `number` | `4` | 트리거와의 간격(px) |
| `size` | `sm` · `md` · `lg` | `md` | 폭·안쪽 여백·글자 크기 (아래 표) |
| `variant` | `default` | `default` | 모양 (지금은 하나뿐) |
| `container` | `Element` · 셀렉터 문자열(`"#id"`) | 없음 | **없으면 Portal을 쓰지 않고 `PopoverTrigger` 바로 다음에 DOM이 붙습니다.** 넘기면 그 요소 안으로 Portal |

| `size` | 폭 | 안쪽 여백 | 글자 |
| --- | --- | --- | --- |
| `sm` | 16rem | 12 | 13px |
| `md` | 18rem | 16 | 14px |
| `lg` | 20rem | 20 | 15px |

| 조각 | 태그 | 설명 |
| --- | --- | --- |
| `PopoverTrigger` | `<button>` | 여는 버튼. `<Button>`을 쓸 때 `asChild` |
| `PopoverClose` | `<button>` | 누르면 닫힘. `asChild` |
| `PopoverAnchor` | `<div>` | 트리거가 아닌 요소를 위치 기준으로 쓸 때 (가이드 예시 없음) |
| `PopoverHeader` | `<div>` | 제목·설명 묶음 (세로, 간격 4) |
| `PopoverTitle` | `<div>` | 굵은 제목 |
| `PopoverDescription` | `<p>` | 회색 설명 (13px) |

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 기본 | `PopoverTrigger asChild` + `PopoverContent` > `PopoverHeader`(`PopoverTitle` + `PopoverDescription`) + `PopoverClose` | 담보 설명 보기 |
| 위치 | `placement="bottom-start"` 등 | 표 오른쪽 끝 버튼이면 `bottom-end` |
| Portal | `container={document.body}` 또는 `container="#id"` | 스크롤 박스에 잘릴 때 |
| 크기 | `size="sm"` · `"lg"` | |

```tsx
<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">담보 설명</Button>
  </PopoverTrigger>
  <PopoverContent placement="bottom-start">
    <PopoverHeader>
      <PopoverTitle>암진단비</PopoverTitle>
      <PopoverDescription>암으로 처음 진단받으면 가입금액을 지급합니다.</PopoverDescription>
    </PopoverHeader>
    <PopoverClose asChild>
      <Button className="mt-4" size="sm">닫기</Button>
    </PopoverClose>
  </PopoverContent>
</Popover>
```

## 접근성

- Radix가 트리거의 `aria-expanded`·`aria-controls`, 패널의 `role="dialog"`, `Esc`·바깥 클릭으로 닫기, 닫힌 뒤 트리거로 포커스 돌려주기를 처리합니다.
- 트리거는 누를 수 있는 요소(`<Button>` + `asChild`)를 씁니다. 아이콘만 있는 트리거에는 `aria-label`을 붙입니다. (`AGENTS.md` 4.1)
- `PopoverTitle`은 `<div>`라 패널 이름으로 연결되지 않습니다. (알려진 제약)

## 하면 안 되는 것

- `className`으로 패널 폭·여백·테두리·그림자·글자 크기 바꾸기 → `size`를 쓰거나 새 size·variant를 추가합니다.
    - 허용: 패널 안 묶음의 배치(`mt-4`, `flex gap-2`)
- `placement`와 `side`·`align`을 함께 넘기기 → `placement`만 적용됩니다.

## 알려진 제약

- `container`가 없으면 트리거 바로 다음에 붙기 때문에, 부모의 `overflow`·`z-index`(쌓임 맥락)에 따라 가려질 수 있습니다. 이때 `container`를 넘깁니다.
- `container`에 셀렉터 문자열을 넘겼는데 그 요소가 아직 없으면 경고 없이 Portal 없이 그려집니다.
- `PopoverTitle`의 타입은 `<h2>` 속성이지만 실제로는 `<div>`를 그립니다. 패널에 `aria-labelledby`가 자동으로 붙지 않습니다.
- `variant`는 `default` 하나뿐이고 전용 스타일이 없습니다.
- `DatePicker`는 이 컴포넌트가 아니라 Radix Popover를 직접 씁니다.
