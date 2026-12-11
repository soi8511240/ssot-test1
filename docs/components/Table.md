# Table

> 파일: `src/components/ui/Table/Table.tsx` (+ `Table.module.css`) · 가이드: `/guide/table` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `TableCell`(node `8:900`), 2026-12-07. `sub` variant는 Figma에 없는 기존 모양. 규칙: `docs/stack.md` 4장 className 사용 범위, 8장 조회 목록 데이터 없음

```tsx
import {
  Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption,
} from "@/components/ui";
```

## Props

`Table`만 variant가 있습니다. `TableHead`·`TableCell`은 `align`, `TableCell`은 `strong`이 있습니다. 나머지는 각 HTML 태그(`thead`·`tbody`·`tfoot`·`tr`·`th`·`td`·`caption`)의 속성을 그대로 전달합니다.

| Props (`Table`) | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `variant` | `default` · `sub` | `default` | 모양. `default`: Figma TableCell 모양(칸 높이 44, 칸 아래 선만, 세로선 없음) + 바깥 테두리·둥근 모서리 / `sub`: Figma에 없는 기존 모양(바깥 테두리 없음, 진한 회색 머리글, 칸 높이 40, 세로선) |
| `orientation` | `horizontal` · `vertical` | `horizontal` | 머리글 위치. `horizontal`: 행 안에 `TableHead`(왼쪽 정렬) / `vertical`: 위쪽 `TableHeader` 한 줄 |
| 그 외 | `aria-label`, `id` 등 `<table>` 속성 | | `<table>`에 전달 (`className`은 바깥 `<div>`에 붙음) |

| 조각 | 태그 | 설명 |
| --- | --- | --- |
| `TableHeader` | `<thead>` | `vertical`의 머리글 줄 |
| `TableBody` | `<tbody>` | 본문 |
| `TableFooter` | `<tfoot>` | 전용 스타일 없음 (가이드 예시 없음) |
| `TableRow` | `<tr>` | 행 |
| `TableHead` | `<th>` | 머리글 칸. `align` 사용 가능 |
| `TableCell` | `<td>` | 내용 칸. `align`·`strong` 사용 가능, `colSpan` 등 전달 |
| `TableCaption` | `<caption>` | 화면에 표시되지 않음(`display: none`) |

| Props (`TableHead` · `TableCell`) | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `align` | `left` · `center` · `right` | 없음 | 칸 정렬. 없으면 기존 정렬(`horizontal` 머리글은 왼쪽, 그 밖은 브라우저 기본). HTML `align` 속성으로 나가지 않고 `data-align` + 클래스로 적용 |

| Props (`TableCell`) | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `strong` | `boolean` | `false` | 굵은 내용 칸 (Figma `type=body-strong`). 합계·핵심 값에 씁니다. `data-strong`이 붙음 |

### Figma → 코드 이름

Figma는 칸 하나(`TableCell`)를 `type`으로 나누지만, 코드는 새 컴포넌트를 만들지 않고 기존 `TableHead`·`TableCell`에 대응합니다(사용자 결정). `type`은 HTML 속성과 겹쳐 Prop으로 두지 않았습니다.

| Figma `TableCell` | 코드 |
| --- | --- |
| `type=header` | `<TableHead>` (`<th>`) |
| `type=body` | `<TableCell>` |
| `type=body-strong` | `<TableCell strong>` |
| `align=left` · `center` · `right` | `align="left"` · `"center"` · `"right"` (기존 Prop 그대로) |
| `label` (머리글 글자) · `text` (내용 글자) | `children` |

### 칸 모양 (Figma TableCell)

| 칸 | 배경 | 글자 | 글자 색 |
| --- | --- | --- | --- |
| `TableHead` | `--color-bg-subtle` | `label/sm-strong` 13·500 | `--color-text-tertiary` |
| `TableCell` | `--color-bg-canvas` | `label/md-regular` 14·400 | `--color-text-primary` |
| `TableCell strong` | `--color-bg-canvas` | `label/md-heavy` 14·700 | `--color-text-primary` |

- 칸 높이 44(`--size-control-lg`, 최소 높이), 여백 위아래 12 · 좌우 20, 칸 아래 선 1px `--color-border-default`, 세로 가운데 정렬.
- `default`는 바깥 테두리(`--color-border-subtle`, 모서리 `--radius-sm`)가 있어 마지막 행의 아래 선은 그리지 않습니다.
- `sub`는 칸 높이 40, 여백 8 · 16, 칸 오른쪽 세로선(`--color-border-default`, 행의 마지막 칸만 없음), 머리글 `--color-bg-disabled` 배경 + `--color-text-inverse` 글자를 유지합니다. 글자 크기는 위 표와 같습니다.
- 칸 높이는 최소 높이입니다. 칸 안 내용(입력창 등)이 더 높으면 칸이 같이 커집니다.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 조회 목록 | `orientation="vertical"` + `TableHeader` + `TableBody` | 설계 고객 목록 |
| 상세 정보 | `orientation="horizontal"`, 행마다 `TableHead` + `TableCell` 쌍 | 피보험자 상세 정보 |
| 입력 폼 | `horizontal`·`vertical` + `colgroup`으로 머리글 폭 고정 + 칸 안에 `TextField` | 피보험자 정보 입력 |
| 서브 목록 | `variant="sub" orientation="vertical"` (+ 첫 열 `Checkbox`) | 담보 선택 목록 |
| 칸 정렬 | `TableHead`·`TableCell`에 `align="left"` · `"center"` · `"right"` | 보험료(금액)는 `right` |
| 굵은 칸 | `<TableCell strong>` | 합계 보험료 |
| 가로 스크롤 | `<div className="overflow-x-auto">` 안에 `Table`(`className="whitespace-nowrap"`) | 열이 많은 목록 (`/publish/customer/list`) |
| 데이터 없음 | `TableBody` 안 한 행, `<TableCell colSpan={열 수}>` 안에 `EmptyState` | 조회 0건 (`docs/components/EmptyState.md`) |

```tsx
<Table orientation="vertical" aria-label="설계 고객 목록">
  <TableHeader>
    <TableRow>
      {columns.map((column) => (
        <TableHead key={column} scope="col">{column}</TableHead>
      ))}
    </TableRow>
  </TableHeader>
  <TableBody>
    {list.length > 0 ? (
      list.map((item) => (
        <TableRow key={item.id}>
          <TableCell>{item.name}</TableCell>
          {/* … */}
        </TableRow>
      ))
    ) : (
      <TableRow>
        <TableCell colSpan={columns.length}>
          <EmptyState title="조회된 고객이 없습니다." />
        </TableCell>
      </TableRow>
    )}
  </TableBody>
</Table>
```

- 열 폭은 `<colgroup><col className="w-30" /></colgroup>`처럼 `col`에 폭 클래스를 줍니다. (가이드 입력 폼 예시)

## 글자

> 텍스트 스타일 토큰(`docs/design_token.md` 2장). Figma `TableCell`(node `8:900`) 기준.

- 머리글(`TableHead`): `label/sm-strong`(13px · 500 · 줄 높이 1.4).
- 칸(`TableCell`): `label/md-regular`(14px · 400 · 줄 높이 1.4).
- 굵은 칸(`TableCell strong`): `label/md-heavy`(14px · 700 · 줄 높이 1.4).

## 접근성

- 표 이름은 `Table`에 `aria-label`로 붙입니다. `TableCaption`은 `display: none`이라 화면낭독기도 읽지 못합니다.
- 머리글 칸에는 방향을 적습니다. `vertical`은 `scope="col"`, `horizontal`은 `scope="row"`.
- 칸 안 입력칸·체크박스에는 이름을 붙입니다. 머리글 글자만으로는 연결되지 않습니다.
    - 예: `<TextField aria-label="고객명" />`, 행 선택 체크박스는 `aria-label="홍길동 선택"`
- 행 전체를 클릭 영역(`<TableRow onClick>`)으로 만들지 않습니다. 키보드로 누를 수 없습니다. 이동은 칸 안에 `Button`(링크는 `asChild`)을 둡니다.
- 정렬·선택 상태를 색으로만 나타내지 않습니다.

## 하면 안 되는 것

- `className`으로 칸 높이·여백·글자 크기·머리글 색 바꾸기 → `variant`를 쓰거나 새 variant를 추가합니다.
- `className="text-right"` 등으로 칸 정렬 바꾸기 → `align`을 씁니다.
- `className="font-bold"`나 `<strong>`으로 칸 글자 굵게 하기 → `strong`을 씁니다.
    - 허용: `Table`의 `className`으로 배치(`w-full`, `mt-4`), `col`의 폭 클래스
- 레이아웃(화면 나누기)을 표로 만들기 → 표는 행·열이 있는 데이터에만 씁니다.
- 데이터 없음을 빈 `TableBody`로 두기 → 위 "데이터 없음" 형태를 씁니다.
- 열이 많아 넘치는 표를 그대로 두기 → `overflow-x-auto` 묶음으로 감싸 가로 스크롤을 줍니다.
- 표 가로 스크롤에 `ScrollArea` 쓰기 → 브라우저 스크롤바가 숨겨지고, 가로 스크롤바는 표 맨 아래에 마우스를 올렸을 때만 보여 스크롤할 수 있는지 알기 어렵습니다. (`ScrollBar`가 `ScrollArea` 자식이면 viewport 안에 들어감. 가이드 Table 예시도 같은 구조)

## 알려진 제약

- `TableCaption`이 `display: none`이라 표 설명이 보조기기에 전달되지 않습니다. (위 접근성 첫 줄로 대신함)
- `TableFooter`는 전용 스타일이 없습니다.
- 가이드 입력 폼 예시의 `TextField`·`Checkbox`에 이름(`aria-label`)이 없습니다. 가이드 샘플은 이번 작업(문서 작성) 범위가 아니라 그대로 둡니다.
