# InteractiveCard

> 파일: `src/components/patterns/InteractiveCard/InteractiveCard.tsx` (+ `InteractiveCard.module.css`) · 가이드: `/guide/patterns/interactive-card` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `InteractiveCard`(node `82:2121`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { InteractiveCard } from "@/components/patterns";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `icon` | 아이콘 이름 | `plump-multiple-file` | 앞 아이콘 (44px) |
| `label` | `ReactNode` | (필수) | 위 작은 글자 (Figma `label`, 예: 설계안 A) |
| `text` | `ReactNode` | (필수) | 아래 본문 (Figma `text`, 예: 보장 강화형 · 182,000원) |
| `selected` | `boolean` | `false` | 선택됨 (Figma `state=active`) → `aria-pressed` |
| `actionLabel` | `ReactNode` | `캔버스 보기` | 선택 전 오른쪽 동작 글자 |
| `selectedLabel` | `ReactNode` | `선택됨` | 선택 후 오른쪽 동작 글자 |
| 그 외 | `onClick`, `disabled` 등 `<button>` 속성 | | 그대로 전달. 기본 `type="button"` |

## 구성

- 프리미티브: `Icon` size `lg`(44). 카드 전체가 `<button aria-pressed>`입니다.
- 가로, 여백 20, 간격 16, 최소 높이 84, 모서리 16, 최대 폭 `--size-content`(Figma 718 → 부모 폭).
- 기본: 테두리 border/default + `--shadow-neutral`, 동작 글자 text/tertiary. 선택됨: 테두리 border/brand + `--shadow-brand`, 동작 글자 text/brand.
- 글자: label label/sm-regular text/secondary · text label/lg-strong text/primary · 동작 label/md-strong.
- **Figma와 다른 점:** Figma의 오른쪽 동작은 `Button` 인스턴스지만, 카드 전체가 버튼이라 안에 버튼을 둘 수 없어 같은 크기(높이 36, 좌우 16)의 글자로 그립니다.

## 접근성

- 선택 상태는 `aria-pressed`로 알려 줍니다. 오른쪽 동작 글자는 상태와 겹치므로 `aria-hidden`입니다.
- 선택 상태는 부모가 관리합니다 (`selected` + `onClick`). 하나만 고르는 목록은 `<ul>`/`<li>`로 감쌉니다.
- 포커스 표시(`:focus-visible`)를 없애지 않습니다.

## 하면 안 되는 것

- 카드 안에 다른 버튼·링크 넣기 (버튼 안 버튼)
- `state` Prop 만들기 → `selected`
- `className`으로 테두리·그림자 바꾸기 (허용: 폭·배치)
