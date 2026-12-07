# Avatar

> 파일: `src/components/ui/Avatar/Avatar.tsx` (+ `Avatar.module.css`) · 가이드: `/guide/avatar` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `Avatar`(node `11:1432`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { Avatar } from "@/components/ui";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `initial` | `string` | — | 이니셜 글자 (Figma `initial`, 예: "이"). `src`가 없을 때 표시 |
| `src` | `string` | — | 사진 주소. 있으면 사진(Figma `type=image`), 없으면 이니셜(Figma `type=initial`) |
| `alt` | `string` | — | 대체 텍스트. 사진은 `<img alt>`, 이니셜은 화면에 숨긴 글자로 읽힘. 없으면 장식 |
| 그 외 | `id` 등 `<span>` 속성 | | 그대로 전달 (`children`은 받지 않음) |

## Figma → 코드 이름

| Figma | 코드 |
| --- | --- |
| `type=initial` | `src` 없이 `initial` |
| `type=image` | `src` (+ `alt`) |
| `initial` (텍스트) | `initial` |

- Figma `type`은 HTML 속성과 겹치지 않도록 Prop으로 만들지 않았습니다(사용자 결정).

## 모양

| 종류 | 배경 | 내용 |
| --- | --- | --- |
| 이니셜 | `--color-bg-inverse` | 글자 `--color-text-inverse`, `label/md-strong` 14·500 |
| 사진 | `--color-bg-neutral` (사진을 불러오기 전 자리) | 사진이 원을 채움(`object-fit: cover`, 위 기준) |

- 32×32 원(`--spacing-32`, `--radius-full`).

## 접근성

- 옆에 이름이 함께 보이면 장식이라 `alt`를 비워 둡니다.
- 아바타만 단독으로 사람을 나타내면 `alt`에 이름을 줍니다. 이니셜일 때는 글자 대신 `alt`가 읽힙니다.

## 하면 안 되는 것

- `className`으로 크기·색 바꾸기
- 고객 일러스트에 쓰기 → `CustomerAvatar`를 씁니다.

## Figma와 다른 점

- Figma 사진 칸 배경 `#aebcc9`는 토큰에 없어 `--color-bg-neutral`로 대신했습니다. 사진이 원을 덮어 평소에는 보이지 않습니다.
- Figma 샘플 사진의 확대·위치(121% 등)는 그 사진에만 맞춘 값이라, 코드는 `object-fit: cover` + 위쪽 기준으로 어떤 사진이든 채웁니다.
- 가이드 샘플 사진: `src/assets/images/avatar-sample.png` (Figma 샘플 사진, 가이드 전용).
