# UserProfile

> 파일: `src/components/patterns/UserProfile/UserProfile.tsx` (+ `UserProfile.module.css`) · 가이드: `/guide/patterns/user-profile` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `UserProfile`(node `81:1565`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { UserProfile } from "@/components/patterns";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `name` | `string` | — (필수) | 사용자 이름 (Figma `name`). 예: "이생명 FC" |
| `avatarSrc` | `string` | — | 아바타 사진. 없으면 `avatarInitial`로 이니셜 아바타 |
| `avatarInitial` | `string` | — | 사진이 없을 때 이니셜. 예: "이" |
| `type` | `button` · `submit` · `reset` | **`button`** | |
| 그 외 | `onClick`, `aria-haspopup`, `aria-expanded` 등 `<button>` 속성 | | 그대로 전달. `children`은 받지 않습니다 |

## 모양

- 높이 44, 좌우 8, 간격 8, 모서리 12. Avatar 32 + 이름(`label/md-strong` `--color-text-primary`) + 간격 4 + `chevron-down` 16.
- hover(Figma `state=hover`): `--color-bg-neutral` (`:hover`).

## 구성

- `Avatar`, `Icon` (primitive)

## 접근성

- 이름이 옆에 보이므로 아바타는 장식(alt 없음)입니다.
- 펼쳐지는 메뉴는 포함하지 않습니다. 메뉴를 열면 사용하는 쪽에서 `aria-haspopup="menu"`, `aria-expanded`를 넘깁니다.

## 하면 안 되는 것

- `className`으로 색·높이 바꾸기
- 아바타를 다른 크기로 덮어쓰기
