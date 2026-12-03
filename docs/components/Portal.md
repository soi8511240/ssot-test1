# Portal

> 파일: `src/components/ui/Portal/Portal.tsx` (+ `usePortalContainer.ts`) · 가이드: `/guide/portal` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-02). 규칙: `docs/stack.md` 5장 상황별 구현 방법(오버레이)

```tsx
import { Portal, usePortalContainer } from "@/components/ui";
import type { PortalProps, PortalContainer } from "@/components/ui";
```

`children`을 지금 위치가 아닌 다른 DOM(기본 `document.body`)에 그리는 컴포넌트입니다(React `createPortal`). 모양(스타일)은 없습니다.

- `Modal`·`AlertDialog`·`Popover`·`Tooltip`·`Select`는 이 컴포넌트가 아니라 각자 Radix Portal을 씁니다. (`docs/stack.md` 5장 "오버레이": Radix Portal 또는 공통 `Portal`)

## Props

**`Portal`**

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `children` | `ReactNode` | 필수 | 옮겨 그릴 내용 |
| `container` | 셀렉터 문자열(`"#id"`, `".class"`) · `Element` · `DocumentFragment` · `null` | `document.body` | 그릴 위치. 셀렉터로 찾지 못하면 콘솔 경고 후 `document.body`에 그림 |
| `enabled` | `boolean` | `true` | `false`면 아무것도 그리지 않음 (열림·닫힘 조건으로 씀) |

- 처음 그릴 때는 아무것도 그리지 않고, 마운트 직후 한 번 더 그려서 내용을 붙입니다.
- 셀렉터 문자열은 여러 요소가 맞으면 첫 번째 요소를 씁니다.

**`usePortalContainer(id)`** → `HTMLElement | null`

- `id`를 가진 요소가 있으면 그 요소를, 없으면 `<div id={id}>`를 `document.body` 끝에 만들어 돌려줍니다.
- 훅이 직접 만든 요소만 컴포넌트가 사라질 때 지웁니다. (이미 있던 요소는 그대로 둠)
- 첫 렌더에서는 `null`을 돌려줍니다.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 |
| --- | --- |
| 기본 | `<Portal>` (`document.body`) |
| id 셀렉터 | `<Portal container="#portal-target-id">` |
| class 셀렉터 | `<Portal container=".my-class">` |
| 훅으로 만든 위치 | `const container = usePortalContainer("my-portal-root");` + `<Portal container={container}>` |
| 조건부 | `<Portal enabled={isOpen}>` |

```tsx
const container = usePortalContainer("my-portal-root");

<Portal container={container} enabled={isOpen}>
  <div>#my-portal-root 안에 그려집니다</div>
</Portal>
```

## 접근성

- Portal은 DOM 위치만 옮기며 접근성 처리를 하지 않습니다. 포커스 가두기, `Esc`로 닫기, 닫힌 뒤 포커스 돌려주기, `role`·이름이 모두 없습니다.
- 옮겨진 내용은 DOM 순서상 `document.body` 끝에 있으므로, 키보드 Tab 순서가 화면에 보이는 위치와 달라집니다.

## 하면 안 되는 것

- `Modal`·`Popover`·`Tooltip` 등 이미 Portal을 쓰는 컴포넌트를 `Portal`로 또 감싸기 → 각 컴포넌트의 `container` Props를 씁니다. (`Modal`은 `ModalContent`가 `document.body`로 고정)
## 알려진 제약

- `usePortalContainer`와 함께 쓰면 첫 렌더에서 `container`가 `null`이라 잠깐 `document.body`에 그려졌다가 만든 요소로 옮겨집니다. 이때 안쪽 내용이 다시 마운트됩니다(입력 상태 등 초기화).
- `usePortalContainer`는 `docs/hooks.md` 공통 훅 목록에 없습니다.
- 가이드 "기본 사용" 예시는 Portal로 어두운 배경 + 창을 직접 만들어, 위 접근성 처리(포커스·`Esc`)가 없습니다.
- 가이드 샘플은 Portal 안 내용을 인라인 `style`·고정 색값(`#fff`, `#1e293b`)으로 그리고, `✕` 버튼에 `type`·`aria-label`이 없습니다. 가이드 샘플은 이번 작업(문서 작성) 범위가 아니라 그대로 둡니다.
