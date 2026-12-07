# MenuButton

> 파일: `src/components/ui/MenuButton/MenuButton.tsx` (+ `MenuButton.module.css`) · 가이드: `/guide/menu-button` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `MenuButton`(node `81:1663`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { MenuButton } from "@/components/ui";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | 글자. 뒤에 chevron-down 16px이 자동으로 붙습니다 |
| `aria-haspopup` | `"menu"` 등 | — | 여는 대상의 종류. 사용하는 쪽에서 넘깁니다 |
| `aria-expanded` | `boolean` | — | 메뉴가 열렸는지. `true`면 chevron이 위로 뒤집힙니다 |
| `type` | `button` · `submit` · `reset` | **`button`** | |
| 그 외 | `disabled`, `onClick` 등 `<button>` 속성 | | 그대로 전달 |

## 모양

| 항목 | 값 |
| --- | --- |
| 높이 | 36 (`--size-control-md`) |
| 여백 | 왼 16 · 오 12, 간격 8 |
| 모서리 | full (`--radius-full`) |
| 배경 · 테두리 | `--color-bg-canvas` · 1px `--color-border-strong` |
| 그림자 | `--shadow-composer` |
| 글자 | `label/md-strong` 14·500, `--color-text-secondary` |
| chevron | 16, `--color-icon-default`. 열리면 180° 회전 (Figma에 없음, 가정) |
| hover | 10% 검정 레이어 (Figma에 없음, Button outline과 같은 방식) |
| disabled | 투명도 40% (Figma에 없음) |

- 펼쳐지는 메뉴는 이 컴포넌트에 포함하지 않습니다. 예: '고객 선택'.

## 접근성

- 메뉴를 여는 버튼이므로 `aria-haspopup`과 `aria-expanded`를 함께 넘깁니다.
- chevron은 `aria-hidden`이라 읽히지 않습니다. 포커스 표시를 없애지 않습니다.

## 하면 안 되는 것

- `aria-expanded` 없이 메뉴 열기에 쓰기
- chevron을 직접 하나 더 넣기 (이미 붙어 있음)
- `className`으로 색·높이·모서리·그림자를 바꾸기
