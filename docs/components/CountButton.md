# CountButton

> 파일: `src/components/ui/CountButton/CountButton.tsx` (+ `CountButton.module.css`) · 가이드: `/guide/count-button` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `CountButton`(node `118:1574`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { CountButton } from "@/components/ui";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `count` | `number` · `string` | — (필수) | 글자 뒤 배지에 보일 숫자 |
| `children` | `ReactNode` | — | 글자 |
| `type` | `button` · `submit` · `reset` | **`button`** | |
| 그 외 | `disabled`, `onClick` 등 `<button>` 속성 | | 그대로 전달 |

## 모양

| 항목 | 값 |
| --- | --- |
| 높이 | 32 (`--size-control-sm`) |
| 여백 | 좌우 12, 간격 6 |
| 모서리 | 6 (`--radius-xs`) |
| 배경 · 테두리 | `--color-bg-canvas` · 1px `--color-border-strong` |
| 글자 | `label/md-strong` 14·500, `--color-text-secondary` |
| 숫자 배지 | 높이 16(`--size-number`), 최소 너비 20(`--size-element-md`), 좌우 4, 모서리 full, `--color-bg-brand`, 글자 `label/sm-strong` 13·500 `--color-text-inverse` |
| hover | 10% 검정 레이어 (Figma에 없음, Button outline과 같은 방식) |
| disabled | 투명도 40% (Figma에 없음) |

- 숫자 배지는 Figma `Badge/Num` 모양을 이 컴포넌트 CSS 안에서 그립니다(`CountBadge`를 불러오지 않음).
- 예: '설계이력 2'.

## 접근성

- 버튼 이름은 글자와 숫자를 이어 읽습니다(예: "설계이력 2"). 숫자의 뜻이 분명하지 않으면 `aria-label`로 풀어 씁니다. 예: `aria-label="설계이력 2건"`
- 포커스 표시를 없애지 않습니다.

## 하면 안 되는 것

- 숫자 배지를 children 안에 직접 그리기 → `count`를 씁니다.
- `className`으로 색·높이·모서리를 바꾸기
