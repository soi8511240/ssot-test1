# TextList

> 파일: `src/components/ui/TextList/TextList.tsx` (+ `TextList.module.css`) · 가이드: `/guide/text-list` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-02). 규칙: `docs/stack.md` 4장 className 사용 범위, `docs/design_token.md` 5장 간격

```tsx
import { TextList } from "@/components/ui";
import type { TextListItem, TextListMarkerType, TextListSize } from "@/components/ui";
```

앞에 기호·번호(마커)가 붙는 글 목록입니다. 항목은 두 가지 방법으로 넣습니다. 둘 다 쓰면 `items`가 먼저, `TextList.Item`이 뒤에 붙습니다.

| 방법 | 구성 |
| --- | --- |
| 배열 | `items={["…", { content: "…", type: "decimal" }]}` |
| JSX | `<TextList.Item>…</TextList.Item>`를 자식으로 나열 |

## Props

**`TextList`**

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `type` | `dot`(•) · `star`(★) · `square`(■) · `decimal`(1.) · `circled`(①) | `dot` | 목록 전체 마커 |
| `markerType` | `type`과 같음 | | `type`의 별칭. 둘 다 있으면 `type` 우선. **`type`을 씁니다** |
| `start` | `number` | `1` | `decimal`·`circled`의 시작 번호 |
| `size` | `sm`(14px) · `md`(16px) · `lg`(18px) | `md` | 글자·마커 크기 |
| `gap` | `number`(px) · `string`(CSS 길이) | `8px` | 항목 사이 세로 간격 |
| `items` | `TextListItem[]` | 없음 | 항목 배열 (아래) |
| `children` | `TextList.Item` | 없음 | JSX 항목 |
| `className` | `string` | | `<ul>`에 붙음. 배치용 |

- `id`·`aria-label` 등 그 밖의 HTML 속성은 전달되지 않습니다.

**항목** (`items[]`의 객체 또는 `TextList.Item`의 Props)

| Props | 값 | 설명 |
| --- | --- | --- |
| `content` (`TextList.Item`은 `children`) | `ReactNode` | 필수. 항목 내용 |
| `type` · `markerType` | 위 마커 값 | 이 항목만 마커 바꾸기 (`type` 우선) |
| `marker` | `ReactNode` | 마커를 직접 지정 (예: `"→"`). 있으면 `type` 계산 무시 |
| `number` | `number` | `decimal`·`circled`의 번호를 강제 지정 |
| `id` | `string \| number` | React key (없으면 순서 번호) |

- 문자열·ReactNode 항목은 목록 전체 `type`을 따릅니다.
- 번호는 `start + 목록 안 순서`로 정해집니다. 중간 항목의 마커 모양이 달라도 순서는 그대로 셉니다.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 기호 목록 | `type="dot"`(기본) · `star` · `square` | 가입 시 유의 사항 |
| 번호 목록 | `type="decimal"` + `start` | 청약 절차 1. 2. 3. |
| 원 번호 | `type="circled"` | 보장 내용 ①②③ |
| 크기 | `size="sm"` · `lg` | 표 아래 작은 안내 문구 |
| 항목별 마커 | `items` 객체의 `type`·`marker`·`number` | 안내 중 한 줄만 화살표(→) |
| JSX 항목 | `TextList.Item` | 항목 안에 강조 글자가 섞일 때 |

```tsx
<TextList
  type="decimal"
  items={[
    "피보험자 정보를 입력합니다.",
    "담보를 선택합니다.",
    "보험료를 확인하고 설계서를 저장합니다.",
  ]}
/>

<TextList size="sm">
  <TextList.Item>가입 나이는 만 15세부터 65세까지입니다.</TextList.Item>
  <TextList.Item marker="→">자세한 내용은 약관을 확인하세요.</TextList.Item>
</TextList>
```

- `gap`은 간격 토큰(`docs/design_token.md` 5장)의 8·16·24px만 씁니다. 8px이면 생략합니다.

## 접근성

- 마커는 `aria-hidden`이라 화면낭독기가 읽지 않습니다. 목록은 항상 `<ul>`(순서 없는 목록)로 나옵니다.
    - 번호 자체가 뜻을 가지는 내용(절차 순서, "③항 참조"처럼 번호로 가리키는 내용)은 번호 없이도 순서가 통하게 문장을 씁니다.
- `marker`에 아이콘을 넣어도 읽히지 않습니다. 뜻이 있는 표시(필수, 주의)는 `content` 글자에 넣습니다.
- 색만으로 강조하지 않습니다. 강조할 항목은 글자(예: "필수")를 함께 씁니다.

## 하면 안 되는 것

- `className`으로 글자 크기·색·마커 모양 바꾸기 → `size`·`type`·`marker`를 씁니다.
    - 허용: `className="mt-4"`, 폭(`max-w-*`) 같은 배치
- `gap`에 간격 토큰 밖의 값(`10`, `12` 등) 쓰기
- 자식에 `<li>`를 직접 넣기 → `TextList.Item`을 씁니다. (`TextList.Item`이 아닌 자식은 항목 내용으로 들어가 `<li>` 안에 `<li>`가 생김)
- `TextList.Item`을 `TextList` 밖에서 쓰기 → 아무것도 그리지 않습니다.
- 한 목록에서 `type` 대신 `markerType`, 항목 객체에서 `type`·`markerType`을 섞어 쓰기 → `type`으로 통일합니다.

## 알려진 제약

- `decimal`·`circled`도 `<ul>`이고 번호가 `aria-hidden`이라 보조기기에 순서 목록으로 전달되지 않습니다.
- `circled`는 ①~⑳(1~20)까지만 원 번호이고, 21부터는 점 없이 숫자만 나옵니다.
- 마커 글자 굵기는 600으로 고정입니다.
- 가이드 예시가 `gap={10}`·`gap={12}`를 씁니다(간격 토큰 밖). 가이드 샘플은 이번 작업(문서 작성) 범위가 아니라 그대로 둡니다.
