# BrandMark

> 파일: `src/components/ui/BrandMark/BrandMark.tsx` (+ `BrandMark.module.css`) · 가이드: `/guide/brand-mark` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `BrandMark`(node `169:11674`), 2026-12-07. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { BrandMark } from "@/components/ui";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `variant` | `ai` · `work` | `ai` | 마크 종류 |
| `alt` | `string` | `""` (장식) | 대체 텍스트 |
| 그 외 | `id` 등 `<img>` 속성 | | 그대로 전달 (`src`·`width`·`height`는 받지 않음) |

## Figma → 코드 이름

| Figma | 코드 | 그림 파일 |
| --- | --- | --- |
| `type=ai` (node `8:452`) | `variant="ai"` | `src/assets/images/brand-mark-ai.svg` |
| `type=work` (node `169:11667`) | `variant="work"` | `src/assets/images/brand-mark-work.svg` |

- Figma `type`은 HTML 속성과 겹치지 않도록 `variant`로 바꿨습니다(사용자 결정).

## 모양

- 36×36(`--size-control-md`) `<img>`.
- `ai`: Brand 그라데이션(`gradient/brand`) 육각형 + 흰 AI 아이콘. `work`: 회색 원 + 흰 W.
- 그림은 Figma 변형 노드를 SVG로 내보낸 것에서 마크 레이어만 남겼습니다(캔버스 배경·프레임 제거, 경로·색은 원본 그대로). 그림 안 색은 SVG 파일에 들어 있어 다크모드에서 바뀌지 않습니다.

## 접근성

- AI 메시지 앞·GNB 로고 옆처럼 글자와 함께 쓰면 장식이라 `alt`를 비워 둡니다(기본값).
- 마크만 단독으로 의미를 가지면 `alt`를 줍니다(예: `alt="AI"`).

## 하면 안 되는 것

- `className`으로 크기 바꾸기
- 버튼 아이콘으로 쓰기 → 아이콘은 `Icon`을 씁니다.
