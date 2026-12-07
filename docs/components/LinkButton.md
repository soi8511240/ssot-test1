# LinkButton

> 파일: `src/components/ui/LinkButton/LinkButton.tsx` (+ `LinkButton.module.css`) · 가이드: `/guide/link-button` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `LinkButton`(node `24:1201`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { LinkButton } from "@/components/ui";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `tone` | `neutral` · `brand` | `neutral` | 글자 색 (`docs/component_token.md` 3장) |
| `children` | `ReactNode` | — | 글자. 뒤에 chevron-right 16px이 자동으로 붙습니다 |
| `asChild` | `boolean` | `false` | 자식 요소(예: `<a>`, 라우터 `Link`)에 모양을 입힘. chevron은 자식 안 글자 뒤에 붙습니다 |
| `type` | `button` · `submit` · `reset` | **`button`** | `asChild`일 때는 붙지 않음 |
| 그 외 | `disabled`, `onClick` 등 `<button>` 속성 | | 그대로 전달 |

## 모양

| tone | 글자 | chevron |
| --- | --- | --- |
| `neutral` | `--color-text-tertiary` | `--color-icon-subtle` |
| `brand` | `--color-text-brand` | `--color-icon-brand` |

- 글자 `label/md-regular`(14·400), 글자와 chevron 간격 4, 여백 없음.
- Figma에 hover 모양이 없어 hover 시 바뀌는 것은 없습니다. 사용할 수 없는 상태는 투명도 40%(Figma에 없음, Button과 같은 방식).

## 접근성

- 페이지 이동은 `<LinkButton asChild><Link to="…">…</Link></LinkButton>`로 링크 의미를 유지합니다.
- 화면 안 동작(패널 열기 등)은 기본 `<button>`으로 씁니다.
- chevron은 `aria-hidden`이라 읽히지 않습니다. 포커스 표시를 없애지 않습니다.

## 하면 안 되는 것

- `className`으로 글자 색·크기를 바꾸기 → `tone`을 씁니다.
- chevron을 직접 하나 더 넣기 (이미 붙어 있음)
- 주요 동작에 쓰기 → `Button`을 씁니다.
