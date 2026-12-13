# CanvasHeader

> 파일: `src/components/patterns/CanvasHeader/CanvasHeader.tsx` (+ `CanvasHeader.module.css`) · 가이드: `/guide/patterns/canvas-header` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `CanvasHeader`(node `82:1985`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { CanvasHeader, PanelControls } from "@/components/patterns";

<CanvasHeader title="타이틀 노출" actions={<PanelControls onMaximize={…} onClose={…} />} />
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `title` | `string` | — (필수) | 캔버스 제목 (Figma `title`). `<h2>`로 그림, 넘치면 말줄임 |
| `badge` | `string` | — | 제목 옆 유형 배지 글자 (`Badge` tone=brand, shape=square) |
| `actions` | `ReactNode` | — | 오른쪽 액션(간격 8). Figma 기본은 `PanelControls`. 필요하면 앞에 `IconToggle`·`Button`(`iconOnly`)·`HeaderSwitch` |
| 그 외 | `<header>` 속성 | | 그대로 전달. `children`은 받지 않습니다 |

## 모양

- 높이 68(`--size-header`), 여백 16, 흰 배경(`--color-bg-canvas`). 제목 묶음 왼쪽 8 · 간격 8, 제목 `label/lg-strong` `--color-text-primary`.
- Figma 폭 1440은 `width: 100%`(패널 폭)로 바꿨습니다.
- Figma에서 받은 기본 모양은 제목 + PanelControls만 보입니다. Badge·IconToggle·아이콘 버튼·Switch는 컴포넌트 설명에 있어 `badge`·`actions` 슬롯으로 열어 두었습니다.

## 구성

- `Badge` (primitive, 컴포넌트 안)
- `PanelControls` (pattern), `IconToggle`·`Button`(`iconOnly`)·`HeaderSwitch` (`actions` 슬롯)

## 접근성

- 제목은 `<h2>`입니다.
- 아이콘만 있는 액션은 `aria-label`이 필수입니다.

## 하면 안 되는 것

- `className`으로 높이·배경·글자 크기 바꾸기
- `actions`에 primitive가 아닌 임의 버튼 넣기
