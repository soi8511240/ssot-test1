# InfoRow

> 파일: `src/components/patterns/InfoRow/InfoRow.tsx` (+ `InfoRow.module.css`) · 가이드: `/guide/patterns/info-row` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `InfoRow`(node `8:981`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { InfoRow } from "@/components/patterns";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `label` | `ReactNode` | (필수) | 키 (Figma `label`) |
| `value` | `ReactNode` | (필수) | 값 (Figma `value`) |
| 그 외 | `<div>` 속성 | | 그대로 전달 |

- Figma `state`는 `default` 하나뿐이라 Prop이 없습니다.

## 구성

- 프리미티브 없음. `<div>` 안에 `<dt>`(키) + `<dd>`(값).
- 가로, 간격 12, 글자 label/md-regular. 키 text/tertiary 폭 84 고정, 값 text/primary(길면 줄바꿈).
- 키 폭 84에 맞는 크기 토큰이 없어 컴포넌트 안 변수 `--info-row-label-width`로 둡니다.
- 폭은 부모를 따릅니다 (Figma 440).

## 접근성

- `<dt>`·`<dd>`로 그리므로 **반드시 `<dl>`로 감쌉니다.** 행 사이 간격은 `<dl className="flex flex-col gap-2">`처럼 감싼 쪽에서 정합니다.

## 하면 안 되는 것

- `<dl>` 없이 단독으로 쓰기
- `className`으로 키 폭·색 바꾸기
