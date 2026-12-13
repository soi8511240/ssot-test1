# Modal

> 파일: `src/components/ui/Modal/Modal.tsx` (+ `Modal.module.css`) · 가이드: `/guide/modal` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-02). 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import {
  Modal, ModalTrigger, ModalContent,
  ModalHeader, ModalTitle, ModalDescription, ModalBody, ModalFooter, ModalClose,
} from "@/components/ui";
import type { ModalSize } from "@/components/ui";
```

Radix Dialog 기반입니다. `ModalContent`가 Portal(`document.body`)과 어두운 배경(`ModalOverlay`)을 함께 그리므로, `ModalPortal`·`ModalOverlay`를 따로 쓸 일은 없습니다.

## Props

| 컴포넌트 | Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- | --- |
| `Modal` | `open` + `onOpenChange` | `boolean` / 함수 | — | 바깥 상태로 열고 닫을 때 (트리거 없이) |
| `Modal` | `defaultOpen` | `boolean` | `false` | 비제어형 처음 열림 |
| `ModalTrigger` | `asChild` | `boolean` | `false` | `<Button>`을 열기 버튼으로 쓸 때 `asChild` |
| `ModalContent` | `size` | `alert` · `small` · `medium` · `large` · `full` | `medium` | 창 최대 폭 (아래 표) |
| `ModalContent` | `showCloseButton` | `boolean` | `true` | 오른쪽 위 닫기(×) 버튼. `aria-label="닫기"`가 이미 붙어 있음 |
| `ModalContent` | `aria-describedby` | `string` | — | `ModalDescription`이 없으면 무시됩니다 (알려진 제약 참고) |
| `ModalTitle` | — | | | 화면에 보이는 제목 (24px, 굵게). **없으면 화면에 안 보이는 제목 "알림"이 자동으로 붙습니다** |
| `ModalDescription` | — | | | 설명 문단. 가이드 예시 없음 |
| `ModalBody` | `className` | | | 본문. 세로로 넘치면 `ScrollArea`로 스크롤됨. **`className`은 안쪽이 아니라 바깥 `ScrollArea`에 붙음** |
| `ModalHeader` · `ModalFooter` | `<div>` 속성 | | | 머리 줄 / 버튼 줄 (버튼 가운데 정렬, 간격 8) |
| `ModalClose` | `asChild` | `boolean` | `false` | `<Button>`을 닫기 버튼으로 쓸 때. 누르면 닫힘 |

| `size` | 최대 폭 | 모양 |
| --- | --- | --- |
| `alert` | 400 | 글자 가운데 정렬, 모서리 16, 위 여백 56 |
| `small` | 600 | 모서리 12 |
| `medium` | 1200 | 모서리 12 (기본) |
| `large` | 1600 | 모서리 12 |
| `full` | 화면 폭 − 134, 높이 화면 − 148 | 모서리 16 |

- 모든 크기에서 폭은 `100% − 2rem`을 넘지 않고, 높이는 화면 − 40을 넘지 않습니다. 넘치는 내용은 `ModalBody` 안에서 스크롤됩니다.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 알림 | `size="alert"`, `ModalHeader` 없이 `ModalBody` + `ModalFooter`(확인 1개) | "설계 내용이 저장되었습니다." — **새 화면은 `AlertDialog`를 씁니다** (기존 사용처 호환용) |
| 확인·입력 창 | `small`·`medium`·`large` + `ModalHeader`(`ModalTitle`) + `ModalBody` + `ModalFooter`(취소 + 확인) | 피보험자 추가 입력 |
| 풀스크린 | `size="full"` + 헤더·본문·버튼 | 설계서 미리보기, 상세 폼 |
| 트리거로 열기 | `ModalTrigger asChild` + `<Button>` | |
| 상태로 열기 | `open={…} onOpenChange={…}` | 코드에서 띄우는 창 |

```tsx
<Modal open={open} onOpenChange={setOpen}>
  <ModalContent size="small">
    <ModalHeader>
      <ModalTitle>피보험자 추가</ModalTitle>
    </ModalHeader>
    <ModalBody>{/* 입력 폼 */}</ModalBody>
    <ModalFooter>
      <ModalClose asChild>
        <Button variant="outline" color="gray">취소</Button>
      </ModalClose>
      <Button onClick={handleSave}>저장</Button>
    </ModalFooter>
  </ModalContent>
</Modal>
```

- 버튼 짝은 가이드와 같이 취소 `variant="outline" color="gray"`, 확인 `Button` 기본입니다. (`docs/components/Button.md`)
- Modal은 여러 작업(내용 보기·폼 입력 등)을 하는 레이어 팝업입니다. "삭제하시겠습니까?"처럼 얼럿(알림)·컨펌(확인·취소)만 받는 창은 `AlertDialog`를 씁니다. (`docs/components/AlertDialog.md`)

## 접근성

- Radix가 `role="dialog"`, 포커스 가두기, 닫힌 뒤 원래 버튼으로 포커스 돌려주기, `Esc`로 닫기를 자동으로 처리합니다.
- **바깥(어두운 배경)을 눌러도 닫힙니다.** (AlertDialog와 다름)
- 창 이름은 `ModalTitle`로 붙습니다. `ModalTitle`을 빼면 이름이 "알림"으로 고정되므로, 화면낭독기가 창 내용을 알 수 있도록 `ModalTitle`을 넣습니다. (`ModalHeader` 안에 넣어도 인식됨)
- 닫기·확인 버튼은 `ModalClose asChild`로 감쌉니다. 일반 `Button`만 두면 눌러도 닫히지 않습니다. (저장처럼 검사 뒤 닫을 때는 `open` 상태로 닫음)
- 닫기(×) 버튼을 끄면(`showCloseButton={false}`) 창 안에 닫는 버튼을 따로 둡니다.

## 하면 안 되는 것

- `className`으로 창 폭·모서리·배경·여백·제목 글자 크기 바꾸기 → `size`를 쓰거나 새 size를 추가합니다.
    - 금지: `<ModalContent className="max-w-[800px] rounded-none">`, `<ModalTitle className="text-lg">`
    - 허용: `ModalBody` 안 묶음의 배치(`grid gap-4`, `mt-6`)
- `ModalPortal`·`ModalOverlay`를 `ModalContent`와 함께 또 감싸기 → 배경이 두 겹이 됩니다.

## 알려진 제약

- 아이콘 닫기 버튼에 포커스 표시 스타일이 따로 없습니다. (`.closeButton`에 `:focus-visible` 없음, 브라우저 기본 표시에 의존)
- `ModalDescription`을 넣어도 `aria-describedby`를 직접 넘기지 않으면 설명이 창에 연결되지 않습니다. (`ModalContent`가 `aria-describedby`를 `undefined`로 덮어씀)
- `size="alert"`의 위 여백 56은 헤더가 있어도 항상 붙습니다. (`:has(:not(.modalHeader))` 조건이 늘 참)
- 가이드에 `ModalDescription` 예시가 없습니다.
