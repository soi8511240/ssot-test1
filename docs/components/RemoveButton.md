# RemoveButton

> 파일: `src/components/ui/RemoveButton/RemoveButton.tsx` (+ `RemoveButton.module.css`) · 가이드: `/guide/remove-button` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `RemoveButton`(node `100:1117`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { RemoveButton } from "@/components/ui";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `aria-label` | `string` | — (필수) | 무엇을 지우는지 적습니다. 예: `"상담 브리핑 탭 닫기"` |
| `type` | `button` · `submit` · `reset` | **`button`** | |
| 그 외 | `disabled`, `onClick` 등 `<button>` 속성 | | 그대로 전달. `children`은 받지 않습니다 |

## 모양

| 상태 | 아이콘 (`cross-circle` 20px) |
| --- | --- |
| 기본 | `--color-icon-faint` |
| hover | `--color-icon-subtle` |
| disabled | 투명도 40% (Figma에 없음) |

- 크기 20 × 20(`--size-element-md`), 여백·배경 없음.
- 쓰는 곳: 탭 닫기 등.

## 접근성

- **`aria-label`이 필수입니다.** "닫기"만 쓰지 말고 대상 이름을 함께 적습니다.
- 누르는 영역이 20px로 작습니다. 다른 누르는 요소와 붙여 두지 않습니다.
- 포커스 표시를 없애지 않습니다.

## 하면 안 되는 것

- `aria-label` 없이 쓰기
- `className`으로 크기·색을 바꾸기
- 다른 아이콘이 필요한 경우 → `IconButton`을 씁니다.
