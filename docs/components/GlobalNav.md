# GlobalNav

> 파일: `src/components/patterns/GlobalNav/GlobalNav.tsx` (+ `GlobalNav.module.css`) · 가이드: `/guide/patterns/global-nav` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `GlobalNav`(node `81:1596`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { GlobalNav, UserProfile } from "@/components/patterns";

<GlobalNav actions={<UserProfile name="이생명 FC" avatarSrc={src} aria-haspopup="menu" />} />
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `title` | `string` | `"AI Native Sales"` | 로고 옆 서비스 이름 |
| `actions` | `ReactNode` | — | 오른쪽 영역. Figma 기본은 `UserProfile` |
| 그 외 | `<header>` 속성 | | 그대로 전달. `children`은 받지 않습니다 |

## 모양

- 높이 60(맞는 크기 토큰이 없어 `--spacing-48` + `--spacing-12`로 계산), 왼쪽 16 · 오른쪽 8, 흰 배경(`--color-bg-canvas`), 아래 테두리 `--color-border-default`.
- Figma 폭 1440은 `width: 100%`로 바꿨습니다.
- 로고: `BrandMark`(ai, 36) + 간격 8 + 서비스 이름. Figma 로고는 글자까지 하나의 벡터라 글자 스타일이 없어, 가장 가까운 `heading/md-heavy`(18·700)로 그립니다 (Figma 글자 높이로 보면 약 20~22px).

## 구성

- `BrandMark` (primitive), 오른쪽에 `UserProfile` (pattern)

## 접근성

- `<header>`로 그려 페이지 최상단에 두면 banner 영역이 됩니다. 한 페이지에 하나만 둡니다.
- 로고 마크는 장식이고 서비스 이름은 글자로 읽힙니다.

## 하면 안 되는 것

- `className`으로 높이·배경 바꾸기
- 로고 이미지를 다른 그림으로 바꾸기
