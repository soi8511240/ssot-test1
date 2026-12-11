# Image

> 파일: `src/components/ui/Image/Image.tsx` (+ `Image.module.css`) · 가이드: `/guide/a2ui/image` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-11). **a2ui 전용**: a2ui 기본 카탈로그 `Image`를 그리는 이미지입니다 (`docs/a2ui.md`).

```tsx
import { Image } from "@/components/ui";
```

## Props

`<img>` 속성을 그대로 전달합니다(`width`·`height` 제외, 크기는 `size`로).

| Prop | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `src` | `string` | — | 이미지 주소 |
| `alt` | `string` | **필수** | 대체 텍스트. 장식 이미지는 `""` |
| `size` | `icon` · `avatar` · `sm` · `md` · `lg` · `header` | `md` | 크기 (a2ui `variant` → `size`) |
| `fit` | `contain` · `cover` · `fill` · `none` · `scale-down` | `cover` | CSS `object-fit` (a2ui `scaleDown` → `scale-down`) |

**size 수치 (임시, `docs/pending.md` P21)**

| size | a2ui variant | 크기 |
| --- | --- | --- |
| `icon` | `icon` | 24px |
| `avatar` | `avatar` | 40px, 원형 |
| `sm` | `smallFeature` | 80px |
| `md` | `mediumFeature` | 160px |
| `lg` | `largeFeature` | 240px |
| `header` | `header` | 폭 100%, 높이는 비율대로 |

- `loading="lazy"`, `decoding="async"`가 기본으로 붙습니다.

## 접근성

- `alt`는 필수입니다. 정보 전달 이미지는 내용을, 장식 이미지는 `alt=""`를 줍니다 (`AGENTS.md` 4.1).
- a2ui JSON에 대체 텍스트가 없으면 어댑터는 장식(`alt=""`)으로 처리합니다.

## 하면 안 되는 것

- 아이콘을 Image로 넣기 → 아이콘은 `Icon`(`src/assets/icons/`)을 씁니다.
- `className`으로 크기·모서리 바꾸기 → 필요한 크기가 없으면 `size`를 추가합니다.
