# PanelControls

> 파일: `src/components/patterns/PanelControls/PanelControls.tsx` (+ `PanelControls.module.css`) · 가이드: `/guide/patterns/panel-controls` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `PanelControls`(node `81:1682`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { PanelControls } from "@/components/patterns";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `onMaximize` | `MouseEventHandler` | — | 크게 보기(maximize) 버튼을 눌렀을 때 |
| `onClose` | `MouseEventHandler` | — | 닫기(cross) 버튼을 눌렀을 때 |
| `maximizeLabel` | `string` | `"패널 크게 보기"` | 크게 보기 버튼 `aria-label` |
| `closeLabel` | `string` | `"패널 닫기"` | 닫기 버튼 `aria-label` |
| `aria-label` | `string` | `"패널 제어"` | 묶음(role=group) 이름 |
| 그 외 | `<div>` 속성 | | 그대로 전달. `children`은 받지 않습니다 |

## 모양

- 높이 36(`--size-control-md`), 여백 2, 간격 4, 알약형, 흰 배경 + `--color-border-strong` 안쪽 선 + `--shadow-composer`.
- Figma 테두리는 크기에 들어가지 않는 안쪽 선이라, 36 높이를 지키려고 `box-shadow: inset 0 0 0 1px`로 그립니다.
- 안의 버튼은 `Button` `iconOnly` ghost · sm · round(32, 아이콘 16). Figma 안 버튼 모서리는 8(`--radius-sm`)이지만 `shape="round"`(full)라 hover 배경이 원형으로 보입니다.

## 구성

- `Button` (primitive, `iconOnly`) × 2

## 접근성

- `role="group"` + `aria-label`로 묶습니다.
- 버튼 이름은 패널 이름을 넣어 구체적으로 바꿀 수 있습니다. 예: `closeLabel="설계안 패널 닫기"`.

## 하면 안 되는 것

- `className`으로 버튼 모서리·색 바꾸기 → Button에 필요한 모양이 있으면 primitive 변경으로 제안합니다
- 버튼 순서 바꾸기 (크게 보기 → 닫기)
