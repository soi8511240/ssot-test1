# Button

> 파일: `src/components/ui/Button/Button.tsx` (+ `Button.module.css`) · 가이드: `/guide/button` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `Button`(node `7:30`), 2026-12-07. Figma `IconButton`(`7:42`)·`RemoveButton`(`100:1117`)·`CapsuleButton`(`81:1675`)도 이 컴포넌트로 그립니다(2026-12-13 통합). 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { Button } from "@/components/ui";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `variant` | `solid` · `outline` · `soft` · `ghost` | `solid` | 모양 (`docs/component_token.md` 4장) |
| `size` | `lg`(높이 44) · `md`(36) · `sm`(32) · `xs`(20, `iconOnly` 전용) | `lg` | 크기 (`docs/component_token.md` 5장) |
| `shape` | `square` · `round` | `square` | 외형 (`docs/component_token.md` 6장). `square`는 크기별 둥근 사각, `round`는 알약형(`--radius-full`) |
| `icon` | 아이콘 이름 (`Icon`의 `name`) | — | 글자 앞 아이콘. 있으면 좌우 여백이 줄어듭니다 (Figma `hasIcon`). `iconOnly`면 필수 |
| `iconOnly` | `boolean` | `false` | 아이콘만 있는 버튼 (높이와 같은 정사각형). `icon`·`aria-label` 필수, `children`은 받지 않습니다 |
| `type` | `button` · `submit` · `reset` | **`button`** | 폼 제출 버튼만 `type="submit"`을 명시합니다. `asChild`일 때는 붙지 않음 |
| `asChild` | `boolean` | `false` | 자식 요소(예: 링크)에 버튼 모양을 입힘. 이때 `icon`은 쓰지 않습니다 |
| 그 외 | `disabled`, `onClick` 등 `<button>` 속성 | | 그대로 전달 |

## 모양

| variant | 배경 | 테두리 | 글자 | hover |
| --- | --- | --- | --- | --- |
| `solid` | `--color-bg-brand` | 없음 | `--color-text-inverse` | 10% 검정 레이어(`--color-bg-hover-overlay`) |
| `outline` | `--color-bg-canvas` | `--color-border-strong` | `--color-text-secondary` | 10% 검정 레이어 |
| `soft` | `--color-bg-brand-subtle` | 없음 | `--color-text-brand` | 10% 검정 레이어 |
| `ghost` | 없음 | 없음 | `--color-text-secondary` | `--color-bg-subtle` |

| size | 높이 | 좌우 여백 (아이콘 있을 때) | 간격 | 모서리 | 글자 | 아이콘 |
| --- | --- | --- | --- | --- | --- | --- |
| `lg` | 44 | 20 (16) | 8 | 12 (`--radius-md`) | `label/lg-strong` 16·500 | 20 |
| `md` | 36 | 16 (왼 12 · 오 16) | 8 | 8 (`--radius-sm`) | `label/md-strong` 14·500 | 20 |
| `sm` | 32 | 12 (8) | 6 | 6 (`--radius-xs`) | `label/md-strong` 14·500 | 16 |

- 버튼 안 아이콘은 글자 색을 따릅니다.
- 사용할 수 없는 상태(`disabled`)는 투명도 40%입니다. Figma Button에는 disabled 모양이 없어 기존 방식을 유지했습니다.
| shape | 모서리 |
| --- | --- |
| `square` | 위 size 표의 모서리 (12 · 8 · 6) |
| `round` | full (`--radius-full`) |

### 아이콘만 있는 버튼 (`iconOnly`)

| size | 크기 | 아이콘 |
| --- | --- | --- |
| `lg` | 44 × 44 | 24 (가정, Figma에 없음) |
| `md` | 36 × 36 | 24 |
| `sm` | 32 × 32 | 16 |
| `xs` | 20 × 20 (`--size-element-md`) | 20 |

| variant | 아이콘 | hover |
| --- | --- | --- |
| `ghost` (sm·md·lg) | `--color-icon-default` | 배경 `--color-bg-neutral` |
| `ghost` (xs) | `--color-icon-faint`, 배경 없음 | 아이콘 `--color-icon-subtle` |
| `solid` | `--color-icon-inverse` | 10% 검정 레이어 |
| `outline` · `soft` | 글자 버튼과 같음 | 글자 버튼과 같음 |

- 여백은 0, 정사각형입니다. 원형이 필요하면 `shape="round"`를 함께 씁니다.
- 쓰는 예: 사이드바 열기·패널 닫기(`ghost` `sm`·`md` `round`), 전송(`solid` `md` `round`), 탭 닫기(`ghost` `xs` `round`, `cross-circle`).
- 기존 화면에서 `iconOnly` 없이 `Button` 안에 아이콘만 넣은 경우도 정사각형으로 그려집니다. 새 화면은 `iconOnly`를 씁니다.

### 알약형 글자 버튼 (`shape="round"`)

- 헤더의 '다시 브리핑'·'업무로 전환' 같은 버튼은 `<Button variant="outline" size="md" shape="round" icon="refresh">`로 씁니다.
- **Figma와 다른 점:** Figma CapsuleButton의 그림자(`--shadow-composer`)와 16px 아이콘은 Button에 없어 그리지 않습니다(그림자 없음, 아이콘 20).
- 글자 링크형 동작은 `LinkButton`을 씁니다.

## 접근성

- `type` 기본값이 `button`이라 폼 안에 두어도 실수로 제출되지 않습니다. **폼 제출 버튼은 반드시 `type="submit"`을 적습니다.**
- 아이콘만 있는 버튼(`iconOnly`)은 `aria-label`이 필수입니다(타입으로 막음). `icon`으로 넣은 아이콘은 `aria-hidden`이라 읽히지 않습니다. 무엇을 하는지 적습니다. 예: `"상담 브리핑 탭 닫기"`
- 사용할 수 없는 상태는 `disabled` 속성으로 표시합니다. 색만 흐리게 바꾸지 않습니다.
- 포커스 표시(`:focus-visible`)를 없애지 않습니다.
- 페이지 이동은 `<Button asChild><Link to="…">…</Link></Button>`로 링크 의미를 유지합니다.

## 하면 안 되는 것

- `className`으로 색·높이·글자 크기·모서리를 바꾸기 → `variant`·`size`를 쓰거나 새 variant를 추가합니다.
    - 금지: `<Button className="bg-red-500 h-12 rounded-none">`
- 글자 버튼에 `size="xs"` 쓰기 → `xs`는 `iconOnly` 전용입니다
    - 허용: `<Button className="w-full">` (배치), 감싼 부모의 `gap-2`
- 버튼 대신 `<div onClick>` · `<span onClick>` 쓰기
- 한 영역에 `solid` 버튼을 여러 개 나란히 두기 → 하나만 `solid`, 나머지는 `outline`
