# Skeleton

> 파일: `src/components/ui/Skeleton/Skeleton.tsx` (+ `Skeleton.variants.ts`, `Skeleton.module.scss`) · 가이드: `/guide/skeleton` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-02). 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { Skeleton, skeletonVariants } from "@/components/ui";
import type { SkeletonProps, SkeletonVariantProps } from "@/components/ui";
```

내용을 불러오는 동안 그 자리에 놓는 회색 상자입니다. 천천히 깜빡이는(펄스) 애니메이션이 있습니다. 크기는 정해져 있지 않고, 놓을 자리에 맞춰 높이·너비를 줍니다.

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `variant` | `default` · `muted` | `default` | 배경 톤. `default`: `--bg-box` / `muted`: `--line01`. 테두리는 둘 다 `--line02` |
| `rounded` | `sm`(4) · `md`(6) · `lg`(10) · `full`(원형) | `md` | 모서리(px) |
| `className` | `string` | | **높이·너비(`h-*`, `w-*`)와 배치**만 |
| 그 외 | `<div>` 속성, `ref` | | `<div>`에 전달 |

- 컴포넌트에 `min-w-0 shrink-0`이 이미 붙어 있어 flex 안에서도 높이·너비가 눌리지 않습니다.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 글자 줄 | `className="h-4 w-full"`, 짧은 줄은 `w-3/4` 등 | 상품 설명 문단 |
| 원형 | `rounded="full" className="h-10 w-10"` | 담당자 사진 |
| 다른 톤 | `variant="muted"` | |
| 카드 | 큰 상자(`h-12 w-12 rounded="lg"`) + 글자 줄 + 이미지 자리(`h-32 w-full rounded="lg"`) | 추천 상품 카드 |
| 내용으로 바꾸기 | `loading ? <Skeleton … /> : 실제 내용` | 설계 요약 카드 |

```tsx
{loading ? (
  <div className="flex min-h-[188px] flex-col gap-3">
    <Skeleton className="h-7 w-2/3" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-5/6" />
  </div>
) : (
  <SummaryCard data={data} />
)}
```

- 실제 내용과 같은 줄 높이·최소 높이를 맞춰, 바뀔 때 화면이 덜 흔들리게 합니다. (가이드 "4초 후 스켈레톤 제거")

## 접근성

- `Skeleton`에는 `role`·`aria-*` 속성이 없습니다. 보조기기에는 빈 `<div>`로 전달되고, 로딩 중이라는 사실을 알리지 않습니다.
- 펄스 애니메이션은 `prefers-reduced-motion`(움직임 줄이기 설정)을 따르지 않습니다.

## 하면 안 되는 것

- `className`으로 배경색·테두리·모서리 바꾸기 → `variant`·`rounded`를 쓰거나 새 variant를 추가합니다.
    - 허용: `h-*`, `w-*`, `mt-*` 같은 크기·배치 (가이드 Playground 안내)

## 알려진 제약

- `variant`(`default`·`muted`)·`rounded` 이름이 `docs/component_token.md`에 없습니다. (variant 3장, 모서리는 5장 `shape`)
- `default` variant 클래스(`variantDefault`)는 비어 있습니다. 기본 톤은 `.skeleton`에 있습니다.
- 가이드 "4초 후 스켈레톤 제거" 예시의 `Button`에 `className="h-9 min-w-20 shrink-0 px-4"`로 높이·여백을 덮어쓴 부분이 있습니다. 가이드 샘플은 이번 작업(문서 작성) 범위가 아니라 그대로 둡니다.
