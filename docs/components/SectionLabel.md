# SectionLabel

> 파일: `src/components/patterns/SectionLabel/SectionLabel.tsx` (+ `SectionLabel.module.css`) · 가이드: `/guide/patterns/section-label` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `SectionLabel`(node `8:543`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { SectionLabel } from "@/components/patterns";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `label` | `string` | — (필수) | 그룹 제목 글자 (Figma `label`). 예: "진행 중인 업무" |
| 그 외 | `id` 등 `<p>` 속성 | | 그대로 전달. `children`은 받지 않습니다 |

## 모양

- 높이 36(`--size-control-md`), 좌우 12, 글자 `label/md-regular`(14·400) `--color-text-tertiary`. 폭은 `width: 100%`.
- Figma 컴포넌트 설명에는 `label/sm-strong`으로 적혀 있지만, 실제 레이어 스타일(`label/md-regular`)을 따랐습니다.
- Figma `state`는 `default` 하나뿐이라 Prop으로 만들지 않았습니다 (`docs/component_token.md` 7.1).

## 구성

- primitive 없음 (`<p>` 한 개)

## 접근성

- 누를 수 없는 표시 전용입니다.
- 그룹 이름을 화면낭독기로 알리려면 `id`를 주고 목록의 `aria-labelledby`로 연결합니다.

## 하면 안 되는 것

- 누를 수 있는 요소로 쓰기 (접기·펼치기가 필요하면 `Collapsible` 등)
- `className`으로 글자 색·크기 바꾸기
