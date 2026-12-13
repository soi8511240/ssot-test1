# Toast

> 파일: `src/components/ui/Toast/Toast.tsx` (+ `Toast.variants.ts`, `Toast.module.scss`) · 가이드: `/guide/toast` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-02). 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { Toast, toast } from "@/components/ui";
import type { ToastProps } from "@/components/ui";
```

`sonner` 2 기반입니다. 쓰는 것은 두 가지입니다.

| 이름 | 무엇 | 쓰는 법 |
| --- | --- | --- |
| `Toast` | 토스트가 뜨는 자리(sonner `Toaster`) | 화면에 **한 번만** 둡니다. 없으면 `toast()`를 불러도 아무것도 뜨지 않습니다 |
| `toast` | 토스트를 띄우는 함수 (`sonner`의 `toast`를 그대로 내보냄) | 이벤트 안에서 `toast("…")` 호출 |

## Props

**`Toast`** (`ToastProps` = sonner `ToasterProps`. 아래는 컴포넌트가 정해 둔 값과 가이드에서 쓰는 것)

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `position` | `top-left` · `top-center` · `top-right` · `bottom-left` · `bottom-center` · `bottom-right` | `bottom-right` (sonner 기본) | 토스트가 쌓이는 기본 위치 |
| `theme` | | `useTheme()` 값 | 컴포넌트가 다크모드 상태(`dark`/그 밖은 `light`)로 넣습니다. 따로 넘기지 않습니다 |
| `icons` | | 컴포넌트가 지정 | `success`(`check-circle`)·`info`(`info-circle`)·`warning`(`error-warning`)·`error`(`x-circle`)·`loading`(`loading-01`, 회전) 아이콘, 16px |
| `className` | `string` | | 토스트 목록 묶음에 붙음. 기본 클래스 `toastRoot`(`z-index: 100`) |
| `style` | | 컴포넌트가 지정 (넘기면 합쳐짐) | 배경 `--color-bg-canvas`, 글자 `--color-text-primary`, 테두리 `--color-border-default`, 모서리 `--radius-sm`(8px) |

- `icons`·`theme`는 넘기면 **통째로 덮어씁니다.** `style`은 컴포넌트 값과 합쳐집니다(같은 키만 덮어씀).
- `toastRootVariants`(cva)는 variant 없이 기본 클래스만 있습니다.

**`toast()`** (sonner 함수. 가이드에서 확인한 것만)

| 호출 | 설명 |
| --- | --- |
| `toast(message, options?)` | 기본 토스트 (아이콘 없음) |
| `toast.success` · `toast.info` · `toast.warning` · `toast.error` | 종류별 아이콘이 붙음. 색은 바뀌지 않음 |
| `toast.promise(promise, { loading, success, error })` | 진행 중(회전 아이콘) → 결과 문구로 바뀜 |
| `toast.dismiss(id?)` | 닫기. `id`가 없으면 전부 닫음 |

| 옵션 | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `description` | `ReactNode` | 없음 | 제목 아래 보조 문구 |
| `position` | `Toast`의 `position`과 같음 | `Toast`의 값 | 이 토스트만 다른 위치에 |
| `duration` | `number`(ms) · `Infinity` | `4000` | 자동으로 닫히기까지 시간. `Infinity`면 자동으로 닫히지 않음 |
| `closeButton` | `boolean` | `false` | 닫기(×) 버튼 표시 |
| `onDismiss` · `onAutoClose` | `(toast) => void` | 없음 | 닫았을 때 / 시간이 지나 닫혔을 때 |

- `toast()`는 토스트 `id`를 돌려줍니다. 특정 토스트를 닫을 때 `toast.dismiss(id)`에 씁니다.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 기본 | `toast("…")` | "임시 저장되었습니다." |
| 종류별 | `toast.success` · `info` · `warning` · `error` | 설계 저장 완료 / 보험료 재계산 안내 |
| 보조 문구 | `toast("…", { description: "…" })` | 저장 + 변경 항목 안내 |
| 위치 지정 | `<Toast position="…" />` 또는 `toast("…", { position })` | |
| 진행 → 결과 | `toast.promise(…)` | 설계안 저장 중 → 저장됨 |

```tsx
// 레이아웃 루트 등 한 곳에 한 번만
<Toast />

<Button type="button" onClick={() => toast.success("설계안이 저장되었습니다.")}>
  저장
</Button>
```

- 사용자가 확인하고 선택해야 하는 알림·확인은 `AlertDialog`가 맡습니다. (`docs/components/AlertDialog.md`)

## 접근성

- sonner가 토스트 목록을 `aria-live="polite"` 영역으로 만들어, 새 토스트를 화면낭독기가 읽습니다.
- `Alt+T`로 토스트 목록으로 이동할 수 있습니다. (sonner 기본 단축키)
- 기본 4초 뒤 사라집니다. 읽는 데 시간이 더 필요한 문구는 `duration`을 늘리거나 `closeButton`을 켭니다. (둘 다 가이드 Playground에 있음)
- 종류(성공·오류 등)는 아이콘으로만 구분되고 색은 같습니다. 문구에 결과를 글자로 씁니다. (예: "저장에 실패했습니다.")

## 하면 안 되는 것

- `<Toast />`를 페이지·컴포넌트마다 여러 개 두기 → 한 화면에 하나만 둡니다. (가이드 Playground 안내)
- `style`로 `--normal-bg`·`--border-radius` 등 정해 둔 변수 바꾸기 → 컴포넌트에 정해 둔 토큰을 씁니다.
- `theme`·`icons`를 페이지에서 넘기기 → 다크모드 연동과 아이콘이 사라집니다.
- 가이드에서 확인하지 않은 sonner 옵션(`richColors`·`action`·`cancel` 등)을 바로 쓰기 → 디자인 토큰에 맞는지 확인되지 않았습니다. (가이드 Playground 안내) 필요하면 먼저 확인합니다.
- `sonner`에서 직접 `import { toast } from "sonner"` → `@/components/ui`에서 불러옵니다. (`docs/stack.md` 4장)

## 알려진 제약

- **지금 `<Toast />`를 두는 곳이 없습니다.** 가이드 `/guide/toast` 페이지만 자기 안에 둡니다. 레이아웃(`DefaultLayout` 등)에 없어서 일반 페이지에서 `toast()`를 불러도 보이지 않습니다.
- `warning` 아이콘은 Figma 원본이 없어 기존 아이콘 `error-warning`(빨강 고정)을 씁니다. 다른 아이콘과 달리 색이 고정입니다.
- 토스트 목록 이름과 닫기 버튼 이름이 sonner 기본값인 영어("Notifications", "Close toast")입니다. 바꾸는 Props(`containerAriaLabel`, `toastOptions.closeButtonAriaLabel`)는 컴포넌트에서 지정하지 않았습니다.
- `z-index: 100`(`toastRoot`)과 sonner 기본 스타일(`z-index: 999999999`) 중 무엇이 적용되는지 확인하지 않았습니다. 100이 적용되면 전체 화면 `Loading`(`z-index: 9999`)에 가려집니다.
