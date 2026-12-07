# WorkCard

> 파일: `src/components/patterns/WorkCard/WorkCard.tsx` (+ `WorkCard.module.css`) · 가이드: `/guide/patterns/work-card` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `WorkCard`(node `19:467`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { WorkCard } from "@/components/patterns";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `icon` | 아이콘 이름 | `plump-multiple-file` | 앞 아이콘 (44px) |
| `title` | `ReactNode` | (필수) | 고객 · 업무명 (Figma `title`) |
| `caption` | `ReactNode` | — | 상태 · 날짜 (Figma `caption`). 없으면 그리지 않음 |
| `actionLabel` | `string` | `이어서 진행` | 버튼 글자 |
| `actionAriaLabel` | `string` | — | 버튼 접근성 이름. 카드마다 버튼 글자가 같으므로 어느 업무인지 적음 |
| `onAction` | `() => void` | — | 버튼을 눌렀을 때 |
| 그 외 | `<div>` 속성 (`title` 제외) | | 바깥 `Card`에 그대로 전달 |

## 구성

| 영역 | 사용 컴포넌트 |
| --- | --- |
| 바깥 상자 | 공통 `Card` (테두리·배경·모서리·그림자는 Card 그대로) |
| 아이콘 | `Icon` size `lg`(44) |
| 제목 · 캡션 | label/lg-strong text/primary · label/sm-regular text/secondary, 간격 4 |
| 버튼 | `Button` solid md |

- 배치만 WorkCard에서 정합니다: 가로, 여백 20, 간격 16, 최소 높이 84, 최대 폭 `--size-content`(Figma 760).
- **Figma와 다른 점:** 현재 `Card`는 Figma 토큰이 아닌 예전 변수(`--border`, `--card`, `--shadow-sm`, 모서리 4px)를 써서 테두리 border/default · 모서리 16 · 그림자 shadow/neutral과 다르게 보입니다. 덮어쓰지 않았으며, `Card`를 Figma 토큰으로 맞추는 작업이 필요합니다.

## 접근성

- 버튼은 `actionAriaLabel`로 "정다영 종신보험 가입설계 이어서 진행"처럼 구분합니다.
- 카드 전체를 클릭 영역으로 만들지 않습니다 (`Card` 규칙). 동작은 버튼으로만.
- 목록은 `<ul>`/`<li>`로 감쌉니다.

## 하면 안 되는 것

- `className`으로 Card 테두리·그림자·모서리 바꾸기 (허용: 폭·배치)
- `<WorkCard onClick>`으로 카드 전체 누르기
