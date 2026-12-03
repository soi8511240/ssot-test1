# Button

> 파일: `src/components/ui/Button/Button.tsx` (+ `Button.module.css`) · 가이드: `/guide/button` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-03, Figma `Design-test` 반영). 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { Button } from "@/components/ui";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `variant` | `default` · `outline` · `soft` · `text` · `ghost` | `default` | 모양. `soft` = 연한 채움 + 브랜드 글자, `ghost` = 배경·테두리 없음 |
| `color` | `default` · `black` · `gray` · `grayBg` | `default` | 색 |
| `size` | `default`(높이 56) · `md`(48) · `sm`(32) | `default` | **글자 버튼** 크기. `ghost`는 글자가 있는 `<button>`일 때만 적용 (아이콘만 있는 ghost·`asChild` 링크는 적용 안 됨) |
| `iconSize` | `default`(40×40) · `md`(36×36) · `sm`(28×28) | — | **아이콘 전용 버튼** 크기(정사각형). 지정하면 `size`는 적용되지 않습니다 |
| `shape` | `capsule` · `rounded` · `square` | `capsule` | `capsule` = 끝까지 둥긂 / `rounded` = 둥근 사각(`size` default 16 · md 12) / `square` = 각진형(8). **`sm` + `rounded`는 쓰지 않음**(Figma 값 없음, 적용해도 capsule 모양) |
| `underline` | `boolean` | `false` | 밑줄 항상 표시. `variant="text"`일 때만 씀 |
| `type` | `button` · `submit` · `reset` | **`button`** | 폼 제출 버튼만 `type="submit"`을 명시합니다. `asChild`일 때는 붙지 않음 |
| `asChild` | `boolean` | `false` | 자식 요소(예: 링크)에 버튼 모양을 입힘 |
| 그 외 | `disabled`, `onClick` 등 `<button>` 속성 | | 그대로 전달 |

## 쓸 수 있는 조합 (가이드에 있는 것만)

| variant | color | 용도 |
| --- | --- | --- |
| `default` | `default` | 주요 동작 (다음, 확인, 가입 설계 저장) |
| `default` | `black` | 강조가 필요한 보조 동작 |
| `outline` | `default` | 보조 동작 (이전, 취소) |
| `outline` | `gray` · `grayBg` | 덜 중요한 동작, 아이콘 전용 사각 버튼 |
| `soft` | `default` | 연한 강조 동작, 입력창 안 작은 버튼 (인증요청 등) |
| `text` | `default` | 글자형 동작 (자세히 보기). 밑줄을 항상 보이려면 `underline` |
| `ghost` | `default` | 아이콘 동작 (닫기 등), 배경 없는 글자 버튼 |

- 위 표에 없는 조합(예: `ghost` + `black`)은 쓰지 않습니다. 필요하면 가이드에 먼저 추가합니다.
- `shape="rounded"`는 화면 하단 최종 동작(Figma CTA)에 씁니다. 기본 `capsule`은 보조 동작(Figma Action)에 씁니다.
- 아이콘 전용 버튼은 위 조합에 `iconSize`를 더해 씁니다. 예: `variant="outline" color="gray" iconSize="md"` (가이드 "iconSize" 예시)

## 글자

> 텍스트 스타일 토큰(`docs/design_token.md` 2장). Figma `button/cta`·`button/action` 기준.

| 조합 | 토큰 | 값 |
| --- | --- | --- |
| `shape="rounded"` + `size="default"` (CTA Large) | `heading-medium` | 18px · 800 |
| `shape="rounded"` + `size="md"` (CTA Medium) | `heading-small` | 16px · 800 |
| 그 밖의 `size="default"`·`"md"` (Action Medium, `text`·`ghost` 포함) | `body-large-bold` | 16px · 700 |
| `size="sm"` (Action Small) | `body-small-bold` | 13px · 700 |

- 아이콘이 함께 있는 버튼도 같은 굵기(700)입니다. `variant="text"`도 `size`를 따릅니다.

## 접근성

- `type` 기본값이 `button`이라 폼 안에 두어도 실수로 제출되지 않습니다. **폼 제출 버튼은 반드시 `type="submit"`을 적습니다.** (적지 않으면 Enter·클릭으로 제출되지 않음)
- 아이콘만 있는 버튼(`iconSize` 사용)은 `aria-label`이 필수입니다. 예: `<Button variant="ghost" iconSize="sm" aria-label="닫기"><Icon name="btn-close" aria-hidden /></Button>`
- 사용할 수 없는 상태는 `disabled` 속성으로 표시합니다. 색만 흐리게 바꾸지 않습니다.
- 포커스 표시(`:focus-visible`)를 없애지 않습니다.
- 페이지 이동은 `<Button asChild><Link to="…">…</Link></Button>`로 링크 의미를 유지합니다. `onClick`으로 `navigate`만 하는 버튼으로 만들지 않습니다.

## 하면 안 되는 것

- `className`으로 색·높이·글자 크기·모서리를 바꾸기 → `variant`·`size`·`shape`·`color`를 쓰거나 새 variant를 추가합니다.
    - 금지: `<Button className="bg-red-500 h-12 rounded-none">`
    - 허용: `<Button className="w-full">` (배치), 감싼 부모의 `gap-2`
- 버튼 대신 `<div onClick>` · `<span onClick>` 쓰기
- 한 화면에 주요 버튼(`variant="default"`)을 여러 개 나란히 두기 → 하나만 주요, 나머지는 `outline`
