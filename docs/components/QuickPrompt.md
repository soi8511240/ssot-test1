# QuickPrompt

> 파일: `src/components/patterns/QuickPrompt/QuickPrompt.tsx` (+ `QuickPrompt.module.css`) · 가이드: `/guide/patterns/quick-prompt` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `QuickPrompt`(node `180:1644`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { QuickPrompt } from "@/components/patterns";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | 버튼 글자 (Figma `label`) |
| `type` | `button` · `submit` · `reset` | **`button`** | |
| 그 외 | `disabled`, `onClick` 등 `<button>` 속성 | | 그대로 전달 |

- Figma `state=hover` → CSS `:hover` (Prop 아님).

## 구성

- 프리미티브: `Icon`(`ai-filled`, 16px, 글자 앞, `aria-hidden`).
- 높이 36(`--size-control-md`), 여백 왼 12·오 16, 간격 8, 모서리 full, bg/subtle → hover bg/neutral, 글자 label/md-strong text/secondary.
- `disabled`는 Figma에 없어 투명도 40%로 두었습니다.

## 접근성

- 실제 `<button>`이며 기본 `type="button"`입니다. 여러 개면 `<ul>`/`<li>` 또는 `role="group"` + `aria-label`로 묶습니다.
- 포커스 표시(`:focus-visible`)를 없애지 않습니다.

## 하면 안 되는 것

- `className`으로 색·높이·모서리 바꾸기 (허용: 배치)
- 아이콘을 다른 것으로 바꾸기 → 아이콘이 다르면 다른 컴포넌트(`Chip`, `Button`)를 검토합니다.
