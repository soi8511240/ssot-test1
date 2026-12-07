# SuggestionHeader

> 파일: `src/components/patterns/SuggestionHeader/SuggestionHeader.tsx` (+ `SuggestionHeader.module.css`) · 가이드: `/guide/patterns/suggestion-header` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `SuggestionHeader`(node `8:992`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { SuggestionHeader } from "@/components/patterns";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `title` | `ReactNode` | (필수) | 질문 (Figma `title`) |
| `badgeLabel` | `ReactNode` | `AI 제안` | 배지 글자 |
| 그 외 | `<div>` 속성 (`title` 제외) | | 그대로 전달 |

- Figma `state`는 `default` 하나뿐이라 Prop이 없습니다.

## 구성

| 영역 | 사용 컴포넌트 |
| --- | --- |
| 브랜드 아이콘 | `Icon` `ai-filled` size `md`(24) |
| 질문 | `<p>` label/md-strong text/brand |
| 배지 | `Badge` tone brand, shape capsule |

- 가로, 간격 8. 폭은 부모를 따릅니다 (Figma 440).

## 접근성

- 질문은 `<p>`입니다. 카드 제목 역할이면 페이지에서 `aria-labelledby`로 이 요소의 `id`를 연결하거나, 제목 태그가 필요할 때 Prop 추가를 요청합니다.
- 아이콘은 `aria-hidden`입니다.

## 하면 안 되는 것

- `className`으로 질문 색·글자 크기 바꾸기
- 배지 tone 바꾸기 → AI 제안은 brand로 고정
