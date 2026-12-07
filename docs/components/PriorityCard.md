# PriorityCard

> 파일: `src/components/patterns/PriorityCard/PriorityCard.tsx` (+ `PriorityCard.module.css`) · 가이드: `/guide/patterns/priority-card` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `PriorityCard`(node `23:1060`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { PriorityCard } from "@/components/patterns";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `order` | `number` · `string` | (필수) | 순번 (`CountBadge`의 `count`) |
| `text` | `ReactNode` | (필수) | 할 일 (Figma `text`) |
| `linkLabel` | `ReactNode` | — | 바로가기 글자. 없으면 그리지 않음 |
| `linkHref` | `string` | — | 주면 `LinkButton asChild` + `<a href>`로 그림 (페이지 이동) |
| `onLinkClick` | `() => void` | — | 바로가기를 눌렀을 때 |
| 그 외 | `<div>` 속성 | | 그대로 전달 |

## 구성

| 영역 | 사용 컴포넌트 |
| --- | --- |
| 순번 | `CountBadge` tone brand |
| 할 일 | label/lg-strong text/primary |
| 바로가기 | `LinkButton` tone neutral |

- 상자: 최소 높이 52, 여백 왼 20·오 16·위아래 8, 간격 16, 모서리 16, 테두리 border/brand, 그림자 `--shadow-brand`, 최대 폭 `--size-content`(Figma 760).
- React Router 링크가 필요하면 페이지에서 `linkHref` 대신 직접 구성하지 말고, 필요 시 Prop 추가를 요청합니다.

## 접근성

- 우선순위 목록은 `<ol>`/`<li>`로 감쌉니다. 순번 배지는 글자로 읽힙니다.
- 바로가기 글자가 카드마다 같으면(예: "자세히") 어느 할 일인지 알 수 있는 글자로 씁니다.

## 하면 안 되는 것

- 카드 전체를 클릭 영역으로 만들기 → 동작은 LinkButton으로만
- `className`으로 테두리·그림자·모서리 바꾸기 (허용: 폭·배치)
