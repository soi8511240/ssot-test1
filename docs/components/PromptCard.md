# PromptCard

> 파일: `src/components/patterns/PromptCard/PromptCard.tsx` (+ `PromptCard.module.css`) · 가이드: `/guide/patterns/prompt-card` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `PromptCard`(node `177:1487`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { PromptCard } from "@/components/patterns";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `icon` | 아이콘 이름 (`Icon`의 `name`) | `calendar` | 태그 앞 아이콘 (20px, icon/brand) |
| `tag` | `ReactNode` | (필수) | 분류 태그 (Figma `tag`) |
| `prompt` | `ReactNode` | (필수) | 실행할 프롬프트 문구 (Figma `prompt`) |
| `reason` | `ReactNode` | — | 추천 이유 (Figma `reason`). 없으면 그리지 않음 |
| 그 외 | `onClick`, `disabled` 등 `<button>` 속성 | | 그대로 전달. 기본 `type="button"` |

## 구성

- 프리미티브: `Icon`. 카드 전체가 `<button>`입니다 (누르면 prompt를 입력창에 채워 실행).
- 여백 16, 간격 8, 모서리 16(`--radius-lg`), 테두리 border/default, 그림자 `--shadow-neutral`.
- 글자: 태그 label/sm-strong text/brand · 프롬프트 label/lg-strong text/primary · 이유 label/sm-regular text/tertiary.
- 폭: Figma 376(2열 그리드 한 칸) → 부모 칸 폭을 따름. 사용 예는 `grid grid-cols-2 gap-3`(간격 12).

## 접근성

- 버튼 이름은 태그 + 프롬프트 + 이유 글자 전체가 됩니다. 아이콘은 `aria-hidden`.
- 카드 목록은 `<ul>`/`<li>`로 감쌉니다.
- 포커스 표시(`:focus-visible`)를 없애지 않습니다.

## 하면 안 되는 것

- 카드 안에 다른 버튼·링크 넣기 (버튼 안 버튼)
- `className`으로 테두리·그림자·모서리·글자 바꾸기 (허용: 폭·배치)
