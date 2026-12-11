# QuickItem

> 파일: `src/components/patterns/QuickItem/QuickItem.tsx` (+ `QuickItem.module.css`) · 가이드: `/guide/patterns/quick-item` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `QuickItem`(node `8:544`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { QuickItem } from "@/components/patterns";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | 대화 제목 (Figma `label`). 넘치면 한 줄 말줄임 |
| `selected` | `boolean` | `false` | 현재 열린 대화 (Figma `state=active`) → `aria-current="page"` |
| `asChild` | `boolean` | `false` | 자식 요소(링크)에 모양을 입힘 |
| `type` | `button` · `submit` · `reset` | **`button`** | `asChild`일 때는 붙지 않음 |
| 그 외 | `onClick` 등 `<button>` 속성 | | 그대로 전달 |

## 모양

| 상태 | 배경 | 코드 |
| --- | --- | --- |
| default | 없음 | — |
| hover | `--color-bg-subtle` | `:hover` |
| selected | `--color-bg-brand-subtle` | `[aria-current="page"]` |

- 높이 40(`--spacing-40`, 맞는 크기 토큰이 없어 간격 토큰 사용), 좌우 12, 모서리 12, 글자 `label/md-regular` `--color-text-primary`.
- Figma 폭 264는 `width: 100%`로 바꿨습니다. 넘치는 글자는 말줄임(Figma에는 없음, 가정).

## 구성

- primitive 없음

## 접근성

- 목록은 `<ul>`/`<li>`로 감싸고, 그룹 제목(`SectionLabel`)과 `aria-labelledby`로 연결합니다.
- 페이지 이동은 `<QuickItem asChild><Link to="…">…</Link></QuickItem>`.
- 말줄임으로 잘린 제목이 중요하면 `title` 속성으로 전체 제목을 함께 줍니다.

## 하면 안 되는 것

- `className`으로 색·높이 바꾸기
- 아이콘·배지를 안에 넣기 → Figma에 없는 모양이므로 먼저 확인합니다
