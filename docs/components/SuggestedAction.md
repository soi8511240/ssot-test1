# SuggestedAction

> 파일: `src/components/patterns/SuggestedAction/SuggestedAction.tsx` (+ `SuggestedAction.module.css`) · 가이드: `/guide/patterns/suggested-action` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `SuggestedAction`(node `145:11195`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { SuggestedAction } from "@/components/patterns";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | 버튼 글자 (Figma `label`). `Button`과 같이 children으로 받음 |
| `type` | `button` · `submit` · `reset` | **`button`** | |
| 그 외 | `disabled`, `onClick` 등 `<button>` 속성 | | 그대로 전달 |

- Figma `state=hover` → CSS `:hover` (Prop 아님).

## 구성

- 프리미티브: `Icon`(`enter`, 16px, 글자 뒤, `aria-hidden`).
- 높이 44(`--size-control-lg`), 여백 12·16, 간격 12, 모서리 12(`--radius-md`), bg/subtle → hover bg/neutral, 글자 label/lg-regular text/secondary.
- `disabled`는 Figma에 없어 `Button`과 같은 투명도 40%로 두었습니다.

## 접근성

- 실제 `<button>`이며 기본 `type="button"`입니다. ↵ 아이콘은 꾸밈이라 읽히지 않습니다.
- 포커스 표시(`:focus-visible`)를 없애지 않습니다.

## 하면 안 되는 것

- `className`으로 색·높이·모서리 바꾸기 (허용: 배치)
- 일반 동작 버튼으로 쓰기 → AI 추천 다음 행동에만 씁니다. 일반 동작은 `Button`
