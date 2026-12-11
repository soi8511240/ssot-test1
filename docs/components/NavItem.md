# NavItem

> 파일: `src/components/patterns/NavItem/NavItem.tsx` (+ `NavItem.module.css`) · 가이드: `/guide/patterns/nav-item` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `NavItem`(node `7:70`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { NavItem } from "@/components/patterns";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `icon` | 아이콘 이름 (`Icon`의 `name`) | — (필수) | 글자 앞 아이콘 22px. 예: `comment` |
| `children` | `ReactNode` | — | 메뉴 글자 (Figma `label`) |
| `selected` | `boolean` | `false` | 현재 메뉴 (Figma `state=active`) → `aria-current="page"` |
| `asChild` | `boolean` | `false` | 자식 요소(링크)에 모양을 입힘. 아이콘은 링크 안 글자 앞에 붙습니다 |
| `type` | `button` · `submit` · `reset` | **`button`** | `asChild`일 때는 붙지 않음 |
| 그 외 | `onClick` 등 `<button>` 속성 | | 그대로 전달 |

## 모양

| 상태 | 배경 | 코드 |
| --- | --- | --- |
| default | 없음 | — |
| hover | `--color-bg-subtle` | `:hover` |
| selected | `--color-bg-brand-subtle` | `[aria-current="page"]` |

- 높이 44(`--size-control-lg`), 좌우 12, 간격 8, 모서리 12(`--radius-md`), 글자 `label/lg-regular` `--color-text-primary`, 아이콘 22 `--color-icon-primary`.
- Figma 폭 264는 고정하지 않고 `width: 100%`로 부모(사이드바) 폭을 따릅니다.

## 구성

- `Icon` (primitive)

## 접근성

- 메뉴 묶음은 `<nav aria-label="…">`로 감쌉니다.
- 현재 메뉴는 `selected`로 표시합니다 (`aria-current="page"`). 색만 바꾸지 않습니다.
- 페이지 이동은 `<NavItem asChild icon="…"><Link to="…">…</Link></NavItem>`로 링크 의미를 유지합니다.
- 포커스 표시는 안쪽 2px 선(`outline-offset: -2px`)이라 사이드바 스크롤 영역에서 잘리지 않습니다.

## 하면 안 되는 것

- `className`으로 색·높이·글자 크기 바꾸기 (배치용 `className`만 허용)
- `<div onClick>`으로 메뉴 만들기
- 아이콘을 `children` 안에 직접 넣기 → `icon` Prop을 씁니다
