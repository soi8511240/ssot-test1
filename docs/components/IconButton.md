# IconButton

> 파일: `src/components/ui/IconButton/IconButton.tsx` (+ `IconButton.module.css`) · 가이드: `/guide/icon-button` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `IconButton`(node `7:42`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { IconButton } from "@/components/ui";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `icon` | 아이콘 이름 (`Icon`의 `name`) | — (필수) | 버튼 안 아이콘 |
| `aria-label` | `string` | — (필수) | 화면에 글자가 없으므로 버튼 이름을 반드시 적습니다 |
| `variant` | `ghost` · `solid` | `ghost` | ghost(가벼운 동작) · solid(전송 등 주요 동작) |
| `size` | `sm`(32) · `md`(36) | `sm` | 크기. 아이콘 16 / 24 |
| `type` | `button` · `submit` · `reset` | **`button`** | 폼 제출 버튼만 `type="submit"`을 명시합니다 |
| 그 외 | `disabled`, `onClick` 등 `<button>` 속성 | | 그대로 전달. `children`은 받지 않습니다 |

## 모양

| variant | 배경 | 아이콘 | hover | disabled |
| --- | --- | --- | --- | --- |
| `ghost` | 없음 | `--color-icon-default` | `--color-bg-neutral` | 아이콘 `--color-icon-faint` (Figma에 없음, 가정) |
| `solid` | `--color-bg-brand` | `--color-icon-inverse` | 10% 검정 레이어(`--color-bg-hover-overlay`) | 배경 `--color-bg-disabled` |

| size | 크기 | 여백 | 아이콘 | 모서리 |
| --- | --- | --- | --- | --- |
| `sm` | 32 × 32 (`--size-control-sm`) | 8 | 16 | full |
| `md` | 36 × 36 (`--size-control-md`) | 6 | 24 | full |

- Figma에는 ghost sm·md, solid md 조합만 있습니다. solid는 `size="md"`로 씁니다.
- Figma ghost sm 기본 상태의 모서리는 8이지만 배경이 없어 보이지 않으므로 hover와 같은 full로 통일했습니다.

## 접근성

- **`aria-label`이 필수입니다.** 무엇을 하는 버튼인지 적습니다. 예: `aria-label="전송"`
- 아이콘은 `aria-hidden`이라 읽히지 않습니다.
- `type` 기본값이 `button`이라 폼 안에서 실수로 제출되지 않습니다.
- 사용할 수 없는 상태는 `disabled` 속성으로 표시합니다. 포커스 표시(`:focus-visible`)를 없애지 않습니다.

## 하면 안 되는 것

- `aria-label` 없이 쓰기
- 글자가 있는 버튼에 쓰기 → `Button`(`icon` Prop)을 씁니다.
- `className`으로 색·크기·모서리를 바꾸기 → `variant`·`size`를 씁니다.
- 한 영역에 `solid` IconButton을 여러 개 두기 → 주요 동작 하나만 `solid`
