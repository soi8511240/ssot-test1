# AiButton

> 파일: `src/components/ui/AiButton/AiButton.tsx` (+ `AiButton.module.css`) · 가이드: `/guide/ai-button` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `AiButton`(node `98:1023`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { AiButton } from "@/components/ui";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `variant` | `ai` · `brief` | `ai` | ai(AI 비서 호출) · brief(브리핑 호출). **Figma 속성 `type`** — HTML `type`과 겹쳐 `variant`로 씁니다 |
| `selected` | `boolean` | — | 켜진 상태 (Figma `state=active` → `selected`, `docs/component_token.md` 7.1). `aria-pressed`로 표시됩니다 |
| `type` | `button` · `submit` · `reset` | **`button`** | HTML 버튼 type (Figma `type`이 아님) |
| 그 외 | `disabled`, `onClick`, `aria-label` 등 `<button>` 속성 | | 그대로 전달. `children`은 받지 않습니다 |

## 모양

| variant | 앞 그림 | 기본 | hover (켜짐이 아닐 때) | 켜짐 (`selected`) |
| --- | --- | --- | --- | --- |
| `ai` | 브랜드 마크 20px (`src/assets/images/ai-button-ai.svg`) | 배경 `--color-bg-brand-subtle`, 회색 글자 | `--color-bg-canvas` + 1px `--gradient-brand` 테두리, 그라데이션 글자 | 배경 없음, 그라데이션 글자 |
| `brief` | `ai-filled` 아이콘 16px | 배경 없음, 회색 글자 | `--color-bg-canvas` + 1px `--gradient-brand` 테두리, 그라데이션 글자 | 배경 `--color-bg-brand-subtle`, 회색 글자 |

- 높이 36(`--size-control-md`), 여백 왼 8 · 오 12, 간격 6, 모서리 full. hover 테두리 자리(1px)는 늘 비워 두어 상태가 바뀌어도 크기가 같습니다.
- 글자 "AI"·"Brief"는 Figma에서 윤곽선으로 만든 글자라 그림으로 넣습니다: `ai-button-{ai|brief}-label.svg`(회색), `ai-button-{ai|brief}-label-gradient.svg`(그라데이션).
- 사용할 수 없는 상태는 투명도 40% (Figma에 없음).

## 접근성

- 버튼 이름은 글자 그림의 `alt`("AI" · "Brief")입니다. 더 구체적인 이름이 필요하면 `aria-label`을 넘깁니다. 예: `aria-label="AI 비서 열기"`
- 패널을 여닫는 등 켜고 끄는 버튼은 `selected`로 상태를 알립니다. 색만으로 상태를 표시하지 않습니다.
- 포커스 표시를 없애지 않습니다.

## 하면 안 되는 것

- Figma 이름대로 `type="ai"`로 쓰기 → `variant="ai"`
- 켜짐 상태를 `className`으로 흉내 내기 → `selected`
- 글자를 바꾸려고 children 넣기 (글자는 고정)
