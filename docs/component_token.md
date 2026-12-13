---
status: 초안 # 임시 | 초안 | 확정 | 동결
---

# 컴포넌트 토큰 (Component Token)

> 이 문서는 공통 컴포넌트 Props의 **이름과 값(토큰)의 공통 의미, 선택 기준**을 정의합니다.
> 각 컴포넌트에서 이 토큰이 어떻게 작동하는지는 `docs/components/{이름}.md`, 색상·폰트·간격·크기의 실제 값은 `docs/design_token.md`, 컴포넌트 목록은 `docs/components.md`를 따릅니다.
> 기준: Figma `Test-AI-Native-Sales`의 속성 이름 사전 (2026-12-07 내보낸 `components.md`와 대조). 이름은 Figma 이름을 기본으로 하되, 이 문서 규칙(2장 `type`·7.1 `selected`·6장 `round`·`square`)과 다른 Figma 이름은 바꾸고 8.1에 대응을 적습니다.
> 상태: **초안** (2026-12-02)
> 마지막 수정: 2026-12-13

---

## 1. 관리 규칙

- 이 문서는 컴포넌트 토큰의 **공식 원본**입니다. 토큰을 추가·삭제하거나 이름·정의·의미·선택 기준을 바꿀 때는 **이 문서를 먼저 고치고**(수정 수준은 이 문서의 상태에 따름, `docs/phase.md` 4.2), 같은 작업에서 아래 문서를 함께 맞춥니다.
    - 해당 토큰을 쓰는 `docs/components/{이름}.md` (컴포넌트 안에서의 작동 설명)
    - 색 토큰의 실제 색이 바뀌면 `docs/design_token.md`
- 이 문서는 토큰의 **의미와 고르는 기준**을 정합니다. 높이·색 값 등 컴포넌트별로 어떻게 그려지는지는 컴포넌트 문서에 적습니다.
- 같은 뜻을 컴포넌트마다 다른 이름으로 만들지 않습니다. 새 값이 필요하면 이 문서의 토큰에서 먼저 고르고, 맞는 토큰이 없을 때만 이 문서에 추가합니다.
- 2~7장은 Figma에 있는 이름·값만 둡니다. Figma에 없는 기존 토큰은 8장에 따로 둡니다.
- 결정 기록은 `AGENTS.md` 5장을 따릅니다.
- a2ui 값 대응은 이 문서에 두지 않고 `docs/a2ui.md` 3장에만 둡니다.
- 2장의 값 목록과 3~7장 표의 값은 항상 같아야 합니다. 값을 추가·삭제하면 두 곳을 함께 고칩니다.

### 1.0 코드 연결

- 토큰 값 목록과 타입은 `src/lib/tokens.ts`에 둡니다. **이 문서가 원본**이고 `tokens.ts`는 옮겨 둔 것입니다. 값을 바꾸면 같은 작업에서 `tokens.ts`도 맞춥니다. (둘이 같은지는 컴파일로 확인되지 않습니다)
- 공통 컴포넌트의 Props는 `tokens.ts` 타입을 **그대로** 씁니다. 새 값이 필요하면 컴포넌트에서 덧붙이지 않고 이 문서 → `tokens.ts` 순서로 먼저 추가합니다.
- 컴포넌트에서 값을 정하는 것은 아래 두 경우만 허용하며, 정한 값은 그 컴포넌트 문서에 적습니다.
    1. 그 컴포넌트에만 의미가 있는 값 (예: TableCell `header`·`body`, 2장)
    2. 공통 값에서 일부만 고르는 경우 (`Exclude`·`Extract`)
- 같은 값을 여러 컴포넌트가 쓰게 되면 이 문서와 `tokens.ts`로 올립니다.

### 1.1 이름 규칙

| 대상 | 규칙 | 예 |
| --- | --- | --- |
| 속성(Prop) 이름 | camelCase. Figma 속성 이름 = 코드 Prop 이름 | `tone`, `hasIcon` |
| 속성 값 | 소문자 kebab-case | `brand-strong`, `title-lg` |
| 참/거짓 | `true` / `false` | `checked` |

### 1.2 표 읽는 법

| 열 | 뜻 |
| --- | --- |
| 정의 | 토큰이 무엇인지 (사람용 이름) |
| 의미·용도 | 어떤 동작·정보에 쓰는지 |
| 선택 기준 | **이 조건이면 이 토큰을 고른다** (AI·사람 공통 판단 기준) |
| 제한 | 개수·위치·함께 쓰지 않는 것 |

- 선택 기준이 둘 이상 맞으면 9.3 우선순위를 따릅니다. 어느 기준에도 맞지 않으면 9.2 기본값을 쓰고, 결과 보고의 "가정한 것"에 적습니다.

### 1.3 모든 컴포넌트 공통 사용 규칙

`docs/components/{이름}.md`에는 아래 내용을 다시 적지 않습니다. 그 컴포넌트에만 있는 예외만 적습니다.

- **`className`은 배치·간격에만 씁니다.** 색·테두리·배경·여백·글자 크기·모양은 `className`으로 바꾸지 않고, 필요하면 Props(`variant`·`size` 등)를 추가해 달라고 요청합니다. 기준은 `docs/stack.md` 4장 className 사용 범위입니다.
    - 금지: `<Button className="py-2 text-sm">`, `<Card className="bg-bg-box rounded-lg p-2">`
    - 허용: `className="w-full max-w-md"`(폭), 바깥 묶음의 `mt-4`
- **컴포넌트끼리·주변 간격은 간격 토큰 값만 씁니다.** 기준은 `docs/design_token.md` 5장입니다.

## 2. 속성 이름 사전

같은 개념에는 항상 같은 속성 이름을 씁니다.

| 속성 | 의미 | 값 |
| --- | --- | --- |
| `tone` | 의미 색 | `brand` · `neutral` · `ai` · `success` · `warning` · `danger` |
| `variant` | 시각 스타일·모양 종류 | 동작 버튼 `solid` · `soft` · `outline` · `ghost` / 그 밖은 컴포넌트 문서 (예: TableCell `header` · `body` · `body-strong`) |
| `size` | 크기 | `lg` · `md` · `sm` (늘릴 때만 `xs` · `xl`) |
| `shape` | 외형 | `round` · `square` |
| `state` | 상태 (Figma에서만 속성, 코드에서는 7.1대로 바뀜) | `default` · `hover` · `focused` · `pressed` · `dragged` · `selected` · `filled` · `error` · `disabled` · `readonly` · `loading` |
| `status` | 업무 데이터 상태 | StatusDot `active` · `warning` · `success` / ConditionChip `default` · `attention` |
| `type` | 입력 종류 (HTML input `type`) | `text` · `number` · `password` · `email` · `tel` · `search` |
| `checked` | 켜짐·체크 여부 | `true` · `false` |
| `icon` | 아이콘 교체 | 아이콘 이름 (예: `close` · `search` · `add`) |
| 텍스트 속성 | 보이는 글자 | `label` · `title` · `text` · `caption` · `value` · `count` · `placeholder` · `name` |

- Figma에서 아이콘 표시 여부를 `hasIcon` 같은 참/거짓 속성으로 두어도, 코드에서는 따로 Prop을 만들지 않고 `icon` Prop 유무로 정합니다.
- `type`은 입력 필드의 HTML input `type`에만 씁니다. 다른 컴포넌트의 종류 구분에는 쓰지 않습니다.
- 종류를 나눌 때는 아래 기준을 따릅니다.
    - **모양이 달라지면** `variant`
    - **넣은 내용(이미지·아이콘·붙임 요소)으로 저절로 정해지면** 속성을 만들지 않습니다. (예: Avatar는 이미지가 있으면 사진, 없으면 이니셜)
    - **역할이 다르면** 다른 컴포넌트로 나눕니다. (예: WorkspaceTab의 추가 버튼 → Button `iconOnly`)

## 3. tone (의미 색)

| 토큰 | 정의 | 의미·용도 | 선택 기준 | 제한 |
| --- | --- | --- | --- | --- |
| `brand` | 브랜드 색 (파랑) | 주요 동작, AI 제안 강조 | 사용자가 이 영역에서 **눈여겨봐야 하는** 링크·표시 (AI 제안 배지, 강조 링크) | 상태 의미로 쓰지 않음 |
| `neutral` | 회색 | 중립 정보, 덜 중요한 동작 | 상태 의미가 없는 정보·분류 (대화 유형 등), 강조가 필요 없는 링크 | — |
| `ai` | AI 표시 색 | AI가 만든 것·AI 기능임을 알림 | 내용이나 기능이 **AI에서 왔다는 것**을 표시할 때 | AI와 관계없는 곳에 쓰지 않음 |
| `success` | 초록 | 성공, 완료 | 결과가 긍정인 상태 (완료, 승인) | 동작에 쓰지 않음 |
| `warning` | 노랑 | 대기, 주의 | 진행은 되지만 확인이 필요한 상태 (대기, 보완 필요) | 동작에 쓰지 않음 |
| `danger` | 빨강 | 오류, 위험 | 부정 상태 (오류, 실패, 필수 누락) | — |

- 강도가 붙은 값(`brand-strong`·`brand-subtle`)은 같은 tone의 진하기만 다른 값입니다. 쓰는 컴포넌트(CountBadge 등)의 문서에서만 정의합니다.
- tone별 실제 색은 `docs/design_token.md` 1.2(semantic, status) 토큰을 씁니다.

## 4. variant (시각 스타일)

| 토큰 | 정의 | 의미·용도 | 선택 기준 | 제한 |
| --- | --- | --- | --- | --- |
| `solid` | 채움 (브랜드 배경) | 주요 동작 | 사용자가 이 영역에서 **끝내야 하는 동작** (조회, 저장, 다음, 전송) | 한 영역에 1개. `solid` 두 개를 나란히 두지 않음 |
| `outline` | 테두리 | 보조 동작 | `solid` 옆의 보조 동작, 같은 무게로 여러 개 나열되는 동작, 취소·초기화 | — |
| `soft` | 연한 채움 | 강조가 필요한 보조 동작 | 눈에 띄어야 하지만 주요 동작은 아닌 동작 | `solid`보다 앞(왼쪽)에 두지 않음 |
| `ghost` | 배경·테두리 없음 | 가벼운 동작 | 아이콘만 있는 가벼운 동작 (닫기, 추가, 더보기), 배경 없이 보여야 하는 글자 버튼 | 아이콘만 있으면 `aria-label` 필수 |

- 위 표는 동작 버튼의 `variant`입니다. 그 밖의 컴포넌트에서 `variant`는 **모양 종류**를 뜻할 수 있습니다(예: AiMessage `title-lg`·`body`, TableCell `header`·`body`, BrandMark `ai`·`work`). 그 값은 컴포넌트 문서에서 정의합니다.
- 글자 링크형 동작은 variant가 아니라 별도 컴포넌트(LinkButton)로 씁니다.

## 5. size (크기)

| 토큰 | 높이 | 디자인 토큰 | 의미·용도 | 선택 기준 | 제한 |
| --- | --- | --- | --- | --- | --- |
| `lg` | 44 | `--size-control-lg` | 화면의 주요 동작 | 화면 하단·단독 영역의 최종 동작 (다음, 저장), 폼 입력과 같은 줄의 버튼 | 표 안에 쓰지 않음 |
| `md` | 36 | `--size-control-md` | 일반 동작 | 카드·모달·패널 안 동작 | — |
| `sm` | 32 | `--size-control-sm` | 좁은 영역 | 표 셀 안, 툴바, 좁은 필터 영역, 아이콘 버튼 기본 | 화면의 최종 동작에 쓰지 않음 |
| `xs` | 20 | `--size-element-md` | 아주 작은 아이콘 버튼 | 탭 닫기처럼 다른 요소 안에 붙는 아이콘만 있는 버튼 | Button `iconOnly` 전용. 글자 버튼에 쓰지 않음 |

- 단계를 늘려야 하면 `xs`·`xl`로만 늘립니다.

- **같은 줄에 놓이는 입력·선택·버튼은 같은 높이**를 씁니다. (같은 줄 규칙이 다른 기준보다 우선)
- `size`가 없는 컴포넌트(입력 필드 등)의 높이는 컴포넌트 문서를 따릅니다.
- 아이콘 크기는 높이 토큰과 따로 정하며, `Icon`의 `size`를 씁니다: `xs` 16 · `sm` 20 · `md` 24 · `lg` 44 (Figma 아이콘 크기). 버튼 안 아이콘은 `lg`·`md` 버튼이 `sm`(20), `sm` 버튼이 `xs`(16)입니다. 아이콘만 있는 버튼(Button `iconOnly`)은 `lg`·`md` `md`(24), `sm` `xs`(16), `xs` `sm`(20)입니다.

## 6. shape (외형)

| 토큰 | 정의 | 의미·용도 | 선택 기준 | 제한 |
| --- | --- | --- | --- | --- |
| `round` | 알약형 (끝까지 둥긂, `--radius-full`) | 기본 외형 | 특별한 이유가 없으면 항상 | — |
| `square` | 둥근 사각 | 표·목록 안처럼 촘촘한 곳 | 여러 개가 줄·열로 붙어 있어 알약형이 어색할 때 (표 셀 안 배지 등) | — |

- `square`의 모서리 값은 컴포넌트 문서에 적습니다.
- `shape`를 Props로 두는 컴포넌트는 Figma에 그 속성이 있는 것(Badge 등)과 Button(이전 CapsuleButton·IconButton을 합치며 추가, 기본 `square`)입니다. 나머지는 외형이 고정이며 컴포넌트 문서를 따릅니다.

## 7. 상태

### 7.1 `state` → 코드

Figma는 상태를 `state` 하나로 보여 주지만, 코드에서는 `state` Prop을 만들지 않고 성격에 따라 아래처럼 처리합니다.

| Figma `state` | 코드 |
| --- | --- |
| `default` | 기본값 (Prop 없음) |
| `hover` | CSS `:hover` (Prop 아님) |
| `focused` | CSS `:focus-visible` (Prop 아님) |
| `pressed` | CSS `:active` (Prop 아님) |
| `dragged` | 드래그 중 `data-dragging` (SortableList·TreeView만) |
| `selected` | 선택·현재 항목. 컴포넌트에 맞게 `aria-current` / `aria-pressed` / `selected` |
| `filled` | 값이 있으면 자동 (Prop 아님) |
| `error` | `invalid` Prop |
| `disabled` | `disabled` Prop |
| `readonly` | `readOnly` Prop |
| `loading` | `loading` Prop. 누를 수 없고 스피너를 보임 (화면 전체 로딩은 Skeleton·Loading) |

- 값이 하나뿐인 Figma 속성(예: `state`가 `default`뿐)은 코드 Prop으로 만들지 않습니다.

### 7.2 `status` (업무 데이터 상태)

- 사용자 조작이 아니라 **데이터의 상태**를 나타냅니다. 예: StatusDot `active`·`warning`·`success`, ConditionChip `default`·`attention`.
- 값과 색 대응은 컴포넌트 문서에 적고, 색은 `docs/design_token.md`의 `--color-status-*`를 씁니다.

## 8. Figma에 없는 기존 토큰

기존 공통 컴포넌트(Figma에 없는 컴포넌트 포함)가 쓰는 값입니다. **새 화면·새 컴포넌트에는 쓰지 않고**, 2~7장에서 먼저 고릅니다. 정리 시점은 공통 컴포넌트 단계에서 정합니다.

### 8.1 이전 이름 대응

이전 이름은 2~7장의 이름으로 바꿉니다. 코드 Props는 공통 컴포넌트 단계에서 바꾸며, 그 전까지 코드에 이전 이름이 남아 있을 수 있습니다.

| 이전 | 바뀐 이름 |
| --- | --- |
| 속성 `color` | `tone` |
| color `primary` | variant `solid` (동작) / tone `brand` (표시) |
| variant `filled` | `solid` |
| variant `outlined` | `outline` |
| size `lg` 56 · `md` 48 · `sm` 32 | `lg` 44 · `md` 36 · `sm` 32 |
| shape `capsule` | `round` |
| shape `box` | `square` |
| shape `square` (8.2 각진형, 모서리 8) | `square` (모서리 값은 컴포넌트 문서) |
| color `secondary` | variant `soft` |
| color `info` | status 색 `--color-status-info-*` (tone에는 없음) |
| variant `tinted` | Badge 컴포넌트 (`tone`) |
| variant `text` | LinkButton 컴포넌트 |
| shape `rounded` | `square` |
| state `active` | `selected` |
| TextField `type` `basic` · `suffix` · `search` | 속성 없음 (붙임 요소·`icon` 유무) |
| TableCell `type` `header` · `body` · `body-strong` | `variant` |
| BrandMark `type` `ai` · `work` | `variant` |
| AiButton `type` `ai` · `brief` | `variant` |
| Avatar `type` `initial` · `image` | 속성 없음 (이미지 유무) |
| WorkspaceTab `type` `tab` · `add` | `add`는 Button `iconOnly`로 분리 |
| Modal size `small` · `medium` · `large` | `sm` · `md` · `lg` (`alert`·`full`은 Modal 전용) |
| Tooltip variant `warning` · `error` · `success` · `info` | `tone` `warning` · `danger` · `success` (`info`는 `dark`와 같아 삭제) |
| Accordion size `default` | 없음 (size를 안 줌) |

### 8.2 대응 없는 토큰

| 구분 | 토큰 | 정의 | 의미·용도 | 선택 기준 | Figma 쪽 가까운 것 |
| --- | --- | --- | --- | --- | --- |
| color | `accent` | 보라 | 구분용 강조 | 상태가 아닌 **분류**를 색으로 구분할 때 | 없음 |
| color | `danger` (동작 버튼) | 빨강 버튼 | 되돌릴 수 없는 동작(삭제) | 삭제 버튼. 확인 단계(AlertDialog)와 함께 씀 | 없음 (Figma Button에 tone 없음) |
| layout | `attached` | 버튼 분리형 | 입력·선택·날짜 칸 옆에 동작 버튼을 별도 칸으로 붙인 모양 | 입력과 바로 이어지는 동작(검색, 달력 열기)이 버튼으로 보여야 할 때 | 없음 |

## 9. 선택 순서

### 9.1 판단 단계

토큰은 아래 순서로 고릅니다. 앞 단계의 결과가 뒤 단계의 선택지를 줄입니다.

1. **동작인지 표시인지:** 누를 수 있으면 동작(버튼), 아니면 표시(Badge·StatusDot 등). 동작은 4장 `variant`로 무게를 정하고, 표시는 3장 `tone`으로 의미를 정합니다.
2. **동작의 무게 (variant):** 영역에서 가장 중요한 동작 하나 → `solid`. 눈에 띄어야 하는 보조 동작 → `soft`. 나머지 → `outline`. 아이콘만 있는 가벼운 동작 → `ghost`. 문장 안 이동 → LinkButton.
3. **표시의 의미 (tone):** 데이터 상태면 `success`·`warning`·`danger`, AI에서 온 것이면 `ai`, 강조할 제안이면 `brand`, 그 밖은 `neutral`.
4. **크기 (size):** 위치로 고름 (5장 선택 기준). 같은 줄의 다른 요소와 맞춤.
5. **외형 (shape):** 기본 `round`. 표·목록 안처럼 촘촘한 곳은 `square`.

### 9.2 기본값

어느 선택 기준에도 맞지 않을 때 씁니다. 쓰면 결과 보고의 "가정한 것"에 적습니다.

- 고르는 기준이며 컴포넌트 코드의 기본값(Prop을 안 적을 때의 모양, Figma 기본)과 다를 수 있습니다. 그래서 페이지에서는 기본값에 기대지 않고 Prop을 적습니다.

| 대상 | 기본값 |
| --- | --- |
| 동작 버튼 | `outline` + `md` |
| 아이콘 버튼 | `ghost` + `sm` |
| 상태·분류 표시 | `neutral` + `round` |

### 9.3 우선순위

선택 기준이 둘 이상 맞으면 앞쪽을 고릅니다.

- **variant:** `solid` > `soft` > `outline` > `ghost`
- **tone (표시):** `danger` > `warning` > `success` > `ai` > `brand` > `neutral`
- **size:** 같은 줄 맞춤 > 위치 기준 > 기본값

### 9.4 짝 규칙

| 상황 | 배치 |
| --- | --- |
| 확인 / 취소 | 왼쪽 `outline`(취소), 오른쪽 `solid`(확인) |
| 삭제 확인 | 왼쪽 `outline`(취소), 오른쪽 삭제 버튼(8.2 `danger` 동작 버튼) |
| 검색 조건 [초기화] [조회] | 왼쪽 `outline`, 오른쪽 `solid`, 같은 size |
| 이전 / 다음 | 왼쪽 `outline`, 오른쪽 `solid` |

- 짝을 이루는 버튼은 같은 size를 씁니다.
- 한 영역의 주요 동작(`solid`)은 오른쪽 끝에 둡니다.

### 9.5 이 문서로 정할 수 없을 때

- 디자인 원본이 있으면 디자인 원본을 따르고, 이 문서와 다르면 차이를 보고합니다. (`AGENTS.md` 5장)
- 컴포넌트가 고른 토큰을 지원하지 않으면 페이지에서 스타일을 덮어쓰지 않고 사용자에게 확인합니다. (`AGENTS.md` 4.2)
- 새 상황이 반복되면 이 문서에 선택 기준이나 짝 규칙을 추가하도록 제안합니다.

## 10. padding (안쪽 여백)

Figma 속성이 아니라 a2ui 카탈로그·예외 조절용으로 둔 토큰입니다. 페이지에서 `className`으로 안쪽 여백을 바꾸지 않고(1.3), 이 토큰으로만 조절합니다.

| 토큰 | 값 | 간격 토큰 |
| --- | --- | --- |
| `xs` | 4 | `--spacing-4` |
| `sm` | 8 | `--spacing-8` |
| `md` | 16 | `--spacing-16` |
| `lg` | 24 | `--spacing-24` |
| `xl` | 32 | `--spacing-32` |

- 단계 이름은 5장 `size`와 같은 체계를 씁니다. 값은 임시이며, 실제 화면 검증에서 쓰인 값으로 다시 정합니다.
- 모든 컴포넌트에 `padding` Prop을 두지 않습니다. 예외가 실제로 나온 컴포넌트에만 추가하고, 그 컴포넌트 문서에 적습니다.
