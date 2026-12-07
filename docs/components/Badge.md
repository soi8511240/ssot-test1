# Badge

> 파일: `src/components/ui/Badge/Badge.tsx` (+ `Badge.module.css`) · 가이드: `/guide/badge` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `Badge`(node `7:47`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { Badge } from "@/components/ui";
```

상태·유형을 보여 주는 배지입니다. 누를 수 없는 표시 전용(`<span>`)입니다. 눌러서 고르는 칩은 `Chip`을 씁니다.

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `tone` | `ai` · `neutral` · `brand` · `danger` · `warning` · `success` | `neutral` | 의미 색 (`docs/component_token.md` 3장) |
| `shape` | `capsule`(높이 24) · `box`(20) | `capsule` | 외형 (`docs/component_token.md` 6장) |
| `children` | 글자 | — | 배지 글자 (Figma `label`) |
| 그 외 | `title`, `aria-*` 등 `<span>` 속성 | | 그대로 전달 |

- 기본 `tone`은 Figma 기본값(`ai`)이 아니라 `docs/component_token.md` 9.2 기본값(`neutral` + `capsule`)을 따릅니다.

## 모양

| tone | 배경 | 테두리 | 글자 | 쓰는 곳 |
| --- | --- | --- | --- | --- |
| `ai` | `--color-bg-canvas` | 1px `--gradient-brand` | `--color-text-brand` | AI에서 온 내용·기능 |
| `neutral` | `--color-bg-subtle` | 없음 | `--color-text-tertiary` | 대화 유형 등 중립 분류 |
| `brand` | `--color-bg-brand-subtle` | 없음 | `--color-text-brand` | AI 제안 강조 |
| `danger` | `--color-status-danger-bg` | 없음 | `--color-status-danger-text` | 오류·실패 |
| `warning` | `--color-status-warning-bg` | 없음 | `--color-status-warning-text` | 대기·확인 필요 |
| `success` | `--color-status-success-bg` | 없음 | `--color-status-success-text` | 완료·승인 |

| shape | 높이 | 좌우 여백 | 모서리 | 쓰는 곳 |
| --- | --- | --- | --- | --- |
| `capsule` | 24 | 8 | `--radius-full` | 기본 |
| `box` | 20 | 6 | 4 (`--radius-2xs`) | 표 셀 안 등 촘촘한 곳 |

- 글자는 `label/sm-regular`(13·400). 안에 아이콘을 넣으면 글자 색을 따르고 간격 4가 붙습니다.

## 접근성

- 상태는 **글자로** 적습니다. 색만으로 구분하지 않습니다.
- 안에 넣는 아이콘은 꾸밈이므로 `aria-hidden`을 붙입니다.
- 숫자만 있는 배지는 무엇의 개수인지 `aria-label`로 적습니다. 숫자 배지는 `CountBadge`를 먼저 검토합니다.

## 하면 안 되는 것

- `className`으로 색·높이·모서리·글자 크기 바꾸기 → `tone`·`shape`를 씁니다.
- `onClick`을 붙여 누르게 만들기 → 고르는 칩은 `Chip`, 동작은 `Button`
- AI와 관계없는 곳에 `tone="ai"` 쓰기
- 긴 문장 넣기 → 줄바꿈되지 않습니다(`nowrap`).
