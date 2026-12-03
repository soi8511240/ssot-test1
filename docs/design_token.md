---
status: 초안 # 임시 | 초안 | 확정 | 동결
---

# 디자인 토큰 (Design Token)

> 이 문서는 **색상·폰트·간격 토큰과 사용 규칙**을 정의합니다. 화면 구조·컴포넌트 명세 등 나머지 설계는 `docs/design.md`, React 코드 작성 규칙은 `docs/stack.md`를 따릅니다.
> 마지막 수정: 2026-12-03

---

## 1. 색상 토큰

> 토큰은 `src/assets/styles/_color.css`(색상), `_font.css`(폰트)에 정의합니다. Tailwind에서는 `@theme inline` 별칭으로 `text-primary`, `bg-base`, `border-line01` 등으로 사용합니다.
> `.dark` 클래스가 붙으면 같은 토큰 이름으로 다크 값이 적용됩니다.

| 토큰 | 역할 (의미·기능) | 라이트 | 다크 | Tailwind 별칭 |
| --- | --- | --- | --- | --- |
| `--primary` | 브랜드 주 색. 강조 글자·선택 상태·활성 표시 | `#00997a` | `#04bc90` | `primary` |
| `--font-b` | 기본 글자 (본문·제목) | `#1f2533` | `#ffffff` | `font-b` |
| `--font-g` | 보조 글자 (설명·라벨·부가 정보) | `#7a8599` | `#8d9199` | `font-g` |
| `--font-lg` | 흐린 글자 (placeholder·비활성) | `#aab2bd` | `#5e6166` | `font-lg` |
| `--font-w` | 반전 글자·채움. 진한 배경(primary·gradient 버튼 등) 위 글자, 체크박스 등 컨트롤 안쪽 채움 | `#ffffff` | `#17181a` | `font-w` |
| `--bg-base` | 기본 배경 (카드·패널·입력창 등 콘텐츠 면) | `#ffffff` | `#17181a` | `base` |
| `--bg-container` | 페이지 바탕 배경 (레이아웃 본문 영역 뒤). 슬라이더 트랙 | `#ebf0f5` | `#000000` | `container` |
| `--bg-box` | 약한 강조 배경 (박스·hover·선택 메뉴) | `#f5f8fa` | `#222426` | `box` |
| `--bg-row` | 표 행 배경 | `#ffffff` | `#222426` | `row` |
| `--blue` / `--red` / `--purple` / `--yellow` | 상태 색 (글자·테두리·점). `--red`는 오류·필수 표시 | 상태 색 | 상태 색 | 같은 이름 |
| `--green-50` ~ `--gray-50` | 상태 배경 (Chip 등 상태 표시의 연한 바탕). 같은 계열 상태 색과 짝으로 사용 | 상태 배경 | 상태 배경 | 같은 이름 |
| `--line01` | 약한 구분선·비활성 바탕 (비활성 입력창·체크박스 배경 등) | `#ebf0f5` | `#2d2f33` | `line01` |
| `--line02` | 기본 테두리·구분선 (레이아웃 헤더·푸터, Accordion, 표 등) | `#dde4eb` | `#363940` | `line02` |
| `--btn-b` | 진한 버튼·선택 표시 배경 (DatePicker 선택일, Pagination 현재 페이지) | `#1f2533` | `#ffffff` | `btn-b` |
| `--btn-g` | 회색 테두리·아이콘 (outline 버튼 테두리, 체크박스 테두리) | `#b8c2cc` | `#767980` | `btn-g` |
| `--gradient` | 주요 버튼·활성 탭 배경 (`--gr01` → `--gr02`) | `--gr01` → `--gr02` | (라이트와 같음) | `gradient` |

- 역할은 현재 공통 컴포넌트의 사용처를 기준으로 적었습니다. 새 화면에서도 같은 역할에 같은 토큰을 씁니다.
- 전체 값은 `/guide/color`에서 확인합니다.

## 2. 폰트

> 기준: Figma `Design-test` 로컬 텍스트 스타일 20개 (2026-12-03 확인). 값은 `src/assets/styles/_font.css`.

- **글꼴:** NanumSquare Neo 하나 (`--font-ai`). 네이버 공식 배포본(© NAVER Corp.)의 굵기별 TTF 3개 — `src/assets/fonts/NanumSquareNeo-bRg.ttf`(400) · `-cBd.ttf`(700) · `-dEb.ttf`(800). 다른 굵기(Light·Heavy)·가변·OTF 파일은 두지 않습니다.
- **굵기:** 400(Regular) · 700(Bold) · 800(ExtraBold) 세 단계만 씁니다. 500·600은 쓰지 않습니다.
- **텍스트 스타일 토큰:** Figma 이름의 `/`를 `-`로 바꿔 `--text-{이름}`으로 둡니다. 한 토큰에 크기·줄 높이·자간·굵기가 함께 들어 있습니다.

| 토큰 (Tailwind 클래스 `text-*`) | 크기 | 굵기 | 줄 높이 | 자간 |
| --- | --- | --- | --- | --- |
| `display-large` · `display-medium` · `display-small` | 44 · 32 · 28 | 800 | 1.4 | 0 |
| `heading-xlarge` | 24 | 800 | 1.4 | 0 |
| `heading-large` · `heading-medium` · `heading-small` · `heading-xsmall` | 20 · 18 · 16 · 14 | 800 | 1.5 | 0 |
| `body-xlarge` / `body-xlarge-bold` | 20 | 400 / 700 | 1.5 | 0 |
| `body-large` / `body-large-bold` | 16 | 400 / 700 | 1.5 | -0.02em |
| `body-medium` / `body-medium-bold` | 14 | 400 / 700 | 1.5 | -0.02em |
| `body-medium-compact` / `body-medium-bold-compact` | 14 | 400 / 700 | 1.3 | -0.02em |
| `body-small` / `body-small-bold` | 13 | 400 / 700 | 1.5 | -0.02em |
| `body-xsmall` / `body-xsmall-bold` | 12 | 400 / 700 | 1.5 | -0.02em |

- 줄 높이는 Figma %를 배수로 옮겼습니다(140% → 1.4).
- 자간: Figma -2%를 `-0.02em`으로 옮겼습니다. 글자 사이 간격은 Figma와 같고, CSS는 마지막 글자 뒤에도 자간을 붙여 글자 묶음 폭이 Figma보다 글자 하나 몫(0.3px 안팎)만큼 좁습니다(2026-12-03 Figma 글자 노드 57개 비교).
- **사용:** 페이지·가이드는 Tailwind 클래스(`text-body-large-bold`), CSS module은 `font-size: var(--text-X); line-height: var(--text-X--line-height); letter-spacing: var(--text-X--letter-spacing); font-weight: var(--text-X--font-weight);`. 글자 크기·굵기를 px로 새로 적지 않습니다.
- Figma에 스타일 없이 쓰인 글자(11px ExtraBold·Regular, 12px ExtraBold — 단계 표시·숫자 배지)는 토큰으로 만들지 않고, 해당 화면 작업 때 확인합니다.
- 전체 값은 `/guide/font`에서 확인합니다.

## 3. 색상 사용

- 색상은 하드코딩하지 않고 토큰(`var(--primary)`, `--font-*`, `--bg-*`, `--line*` 등, 1장 표)이나 대응되는 Tailwind 색(`text-primary`, `bg-base` 등)을 사용합니다. 다크모드는 `.dark` 클래스로 토큰 값이 바뀌므로 hex 직접 사용을 최소화합니다.

## 4. 반응형 기준

- `docs/stack.md` 13장 반응형 항목을 참조합니다.

## 5. 간격

- 간격(`gap-*`, `space-*`, `m*-*`, `p*-*`)은 **`2`(8px)·`4`(16px)·`6`(24px) 세 단계만** 씁니다.
    - `2`: 라벨과 입력창, 버튼끼리 등 작은 묶음
    - `4`: 입력 항목 사이, 카드 사이 (기본)
    - `6`: 페이지 안 구역 사이
- 세 단계로 표현할 수 없는 간격이 디자인에 있으면 임의 값(`gap-[13px]` 등)을 쓰지 않고 사용자에게 확인합니다.

## 6. 토큰 변경 관리

- 토큰 값·이름을 바꾸거나 추가할 때는 이 문서를 먼저 고치고(수정 수준은 이 문서의 상태에 따름, `docs/phase.md` 4.2), 같은 작업에서 `_color.css`·`_font.css`와 가이드(`/guide/color`, `/guide/font`)를 맞춥니다. (`AGENTS.md` 5장)
- 색이 바뀌어 컴포넌트 토큰(`docs/component_token.md` 2장 color)의 의미에 영향이 있으면 같은 작업에서 그 문서도 맞춥니다.
- 결정 기록은 `AGENTS.md` 5장을 따릅니다.
