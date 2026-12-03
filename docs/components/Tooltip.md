# Tooltip

> 파일: `src/components/ui/Tooltip/Tooltip.tsx` (+ `Tooltip.variants.ts`, `Tooltip.module.scss`) · 가이드: `/guide/tooltip` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-02). 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui";
```

Radix Tooltip 기반입니다. 기본은 포인터를 올리거나 키보드 포커스가 가면 열리고, `clickMode`를 켜면 눌러서 열고 닫습니다.

- **`TooltipProvider`로 반드시 감쌉니다.** 앱 전체에 걸린 Provider가 없어서, 빠지면 Radix 오류로 화면이 그려지지 않습니다. 여러 툴팁은 Provider 하나로 함께 감쌀 수 있습니다. (가이드 "전역 TooltipProvider 사용")
- `Chart`의 `Tooltip`은 recharts 툴팁으로, 이 컴포넌트와 다릅니다.

## Props

**`TooltipProvider`**

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `delayDuration` | `number`(ms) | `100` | 열리기까지 시간 (안쪽 툴팁 공통) |
| `delay` | `default` · `fast` · `slow` | `default` | 바깥 `<div>`에 `delay-0`/`delay-300` 클래스를 붙임. **열리는 시간에는 영향이 없습니다** (알려진 제약) |
| `className` | | | Provider를 감싸는 `<div>`에 붙음 |

**`Tooltip`** (Radix `Tooltip.Root` 속성 + 아래)

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `open` + `onOpenChange` | `boolean` / 함수 | — | 바깥 상태로 열고 닫을 때 |
| `defaultOpen` | `boolean` | `false` | 처음부터 열림 |
| `delayDuration` | `number`(ms) | `100` | 이 툴팁만 열리는 시간 지정. `clickMode`에서는 쓰지 않음 |
| `clickMode` | `boolean` | `false` | 포인터를 올려도 열리지 않고, 트리거를 누르거나 `Enter`·`Space`로 열고 닫음. 바깥 클릭·`Esc`로 닫힘 |

**`TooltipContent`**

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `variant` | `default` · `light` · `dark` · `warning` · `error` · `success` · `info` | `default` | 색 (아래 표) |
| `size` | `sm` · `md` · `lg` | `md` | 안쪽 여백·글자 크기 (아래 표) |
| `arrow` | `boolean` | `false` | 화살표 표시 |
| `side` · `align` | Radix 값 | `top` · `center` | 뜨는 방향 (Radix 기본) |
| `sideOffset` | `number` | `8` | 트리거와의 간격(px) |
| `portal` | `boolean` | `true` | `false`면 Portal 없이 트리거 근처 DOM에 그림 |
| `container` | `HTMLElement` · `ref` | 없음 | `portal`이 `true`일 때 이 요소 안으로 Portal (없으면 `document.body`) |
| `showCloseButton` | `boolean` | `false` | 오른쪽 위 닫기(×) 버튼. `clickMode`면 누를 때 닫힘 |
| `onClose` | `() => void` | 없음 | 닫기(×)를 눌렀을 때 |

| `variant` | 배경 / 글자 |
| --- | --- |
| `default` | 흰 배경(`--bg-base`) / 검정 글자, 그림자 |
| `light` | `default` + 회색 테두리(`--line02`) |
| `dark` · `info` | 검정(`--font-b`) / 흰 글자 (두 값의 모양이 같음) |
| `warning` | 노랑(`--yellow`) / 흰 글자 |
| `error` | 빨강(`--red`) / 흰 글자 |
| `success` | 주컬러(`--primary`) / 흰 글자 |

| `size` | 안쪽 여백 | 글자 | 모서리 |
| --- | --- | --- | --- |
| `sm` | 8 × 12 | 12px | 6 |
| `md` | 12 × 16 | 14px | 8 |
| `lg` | 16 × 20 | 16px | 10 |

- 글자는 한 줄로 표시됩니다(`white-space: nowrap`). 줄을 나누려면 안에 `<p>`를 여러 개 둡니다.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 기본 | `TooltipProvider` > `Tooltip` > `TooltipTrigger asChild` + `TooltipContent` | 아이콘 버튼 이름 보충 |
| 색 | `variant="light"` · `"dark"` · `"error"` · `"success"` 등 | |
| 크기 · 화살표 | `size="sm"` · `"lg"` / `arrow` | |
| 여러 줄 내용 | `TooltipContent` 안에 제목·목록 등 | 담보 보장 내용 요약 |
| 여러 툴팁 | `TooltipProvider` 하나 안에 `Tooltip` 여러 개 | |
| Portal 위치 | `portal={false}` / `container={ref}` | |
| 클릭 모드 | `Tooltip clickMode` (+ `defaultOpen`, `showCloseButton`) | 용어 설명 열어 두기 |

```tsx
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="ghost" iconSize="sm" aria-label="보험료 산출 기준">
        <Icon name="error-warning" aria-hidden />
      </Button>
    </TooltipTrigger>
    <TooltipContent arrow>
      <p>가입 나이·성별·직업 등급 기준입니다.</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>
```

## 접근성

- 기본 모드: Radix가 트리거에 포커스가 가면 열고, `Esc`로 닫고, 열린 동안 트리거에 `aria-describedby`로 툴팁 글자를 연결합니다.
- `clickMode`: 트리거에서 `Enter`·`Space`로 열고 닫습니다.
- 트리거는 키보드로 갈 수 있는 요소(`<Button>` + `asChild`)를 씁니다. `<span>`·`<div>`를 트리거로 쓰면 포커스가 가지 않아 키보드·화면낭독기 사용자는 툴팁을 볼 수 없습니다. (가이드 "다양한 트리거 요소"에는 있음)
- 아이콘만 있는 트리거에는 `aria-label`을 붙입니다. 툴팁 글자는 이름이 아니라 설명으로 연결됩니다. (`AGENTS.md` 4.1)
- 트리거 포커스 표시: `:focus-visible`에 주컬러 2px 테두리.

## 하면 안 되는 것

- `className`으로 툴팁 배경·글자색·여백·모서리 바꾸기 → `variant`·`size`를 쓰거나 새 variant를 추가합니다.
    - 허용: 안쪽 묶음의 배치(`mt-1`, `flex gap-2`)
- `TooltipProvider` 없이 `Tooltip` 쓰기 → 화면이 그려지지 않습니다.
- `delay`로 열리는 속도를 바꾸려 하기 → `delayDuration`을 씁니다.

## 알려진 제약

- `TooltipProvider`가 `<div>`로 감싸므로, 글자 줄 안(inline)에 두면 줄이 바뀝니다.
- `TooltipProvider`의 `delay`는 열리는 시간과 관계없는 Tailwind `transition-delay` 클래스만 붙입니다. `default`와 `fast`는 같은 값(`delay-0`)입니다.
- `variant`의 `dark`와 `info`는 모양이 같습니다. `warning`(노랑 배경 + 흰 글자)은 글자 대비가 낮을 수 있습니다.
- 닫기(×) 버튼 이름이 영어(`aria-label="Close tooltip"`)입니다.
- 툴팁 안 닫기 버튼(`showCloseButton`)이 화면낭독기·키보드로 쓸 수 있는지 확인되지 않았습니다. (툴팁은 누를 수 있는 내용을 담는 용도가 아님)
- `TooltipContentProps`에 `showArrow`가 있지만 쓰이지 않습니다. 화살표는 `arrow`로 켭니다.
- 터치 화면에서는 포인터 올리기가 없어 기본 모드 툴팁이 열리지 않을 수 있습니다.
