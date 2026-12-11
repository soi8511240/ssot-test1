# WorkItem

> 파일: `src/components/patterns/WorkItem/WorkItem.tsx` (+ `WorkItem.module.css`) · 가이드: `/guide/patterns/work-item` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `WorkItem`(node `7:88`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { WorkItem } from "@/components/patterns";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `title` | `string` | — (필수) | 1줄 제목 "고객 · 목적" (Figma `title`). HTML `title` 속성 대신 씁니다 |
| `caption` | `string` | — (필수) | 2줄 캡션 "상태 · 날짜" (Figma `caption`) |
| `status` | `active` · `warning` · `success` | `active` | 캡션 앞 `StatusDot` 색 |
| `statusLabel` | `string` | — | 상태 점 대체 텍스트. 캡션에 상태가 글자로 있으면 비웁니다 |
| `selected` | `boolean` | `false` | 현재 열린 업무 (Figma `state=active`) → `aria-current="page"` |
| `asChild` | `boolean` | `false` | 내용 없는 링크(`<a href="…" />`)에 모양과 내용을 입힘 |
| `type` | `button` · `submit` · `reset` | **`button`** | `asChild`일 때는 붙지 않음 |
| 그 외 | `onClick` 등 `<button>` 속성 | | 그대로 전달 (`title` 제외) |

Export 타입: `WorkItemProps`, `WorkItemStatus`

## 모양

| 상태 | 배경 | 코드 |
| --- | --- | --- |
| default | 없음 | — |
| hover | `--color-bg-subtle` | `:hover` |
| selected | `--color-bg-brand-subtle` | `[aria-current="page"]` |

- 높이 64, 좌우 12, 줄 간격 4, 모서리 12. 1줄 `label/lg-regular` `--color-text-primary`, 2줄 상태 점 + 간격 6 + `label/sm-regular` `--color-text-secondary`.
- 폭은 `width: 100%`. 넘치는 글자는 줄마다 말줄임(가정).
- Figma 안의 상태 점은 6px이지만 `StatusDot` primitive는 8px이라 8px로 그립니다 (primitive를 덮어쓰지 않음).

## 구성

- `StatusDot` (primitive)

## 접근성

- 현재 업무는 `selected`로 표시합니다.
- 상태를 색으로만 알리지 않도록, 캡션에 상태 글자를 넣거나 `statusLabel`을 줍니다.
- 페이지 이동: `<WorkItem asChild title="…" caption="…"><Link to="…" /></WorkItem>`.

## 하면 안 되는 것

- `className`으로 색·높이 바꾸기
- 상태 점 크기를 `className`으로 줄이기 → `StatusDot`에 size가 필요하면 primitive 변경으로 제안합니다
