# CapsuleButton

> 파일: `src/components/ui/CapsuleButton/CapsuleButton.tsx` (+ `CapsuleButton.module.css`) · 가이드: `/guide/capsule-button` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `CapsuleButton`(node `81:1675`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { CapsuleButton } from "@/components/ui";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `icon` | 아이콘 이름 (`Icon`의 `name`) | — (필수) | 글자 앞 아이콘 16px |
| `children` | `ReactNode` | — | 글자 |
| `type` | `button` · `submit` · `reset` | **`button`** | |
| 그 외 | `disabled`, `onClick` 등 `<button>` 속성 | | 그대로 전달 |

## 모양

| 항목 | 값 |
| --- | --- |
| 높이 | 36 (`--size-control-md`) |
| 여백 | 왼 12 · 오 16, 간격 8 |
| 모서리 | full (`--radius-full`) |
| 배경 · 테두리 | `--color-bg-canvas` · 1px `--color-border-strong` |
| 그림자 | `--shadow-composer` |
| 글자 | `label/md-strong` 14·500, `--color-text-secondary` |
| 아이콘 | 16, `--color-icon-default` |
| hover | 10% 검정 레이어 (Figma에 없음, Button outline과 같은 방식) |
| disabled | 투명도 40% (Figma에 없음) |

- 쓰는 곳: 헤더의 '다시 브리핑', '업무로 전환' 등.

## 접근성

- 아이콘은 `aria-hidden`이라 읽히지 않습니다. 글자가 버튼 이름이 됩니다.
- 사용할 수 없는 상태는 `disabled` 속성으로 표시합니다. 포커스 표시를 없애지 않습니다.

## 하면 안 되는 것

- `className`으로 색·높이·모서리·그림자를 바꾸기
- 아이콘 없이 쓰기 → `Button variant="outline"`을 씁니다.
- 메뉴를 여는 데 쓰기 → `MenuButton`을 씁니다.
