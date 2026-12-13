# EvidenceCard

> 파일: `src/components/patterns/EvidenceCard/EvidenceCard.tsx` (+ `EvidenceCard.module.css`) · 가이드: `/guide/patterns/evidence-card` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `EvidenceCard`(node `20:930`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { EvidenceCard } from "@/components/patterns";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `icon` | 아이콘 이름 | `plump-graph-bar-increase` | 앞 아이콘 (20px) |
| `text` | `ReactNode` | (필수) | 근거 문장 (Figma `text`) |
| `children` | `ReactNode` | — | 펼쳤을 때 보일 자세한 근거. 없으면 펼치기 버튼을 그리지 않음 |
| `open` / `onOpenChange` | `boolean` / `(open) => void` | — | 제어형 |
| `defaultOpen` | `boolean` | `false` | 비제어형 처음 상태 |
| `expandLabel` · `collapseLabel` | `string` | `근거 자세히 보기` · `근거 접기` | 펼치기 버튼 `aria-label` |
| 그 외 | `<div>` 속성 | | 바깥 `Accordion`에 전달 |

## 구성

| 영역 | 사용 컴포넌트 |
| --- | --- |
| 바깥 상자 · 접고 펴기 | 공통 `Accordion`(`type="single"` `collapsible`, 항목 1개) + `AccordionItem` + `AccordionContent` |
| 아이콘 | `Icon` size `sm`(20) |
| 근거 문장 | label/md-regular text/secondary |
| 펼치기 | `Button` `iconOnly` ghost sm round, 접힘 `maximize` / 펼침 `minimize` |

- 머리 줄 배치: 최소 높이 52, 여백 왼 20·오 8·위아래 8, 간격 16. 최대 폭 `--size-content`(Figma 760).
- `AccordionTrigger`는 줄 전체 모양(여백·배경)이라 쓰지 않고, 아이콘 버튼(`Button` `iconOnly`)이 `open`을 바꾸며 `aria-expanded`·`aria-controls`를 직접 붙입니다.
- **Figma와 다른 점:** 현재 `Accordion` 상자는 모서리 8px, 배경·그림자 없음이라 Figma(모서리 16, bg/canvas, `--shadow-neutral`)와 다릅니다. 덮어쓰지 않았으며 `Accordion`에 맞는 모양 추가가 필요합니다. Figma에는 펼친 모양이 없어 펼친 내용은 `AccordionContent` 기본 모양을 씁니다. 펼침 아이콘 `minimize`는 가정입니다.

## 접근성

- 펼치기 버튼에 `aria-expanded`·`aria-controls`가 붙고, 상태에 따라 `aria-label`이 바뀝니다.
- 아이콘은 `aria-hidden`입니다.

## 하면 안 되는 것

- `className`으로 Accordion 테두리·모서리·배경 바꾸기 (허용: 폭·배치)
- 펼칠 내용이 없는데 버튼만 두기 → `children`을 비우면 버튼이 사라집니다
