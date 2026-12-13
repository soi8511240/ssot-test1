# Divider

> 파일: `src/components/ui/Divider/Divider.tsx` (+ `Divider.module.css`) · 가이드: `/guide/a2ui/divider` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-11). **a2ui 전용**: a2ui 기본 카탈로그 `Divider`를 그리는 구분선입니다 (`docs/a2ui.md`). Radix `Separator` 기반.

```tsx
import { Divider } from "@/components/ui";
```

## Props

| Prop | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `orientation` | `horizontal` · `vertical` | `horizontal` | 선 방향 (a2ui `axis` → `orientation`) |
| `decorative` | `boolean` | `true` | `true`면 장식(화면낭독기가 읽지 않음), `false`면 `role="separator"` |
| 그 외 | `id`·`aria-*` 등 `<div>` 속성 | | 그대로 전달 |

- 색은 `--color-border-default`, 두께 1px입니다.
- 세로선은 부모(`Row` 등)의 높이를 따라갑니다(최소 16px).

## 접근성

- 보기 좋게 나누기만 하면 기본값(`decorative`)을 씁니다. 내용 묶음의 경계라는 뜻을 전해야 하면 `decorative={false}`를 줍니다.

## 하면 안 되는 것

- 여백을 만들려고 Divider를 쓰기 → 간격은 부모 배치(`Row`·`Column`)에서 만듭니다.
