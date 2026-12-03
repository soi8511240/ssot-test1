# Loading

> 파일: `src/components/ui/Loading/Loading.tsx` (+ `Loading.module.css`) · 가이드: `/guide/loading` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-02). 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { Loading, LoadingIndicator } from "@/components/ui";
import type { LoadingProps, LoadingIndicatorProps } from "@/components/ui";
```

어두운 배경 위에 스피너와 문구를 띄우는 로딩 표시입니다. `fullscreen` 하나로 두 가지 모양을 나눕니다.

| 모양 | `fullscreen` | 가리는 범위 | `loading`이 `false`일 때 |
| --- | --- | --- | --- |
| 전체 화면 | `true` (기본) | 화면 전체 (`position: fixed`, `z-index: 9999`) | 아무것도 그리지 않음 |
| 영역 | `false` | `children` 영역만 (`position: absolute`, `z-index: 10`) | `children`만 그림 |

## Props

**`Loading`** (`<div>` 속성 + 아래)

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `loading` | `boolean` | `false` | 로딩 표시 여부 |
| `fullscreen` | `boolean` | `true` | 전체 화면 / 영역 |
| `label` | `string` | `"로딩 중"` | 스피너 옆 문구 |
| `size` | `sm`(14) · `md`(18) · `lg`(22) | `md` | 스피너 지름(px). 문구 크기·상자 크기는 같음 |
| `children` | `ReactNode` | | **`fullscreen={false}`일 때만** 그려짐 |
| `className` | `string` | | 전체 화면: 오버레이에 붙음 / 영역: 바깥 `<div>`에 붙음 |
| `overlayClassName` | `string` | | 영역 모양의 오버레이에 붙음 |
| 그 외 | `id` 등 `<div>` 속성 | | 전체 화면: 오버레이 / 영역: 바깥 `<div>`에 전달 |

**`LoadingIndicator`** (스피너 + 문구 상자만. 오버레이 없음)

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `label` | `string` | `"로딩 중"` | 문구 |
| `size` | `sm` · `md` · `lg` | `md` | 스피너 지름 |
| `className` | `string` | | 상자에 붙음 |

- `LoadingIndicator`는 가이드 예시가 없습니다.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 전체 화면 | `<Loading loading={…} label="…" />` (children 없이) | 보험료 계산 중 |
| 영역 | `<Loading fullscreen={false} loading={…} label="…">카드·목록</Loading>` | 설계 고객 목록 불러오는 중 |
| 크기 | `size="sm"` · `"lg"` (Playground) | |

```tsx
const [loading, setLoading] = useState(false);

<Loading fullscreen={false} loading={loading} label="목록 불러오는 중...">
  <div className="rounded-xl border border-line02 bg-base p-4">{/* 목록 */}</div>
</Loading>
```

- 전체 화면 모양은 페이지 어디에 두어도 화면 전체를 가립니다. 영역 모양은 가릴 내용을 `children`으로 감쌉니다.
- 영역 오버레이의 모서리는 바깥 `<div>`를 따릅니다(`border-radius: inherit`). `children` 안쪽 카드의 둥근 모서리는 따르지 않습니다.

## 접근성

- 오버레이에 `role="status"`, `aria-live="polite"`가 붙어 있어 화면낭독기가 `label` 문구를 읽습니다. `label`은 "로딩 중"보다 "보험료 계산 중"처럼 무엇을 기다리는지 씁니다.
- 전체 화면 모양은 오버레이에 `aria-busy="true"`, 영역 모양은 바깥 `<div>`에 `aria-busy={loading}`이 붙습니다.
- 오버레이는 마우스 클릭만 막습니다. 키보드 포커스는 가려진 뒤쪽 버튼·입력칸으로 그대로 이동합니다. (아래 알려진 제약)

## 하면 안 되는 것

- `className`·`overlayClassName`으로 오버레이 배경색·스피너 색·상자 모양 바꾸기 → 새 variant가 필요하면 먼저 확인합니다.
    - 허용: 영역 모양 바깥 `<div>`의 배치(`w-full`, `mt-4`)
- 기본값(`fullscreen={true}`)인 채로 `children` 넘기기 → `children`이 그려지지 않습니다. 영역을 가리려면 `fullscreen={false}`를 함께 씁니다.
- `loading`을 `true`로 둔 채 남기기 → 전체 화면 모양은 화면 전체를 막습니다. 작업이 끝나면 `false`로 돌립니다.

## 알려진 제약

- 색이 디자인 토큰이 아닌 고정값입니다. (오버레이 `rgba(15, 23, 42, …)`, 상자 `rgba(17, 24, 39, 0.86)`, 글자·스피너 `#ffffff`) 다크모드에서도 바뀌지 않습니다.
- `size`(`sm`·`md`·`lg`)는 스피너 지름이고, `docs/component_token.md` 4장 size(높이 32·40·48)와 뜻이 다릅니다.
- 오버레이가 뒤쪽 내용의 키보드 포커스를 막지 않습니다(`inert` 없음). 전체 화면 모양도 포커스를 오버레이로 옮기지 않습니다.
- 전체 화면 모양은 `loading`이 `true`가 되는 순간 `role="status"` 영역이 문구와 함께 새로 생깁니다. 화면낭독기에 따라 처음 문구를 읽지 않을 수 있습니다.
- 스피너 회전은 `prefers-reduced-motion`(움직임 줄이기 설정)을 따르지 않습니다.
