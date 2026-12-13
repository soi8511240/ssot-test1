# Icon

> 파일: `src/components/ui/Icon/Icon.tsx` (+ `Icon.types.ts`, 그림 파일 `src/assets/icons/*.svg`) · 가이드: `/guide/icon` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `Icons`(기본 41개 node `8:424`, Plump `20:571`·`20:713`), 2026-12-07. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { Icon } from "@/components/ui";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `name` | 아래 목록의 이름 | (필수) | `src/assets/icons/{name}.svg` 파일 이름 |
| `size` | `xs`(16) · `sm`(20) · `md`(24) · `lg`(44) 또는 숫자(px) | `md` | 가로·세로 크기. Figma에서 쓰는 크기: 16(Plump 16·작은 버튼 안) / 20(버튼 안) / 24(기본) / 44(Plump 44) |
| `className` | 색: `text-icon-*` 토큰 클래스 | `text-icon-default` | 기본 색은 Figma `icon/default`. 다른 색은 `text-icon-primary`·`text-icon-subtle`·`text-icon-faint`·`text-icon-brand`·`text-icon-inverse` |
| 그 외 | `aria-hidden`, `aria-label`, `role` 등 `<svg>` 속성 | | 그대로 전달 |

- 없는 이름을 넣으면 아무것도 그리지 않고 콘솔에 경고만 남깁니다.

## 쓸 수 있는 아이콘 (`src/assets/icons/`)

**Figma 기본 아이콘 (24px, 41개, 색은 `currentColor`. 단 `ai-filled`·`speak-ai`는 브랜드 그라데이션 고정)**

| 분류 | 이름 |
| --- | --- |
| 동작 | `add` · `add-circle` · `add-work` · `plus` · `minus` · `cross` · `cross-circle` · `search` · `refresh` · `enter` · `trash` · `maximize` · `minimize` · `menu-dots` · `menu-dots-vertical` · `sidebar-left` |
| 방향 | `arrow-up` · `arrow-roadmap` · `chevron-left` · `chevron-right` · `chevron-up` · `chevron-down` |
| 대화·AI | `comment` · `mic` · `speak-ai` · `ai-filled` · `bell` |
| 상태 | `check-fill` · `time-quarter-to` |
| 업무 | `id-badge` · `dashboard` · `box` · `portrait` · `folder` · `folder-check` · `document` · `shield-plus` · `chart-histogram` · `bulb` · `calendar` · `calculator` |

**추가 기본 아이콘 (2026-12-11, 179개, 원본 96px · `currentColor`)**

- 이름 끝 번호(`-01`·`-02` …)는 같은 뜻의 모양 차이입니다. 전체 목록은 `src/assets/icons/`와 `Icon.types.ts`의 `IconName`을 봅니다.
- 묶음: `check` · `check-circle` · `x` · `x-close` · `x-circle` · `eye` · `eye-off` · `heart` · `home-01` · `info-circle` · `help-circle` · `pin-01` · `menu-01` · `dots-horizontal` · `dots-vertical` · `settings-01` · `share-01` · `edit-01` · `copy-01` · `download-01` · `upload-01` · `trash-01` · `link-01` · `filter-01` · `log-in-01` · `log-out-01` · `bookmark` · `building-01` · `medical-cross` · `target-01` · `zap` 등
- `_forward.svg`는 이름 규칙(소문자 kebab-case)에 맞지 않아 `IconName`에 넣지 않았습니다.

**Figma Plump 아이콘 (색 고정, 7개)**

| 크기 | 이름 |
| --- | --- |
| 16 (`xs`) | `plump-task-list-edit` · `plump-multiple-stars` · `plump-arrow-roadmap` · `plump-ai-generate` · `plump-ai-technology-spark` |
| 44 (`lg`) | `plump-multiple-file` · `plump-graph-bar-increase` |

**Figma에 없는 기존 아이콘 (기존 화면용. `admin`·`datepicker-*`만 `currentColor`, 나머지는 svg 파일에 색 고정)**

`admin` · `ai-agent-line` · `arrow-down` · `arrow-left-line` · `arrow-left-right` · `attachment` · `btn-close` · `calculator-on` · `check-line` · `check-mark` · `checkbox-circle` · `checkbox-circle-line` · `checkbox-circle-fill` · `close-circle` · `datepicker-left` · `datepicker-right` · `datepicker-left-double` · `datepicker-right-double` · `desktop-icon` · `error-warning` · `error-warning-fill` · `identification-on` · `loader` · `logo` · `menu-fold` · `menu-unfold` · `options` · `send` · `user-settings` · `waiting-on`

- 새 화면에는 Figma 아이콘만 씁니다. Figma에 없는 기존 아이콘은 쓰는 곳을 Figma 아이콘으로 바꾼 뒤 지웁니다(보류 P9와 함께 정리).
- `search`·`calendar`는 Figma 아이콘으로 교체되었습니다(16px 고정 색 → 24px `currentColor`).
- 아이콘은 `src/assets/icons/`(SVG)에 두고 `Icon` 컴포넌트로 사용합니다. 새 아이콘은 Figma에서 받아 넣고 `Icon.types.ts`의 `IconName`에 이름을 추가합니다.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 기본 크기 | `<Icon name="search" />` (`md`, 24px) | 상품 검색 |
| 크기 단계 | `size="xs"` · `"sm"` · `"md"` · `"lg"` | 버튼 안 아이콘은 `sm`(20), 작은 버튼 안은 `xs`(16) |
| 숫자 크기 | `size={16}` | 다른 컴포넌트 안에 맞출 때 |

## 접근성

- **꾸밈 아이콘**(옆에 글자가 있음)은 `aria-hidden`을 붙여 읽히지 않게 합니다.
    - 예: `<Button icon="calculator">보험료 계산</Button>` (Button이 aria-hidden을 붙임)
- **뜻이 있는 아이콘**(글자 없이 아이콘만 있음)은 아이콘이 아니라 **감싼 버튼에** `aria-label`을 붙입니다.
    - 예: `<Button iconOnly icon="search" variant="ghost" size="sm" aria-label="검색" />`
- 아이콘만 단독으로 뜻을 전할 때(예: 표 안 상태 표시)는 `role="img"`와 `aria-label`을 함께 붙입니다.
    - 예: `<Icon name="checkbox-circle-fill" role="img" aria-label="가입가능" />`
- 상태를 아이콘 색만으로 구분하지 않습니다. 글자를 함께 둡니다.

## 하면 안 되는 것

- `className`으로 크기 바꾸기 → 크기는 `size`를 씁니다. 색은 `text-icon-*` 토큰 클래스만 씁니다.
    - 금지: `<Icon name="search" className="w-8 h-8 text-red-500" />`
    - 허용: `<Icon name="search" className="text-icon-subtle" />` (토큰 색)
    - 허용: `<Icon name="search" className="shrink-0" />` (배치), 감싼 부모의 `flex items-center gap-2`
- `<img src="/src/assets/icons/search.svg">`로 직접 넣기 → `Icon`을 씁니다.
- 외부 아이콘 꾸러미를 새로 설치하기 → 승인 없이 설치하지 않습니다 (`AGENTS.md` 2장).
- 아이콘과 글자 사이 간격에 `mr-[6px]` 같은 임의 값 쓰기 → `docs/design_token.md` 간격 토큰을 씁니다.
