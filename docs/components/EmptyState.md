# EmptyState

> 파일: `src/components/ui/EmptyState/EmptyState.tsx` (+ `EmptyState.module.css`) · 가이드: `/guide/empty-state` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-01). 규칙: `docs/stack.md` 4장 className 사용 범위, 8장 조회 목록 데이터 없음

```tsx
import { EmptyState } from "@/components/ui";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `title` | `ReactNode` | 필수 | 안내 문구 |
| `description` | `ReactNode` | 없음 | 보조 문구 (다음에 할 일 안내) |
| `icon` | `IconName` · `null` | `"search"` | 위쪽 아이콘(48px). `null`이면 숨김 |
| `children` | `ReactNode` | 없음 | 문구 아래 버튼 영역 |
| 그 외 | `id`, `role`, `aria-*` 등 `<div>` 속성 | | 그대로 전달 |

- variant·size는 없습니다. 디자인 원본이 나와 다른 모양이 필요하면 variant를 추가합니다.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 기본 | `title` | "조회된 고객이 없습니다." |
| 보조 문구 | `title` + `description` | "검색 조건을 바꿔 다시 조회해 주세요." |
| 동작 버튼 | `title` + `description` + `children`(Button) | [조건 초기화] |
| 테이블 안 | `TableBody` > `TableRow` > `TableCell colSpan` 안에 넣음 | 설계 고객 목록 0건 |

```tsx
<TableRow>
  <TableCell colSpan={columns.length}>
    <EmptyState title="조회된 고객이 없습니다." description="검색 조건을 바꿔 다시 조회해 주세요." />
  </TableCell>
</TableRow>
```

- 버튼은 `variant="outline" size="sm"`을 씁니다. 한 개만 둡니다.
- 조회 결과 없음에는 아이콘 기본값(`search`)을 그대로 씁니다.

## 접근성

- 아이콘은 꾸밈이라 `aria-hidden`이 붙어 있습니다. 뜻은 `title` 글자로 전달합니다.
- 조회 버튼을 누른 뒤 결과가 0건으로 바뀌는 화면이면 `role="status"`를 넘겨 화면낭독기가 안내 문구를 읽게 합니다.
- 버튼에는 `type="button"`을 적습니다.

## 하면 안 되는 것

- `className`으로 글자 크기·색·안쪽 여백 바꾸기 → 필요하면 variant를 추가합니다.
- 페이지마다 `<div className="noData">`처럼 직접 만들기 → 이 컴포넌트를 씁니다.
- `title` 없이 아이콘만 표시하기
- 안내 문구를 디자인 원본과 다르게 임의로 짓기 → 원본이 없으면 사용자에게 확인합니다.

## 알려진 제약

- `Icon`이 글자색을 `text-font-g`로 고정하고, `search.svg`는 색(`#7A8599`)이 파일에 들어 있어 다크모드에서도 같은 회색입니다. (`docs/tasks.md` Backlog의 Icon 색 지정 문제와 같음)
