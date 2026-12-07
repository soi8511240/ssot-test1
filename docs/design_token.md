---
status: 초안 # 임시 | 초안 | 확정 | 동결
---

# 디자인 토큰 (Design Token)

> 이 문서는 **색상·폰트·간격 토큰과 사용 규칙**을 정의합니다. 화면 구조·컴포넌트 명세 등 나머지 설계는 `docs/design.md`, React 코드 작성 규칙은 `docs/stack.md`를 따릅니다.
> 기준: Figma `Test-AI-Native-Sales`의 변수·스타일 (2026-12-07 내보낸 `tokens.json` 130개와 대조). 이름은 Figma 이름을 그대로 씁니다.
> 값은 폰트(2장)가 `src/assets/styles/_font.css`, 나머지(색상·간격·모서리·크기·효과)가 `src/assets/styles/_color.css`에 있습니다.
> 마지막 수정: 2026-12-07

---

## 1. 색상 토큰

> CSS 변수 이름은 Figma 변수 이름의 `/`를 `-`로 바꾼 것입니다(`color/bg/brand` → `--color-bg-brand`).
> Tailwind 클래스는 `bg-`·`text-`·`border-` 등 뒤에 `--color-` 다음 이름을 그대로 붙입니다. 예: `bg-bg-brand`, `text-text-primary`, `border-border-default`, `text-icon-subtle`, `bg-status-success-bg`.
> 색상 모드는 라이트 하나입니다. Figma에 다크 모드가 없어 다크 값을 두지 않으며, `.dark` 클래스가 붙어도 색이 바뀌지 않습니다.

### 1.1 primitive

원래 색 값(hex)입니다. 화면·컴포넌트에서 직접 쓰지 않고 1.2 semantic 토큰이 참조합니다. Tailwind 클래스는 만들지 않습니다.

| 계열 | 토큰 `--color-{계열}-{단계}`: 값 |
| --- | --- |
| gray | `0` #ffffff · `50` #f5f7fa · `75` #eaeff5 · `100` #e1e8f2 · `200` #cad6e2 · `300` #a2adb8 · `400` #8c98a3 · `500` #6d7882 · `700` #464c53 · `900` #1e2124 |
| blue | `50` #ebf5ff · `300` #5fa1f7 · `500` #2378e7 · `700` #235fad · `900` #053961 |
| green | `50` #effaf4 · `300` #4aac7b · `400` #08cc6a · `500` #0d9f65 · `700` #087a4c |
| amber | `50` #fff7e0 · `500` #f5a300 · `700` #965900 |
| red | `50` #fbeff0 · `500` #d63d4c · `700` #7a1f28 |
| alpha | `--color-alpha-black-10`: #000000 10% |

### 1.2 semantic

화면과 컴포넌트는 이 토큰만 씁니다. 용도는 Figma 변수 설명입니다(설명이 없는 것은 `—`).

**배경 `--color-bg-*`**

| 토큰 | 참조 | 값 | 용도 |
| --- | --- | --- | --- |
| `--color-bg-canvas` | gray-0 | #ffffff | 메인 영역·카드·테이블 바디 |
| `--color-bg-subtle` | gray-50 | #f5f7fa | 테이블 헤더·정보 패널 |
| `--color-bg-neutral` | gray-75 | #eaeff5 | 중립 배지 |
| `--color-bg-disabled` | gray-200 | #cad6e2 | 비활성 버튼·토글 배경 |
| `--color-bg-brand` | blue-500 | #2378e7 | Primary 버튼·전송 버튼 |
| `--color-bg-brand-strong` | blue-700 | #235fad | 브랜드 강조 배경 (CountBadge 등) |
| `--color-bg-brand-subtle` | blue-50 | #ebf5ff | 사용자 말풍선·AI 배지 |
| `--color-bg-inverse` | gray-900 | #1e2124 | 아바타 |
| `--color-bg-hover-overlay` | alpha-black-10 | #000000 10% | 채워진 버튼 hover 때 위에 덮는 10% 검정 레이어 |

**글자 `--color-text-*`**

| 토큰 | 참조 | 값 | 용도 |
| --- | --- | --- | --- |
| `--color-text-primary` | gray-900 | #1e2124 | 본문·제목 |
| `--color-text-secondary` | gray-700 | #464c53 | 보조 텍스트·버튼 라벨·상태 캡션 |
| `--color-text-tertiary` | gray-500 | #6d7882 | 섹션 라벨·표 헤더·키 라벨 |
| `--color-text-placeholder` | gray-400 | #8c98a3 | 입력창 플레이스홀더 |
| `--color-text-brand` | blue-700 | #235fad | AI 제안 강조 텍스트 |
| `--color-text-on-brand-subtle` | blue-900 | #053961 | 말풍선 텍스트 |
| `--color-text-inverse` | gray-0 | #ffffff | Primary 버튼·아바타 텍스트 |
| `--color-text-inverse-accent` | green-400 | #08cc6a | — |

**테두리 `--color-border-*`**

| 토큰 | 참조 | 값 | 용도 |
| --- | --- | --- | --- |
| `--color-border-subtle` | gray-75 | #eaeff5 | 카드 안 약한 구분선 |
| `--color-border-default` | gray-100 | #e1e8f2 | 구분선·테이블·입력창 |
| `--color-border-strong` | gray-200 | #cad6e2 | outline 버튼 테두리 |
| `--color-border-brand` | blue-500 | #2378e7 | AI 제안 카드 테두리 |
| `--color-border-active` | gray-700 | #464c53 | 포커스·선택된 입력 테두리 |
| `--color-border-error` | red-500 | #d63d4c | 오류 입력 테두리 |

**아이콘 `--color-icon-*`**

| 토큰 | 참조 | 값 | 용도 |
| --- | --- | --- | --- |
| `--color-icon-primary` | gray-900 | #1e2124 | 진한 아이콘 (헤더·리스트 주요 아이콘) |
| `--color-icon-default` | gray-700 | #464c53 | 기본 아이콘 |
| `--color-icon-subtle` | gray-400 | #8c98a3 | 보조 아이콘 (chevron·메타 정보) |
| `--color-icon-faint` | gray-200 | #cad6e2 | 비활성·장식용 아이콘 |
| `--color-icon-brand` | blue-700 | #235fad | 브랜드 강조 아이콘 (AI 관련) |
| `--color-icon-inverse` | gray-0 | #ffffff | 브랜드 배경 위 아이콘 |

**상태 `--color-status-{상태}-{역할}`**

| 상태 | `-base` (점·아이콘·강조) | `-text` (배지 글자) | `-bg` (배지 배경) | 그 밖 |
| --- | --- | --- | --- | --- |
| `success` 완료 | green-500 #0d9f65 | green-700 #087a4c | green-50 #effaf4 | `-chart` green-300 #4aac7b |
| `warning` 대기·주의 | amber-500 #f5a300 | amber-700 #965900 | amber-50 #fff7e0 (조건 칩 배경 포함) | — |
| `danger` 오류·위험 | red-500 #d63d4c | red-700 #7a1f28 | red-50 #fbeff0 | — |
| `info` 진행·정보 | blue-500 #2378e7 | blue-700 #235fad | blue-50 #ebf5ff | — |

- 전체 값은 `/guide/color`에서 확인합니다.

## 2. 폰트

- **글꼴:** Noto Sans KR 하나 (`--font-family-base`). 패키지 `@fontsource-variable/noto-sans-kr`(가변 글꼴, SIL OFL)를 `_font.css`에서 불러오며, 폰트 파일을 저장소에 따로 두지 않습니다.
- **굵기:** 4단계만 씁니다. 이 밖의 굵기는 쓰지 않습니다.

| 토큰 | 값 | Figma 스타일 | Tailwind |
| --- | --- | --- | --- |
| `--font-weight-demilight` | 350 | DemiLight | `font-demilight` |
| `--font-weight-regular` | 400 | Regular | `font-regular` |
| `--font-weight-medium` | 500 | Medium | `font-medium` |
| `--font-weight-bold` | 700 | Bold | `font-bold` |

- **크기:** `--font-size-13` · `-14` · `-16` · `-18` · `-24` · `-32` (px). 텍스트 스타일이 참조합니다.
- **텍스트 스타일 토큰:** Figma 이름 `그룹/크기-굵기`의 `/`를 `-`로 바꿔 `--text-{이름}`으로 둡니다. 한 토큰에 크기·줄 높이·굵기가 함께 들어 있고, 자간은 모두 0입니다. 굵기 이름은 light(350) · regular(400) · strong(500) · heavy(700)입니다.

| 토큰 (Tailwind 클래스 `text-*`) | 크기 | 굵기 | 줄 높이 |
| --- | --- | --- | --- |
| `display-md-regular` · `display-md-heavy` | 32 | 400 · 700 | 1.3 |
| `display-sm-strong` | 24 | 500 | 1.4 |
| `heading-md-light` · `heading-md-strong` · `heading-md-heavy` | 18 | 350 · 500 · 700 | 1.42 |
| `body-lg-light` · `body-lg-strong` | 16 | 350 · 500 | 1.6 |
| `body-md-regular` · `body-md-strong` | 14 | 400 · 500 | 1.6 |
| `label-lg-regular` · `label-lg-strong` | 16 | 400 · 500 | 1.4 |
| `label-md-regular` · `label-md-strong` · `label-md-heavy` | 14 | 400 · 500 · 700 | 1.4 |
| `label-sm-regular` · `label-sm-strong` | 13 | 400 · 500 | 1.4 |

- 줄 높이는 Figma %를 배수로 옮겼습니다(142% → 1.42).
- **사용:** 페이지·가이드는 Tailwind 클래스(`text-body-md-strong`), CSS module은 `font-size: var(--text-X); line-height: var(--text-X--line-height); font-weight: var(--text-X--font-weight);`. 글자 크기·굵기를 px로 새로 적지 않습니다.
- Figma 텍스트 스타일에 없는 크기(12·20px 등)는 토큰으로 만들지 않고, 해당 화면 작업 때 확인합니다.
- 전체 값은 `/guide/font`에서 확인합니다.

## 3. 색상 사용

- 색상은 하드코딩하지 않고 1.2 semantic 토큰(`var(--color-text-primary)` 등)이나 대응하는 Tailwind 색(`text-text-primary` 등)을 씁니다. 1.1 primitive와 hex를 직접 쓰지 않습니다.
- 칠하는 곳에 맞는 분류를 씁니다: 글자 `text`, 배경 `bg`, 선 `border`, 아이콘 `icon`, 상태 표시 `status`. 같은 색이라도 분류가 다르면 다른 토큰을 씁니다(예: 브랜드 배경 `--color-bg-brand`, 브랜드 글자 `--color-text-brand`).
- 채워진 버튼의 hover는 색을 바꾸지 않고 `--color-bg-hover-overlay`를 위에 덮습니다.

## 4. 반응형 기준

- `docs/stack.md` 13장 반응형 항목을 참조합니다.

## 5. 간격

- 간격은 Figma spacing 토큰 12단계만 씁니다. Tailwind 간격 클래스(`gap-*`, `space-*`, `m*-*`, `p*-*`)는 아래 숫자만 쓰고, CSS 파일에서는 `var(--spacing-N)`을 씁니다.

| 토큰 | 값 | Tailwind 숫자 | 용도 |
| --- | --- | --- | --- |
| `--spacing-0` | 0 | `0` | — |
| `--spacing-2` | 2px | `0.5` | — |
| `--spacing-4` | 4px | `1` | — |
| `--spacing-6` | 6px | `1.5` | — |
| `--spacing-8` | 8px | `2` | — |
| `--spacing-12` | 12px | `3` | — |
| `--spacing-16` | 16px | `4` | — |
| `--spacing-20` | 20px | `5` | — |
| `--spacing-24` | 24px | `6` | — |
| `--spacing-32` | 32px | `8` | — |
| `--spacing-40` | 40px | `10` | 섹션 간격·큰 좌우 여백 |
| `--spacing-48` | 48px | `12` | 페이지 위아래 여백 |

- CSS 변수의 숫자는 px이고 Tailwind 숫자는 4px 단위라서 서로 다릅니다(`--spacing-16` = `p-4`). Tailwind 간격 단위(`--spacing`)는 바꾸지 않습니다.
- 12단계로 표현할 수 없는 간격이 디자인에 있으면 임의 값(`gap-[13px]` 등)을 쓰지 않고 사용자에게 확인합니다.

## 6. 모서리

| 토큰 | 값 | Tailwind | 용도 |
| --- | --- | --- | --- |
| `--radius-none` | 0 | `rounded-none` | — |
| `--radius-2xs` | 4px | `rounded-2xs` | 체크박스·작은 배지 |
| `--radius-xs` | 6px | `rounded-xs` | 작은 컨트롤 |
| `--radius-sm` | 8px | `rounded-sm` | — |
| `--radius-md` | 12px | `rounded-md` | — |
| `--radius-lg` | 16px | `rounded-lg` | — |
| `--radius-xl` | 24px | `rounded-xl` | — |
| `--radius-full` | 999px | `rounded-full` | — |

- Tailwind 기본 모서리 단계는 지우고 이 8개만 둡니다. Tailwind `rounded-*` 이름은 같아도 값이 기본값과 다릅니다(예: `rounded-md` = 12px).

## 7. 크기

| 토큰 | 값 | 용도 |
| --- | --- | --- |
| `--size-sidebar` | 280px | 사이드바 너비 |
| `--size-header` | 68px | 화면 헤더 높이 |
| `--size-content` | 760px | 본문(대화) 너비 |
| `--size-control-lg` · `-md` · `-sm` | 44 · 36 · 32px | 컨트롤 높이 |
| `--size-element-lg` · `-md` | 24 · 20px | 아이콘·작은 요소 |
| `--size-number` | 16px | 숫자 배지 |

- Figma에서 크기 토큰은 너비·높이에만 쓰도록 범위가 정해져 있습니다. CSS 파일에서 `var(--size-*)`로 쓰고, Tailwind 클래스는 만들지 않습니다.
- 용도 열은 이름에서 읽은 것입니다(Figma 설명은 `control-sm`·`element-*`·`number`에만 있음).

## 8. 효과

| 토큰 | 값 | Tailwind |
| --- | --- | --- |
| `--shadow-composer` | 0 4px 12px 0 #3d588f 12% | `shadow-composer` |
| `--shadow-brand` | 0 2px 4px 0 #235fad 12% | `shadow-brand` |
| `--shadow-neutral` | 0 2px 4px 0 #191e26 4% | `shadow-neutral` |
| `--gradient-brand` | 135deg, #02d3c4 0% → #30a7f6 50% → #4985fd 100% | `bg-(image:--gradient-brand)` |

- Figma 그림자·그라데이션에는 CSS 변수 이름이 없어, Figma 이름(`shadow/composer`, `gradient/brand`)의 `/`를 `-`로 바꿔 지었습니다.

## 9. 토큰 변경 관리

- 토큰 값·이름을 바꾸거나 추가할 때는 이 문서를 먼저 고치고(수정 수준은 이 문서의 상태에 따름, `docs/phase.md` 4.2), 같은 작업에서 `_color.css`·`_font.css`와 가이드(`/guide/color`, `/guide/font`)를 맞춥니다. (`AGENTS.md` 5장)
- Figma에서 토큰을 다시 내보내면 이 문서와 대조해 차이를 보고하고, 승인받은 뒤 반영합니다.
- 색이 바뀌어 컴포넌트 토큰(`docs/component_token.md` 2장 color)의 의미에 영향이 있으면 같은 작업에서 그 문서도 맞춥니다.
- 결정 기록은 `AGENTS.md` 5장을 따릅니다.
