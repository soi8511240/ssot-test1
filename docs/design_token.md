# 디자인 토큰 (Design Token)

> 이 문서는 **색상·폰트·간격 토큰과 사용 규칙**을 정의합니다. 화면 구조·컴포넌트 명세 등 나머지 설계는 `docs/design.md`, React 코드 작성 규칙은 `docs/stack.md`를 따릅니다.
> 마지막 수정: 2026-12-02

---

## 1. 색상 토큰

> 토큰은 `src/assets/styles/_color.css`(색상), `_font.css`(폰트)에 정의합니다. Tailwind에서는 `@theme inline` 별칭으로 `text-primary`, `bg-base`, `border-line01` 등으로 사용합니다.
> `.dark` 클래스가 붙으면 같은 토큰 이름으로 다크 값이 적용됩니다.

| 토큰 | 라이트 | 다크 | Tailwind 별칭 |
| --- | --- | --- | --- |
| `--primary` | `#00997a` | `#04bc90` | `primary` |
| `--font-b` | `#1f2533` | `#ffffff` | `font-b` |
| `--font-g` | `#7a8599` | `#8d9199` | `font-g` |
| `--font-lg` | `#aab2bd` | `#5e6166` | `font-lg` |
| `--font-w` | `#ffffff` | `#17181a` | `font-w` |
| `--bg-base` | `#ffffff` | `#17181a` | `base` |
| `--bg-container` | `#ebf0f5` | `#000000` | `container` |
| `--bg-box` | `#f5f8fa` | `#222426` | `box` |
| `--bg-row` | `#ffffff` | `#222426` | `row` |
| `--blue` / `--red` / `--purple` / `--yellow` | 상태 색 | 상태 색 | 같은 이름 |
| `--green-50` ~ `--gray-50` | 상태 배경 | 상태 배경 | 같은 이름 |
| `--line01` / `--line02` | `#ebf0f5` / `#dde4eb` | `#2d2f33` / `#363940` | `line01` / `line02` |
| `--btn-b` / `--btn-g` | 버튼 색 | 버튼 색 | |
| `--gradient` | `--gr01` → `--gr02` | | |

- 전체 값은 `/guide/color`에서 확인합니다.

## 2. 폰트

- 폰트: Pretendard Variable (`src/assets/fonts/PretendardVariable.woff2`)
- 전체 값은 `/guide/font`에서 확인합니다.

## 3. 색상 사용

- 색상은 하드코딩하지 않고 토큰(`var(--primary)`, `--font-*`, `--bg-*`, `--line*` 등, 1장 표)이나 대응되는 Tailwind 색(`text-primary`, `bg-base` 등)을 사용합니다. 다크모드는 `.dark` 클래스로 토큰 값이 바뀌므로 hex 직접 사용을 최소화합니다.

## 4. 반응형 기준

- `docs/requirements.md` 5장 반응형 항목을 참조합니다.

## 5. 간격

- 간격(`gap-*`, `space-*`, `m*-*`, `p*-*`)은 **`2`(8px)·`4`(16px)·`6`(24px) 세 단계만** 씁니다.
    - `2`: 라벨과 입력창, 버튼끼리 등 작은 묶음
    - `4`: 입력 항목 사이, 카드 사이 (기본)
    - `6`: 페이지 안 구역 사이
- 세 단계로 표현할 수 없는 간격이 디자인에 있으면 임의 값(`gap-[13px]` 등)을 쓰지 않고 사용자에게 확인합니다.

## 6. 토큰 변경 관리

- 토큰 값·이름을 바꾸거나 추가할 때는 사용자 승인을 받은 뒤 이 문서를 먼저 고치고, 같은 작업에서 `_color.css`·`_font.css`와 가이드(`/guide/color`, `/guide/font`)를 맞춥니다. (`AGENTS.md` 5장)
- 결정 기록은 `docs/design_history.md`에 추가합니다.
