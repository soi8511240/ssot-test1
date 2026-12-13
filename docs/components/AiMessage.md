# AiMessage

> 파일: `src/components/ui/AiMessage/AiMessage.tsx` (+ `AiMessage.module.css`) · 가이드: `/guide/ai-message` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `AiMessage`(node `19:480`), 2026-12-07. 토큰 이름: `docs/component_token.md` 4장(글자 스타일 variant). 글자 토큰: `src/assets/styles/_font.css`

```tsx
import { AiMessage } from "@/components/ui";
```

AI 응답 글자 블록입니다. 글자 스타일 토큰만 입히는 얇은 컴포넌트입니다(사용자 결정: 컴포넌트로 유지).

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `variant` | `title-lg` · `title-md` · `title-sm` · `body` · `caption` | `title-lg` | 글자 스타일 |
| `as` | `p` · `h2` · `h3` · `h4` · `div` · `span` | `p` | 렌더링할 태그. 글자 크기와 상관없음 |
| `children` | `ReactNode` | | 글자 (Figma `title` · `text`) |
| `ref` | `React.Ref<HTMLElement>` | — | 렌더링한 요소(`as` 태그)의 ref |
| 그 외 | `id` 등 HTML 속성 | | 그대로 전달 |

## Figma → 코드 이름

| Figma | 코드 |
| --- | --- |
| `variant` | `variant` (값 이름 같음) |
| `title` (텍스트, title-*) | `children` — HTML `title` 속성과 겹쳐서 |
| `text` (텍스트, body · caption) | `children` |
| (없음) | `as` — 문서 구조용으로 코드에만 추가 |

## 모양

| variant | 글자 토큰 | 크기·굵기·줄 높이 | 색 |
| --- | --- | --- | --- |
| `title-lg` | `display/sm-strong` | 24 · 500 · 1.4 | `--color-text-primary` |
| `title-md` | `heading/md-strong` | 18 · 500 · 1.42 | `--color-text-primary` |
| `title-sm` | `label/md-strong` | 14 · 500 · 1.4 | `--color-text-brand` + 앞에 `plump-arrow-roadmap` 16px 아이콘(간격 8) |
| `body` | `body/lg-light` | 16 · 350 · 1.6 | `--color-text-primary` |
| `caption` | `body/md-regular` | 14 · 400 · 1.6 | `--color-text-primary` |

- 폭은 부모를 따릅니다(Figma 컴포넌트 폭 240은 미리보기 크기라 쓰지 않음). 바깥 여백은 0입니다.

## 접근성

- 제목 역할이면 `as`로 문서 구조에 맞는 제목 태그(`h2`~`h4`)를 줍니다. `variant="title-lg"`만으로는 제목이 되지 않습니다.
- `title-sm`의 아이콘은 장식(`aria-hidden`)입니다.

## 하면 안 되는 것

- AI 응답이 아닌 일반 화면 제목에 쓰기 → 일반 글자는 텍스트 스타일 토큰 클래스를 씁니다.
