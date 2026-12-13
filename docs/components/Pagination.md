# Pagination

> 파일: `src/components/ui/Pagination/Pagination.tsx` (+ `Pagination.module.css`) · 가이드: `/guide/pagination` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-01). 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { Pagination } from "@/components/ui";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `total` | `number` | 필수 | 전체 페이지 수 |
| `current` | `number` | 필수 | 현재 페이지 (1부터) |
| `onPageChange` | `(page: number) => void` | 없음 | 페이지를 누를 때 호출 |
| `max` | `number` | `10` | 한 번에 보이는 페이지 번호 수이자 `<<` `>>` 이동 거리 |
| `ellipsis` | `boolean` | `false` | 첫·마지막 페이지를 고정하고 사이를 `…`로 줄임. `max`는 3 이상 |
| `getHref` | `(page: number) => string` | 없음 | 지정하면 각 버튼이 실제 주소 링크가 됨. 없으면 `href="#"` + 이동 막음 |
| `className` | `string` | | 바깥 `<nav>`에 붙음 (배치용) |
| 그 외 | `id`·`aria-label`·`data-*` 등 `<nav>` 속성 | | 바깥 `<nav>`에 그대로 전달. 한 화면에 두 개 이상이면 `aria-label`로 구분합니다 |

- 버튼 순서: `<<`(max만큼 앞) · `<`(1 앞) · 번호 · `>`(1 뒤) · `>>`(max만큼 뒤). `<<` `>>`는 항상 보입니다.
- 첫 페이지·마지막 페이지에서는 해당 방향 버튼이 `aria-disabled`로 흐려집니다.
- 상태를 들고 있지 않는 제어형입니다. `current`와 `onPageChange`를 함께 연결합니다.
- 조각(`PaginationNav`, `PaginationLink`, `PaginationPrevious` 등)도 내보내지만 가이드 예시가 없습니다. 페이지에서는 `Pagination` 하나만 씁니다.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 기본 | `total` + `current` + `onPageChange` | 설계 고객 목록 10개씩 |
| 줄임표 | `ellipsis` + `max={5}` 등 | 페이지가 많은 목록 |
| 점프 거리 조절 | `max` 변경 (번호 수와 `<<` `>>` 거리가 같이 바뀜) | |
| 주소 기반 | `getHref={(page) => \`?page=${page}\`}` | 새로고침·뒤로 가기에도 페이지 유지 |

```tsx
const [page, setPage] = useState(1);

<Pagination total={totalPages} current={page} onPageChange={setPage} />
```

- 목록 아래, 가운데에 둡니다(`<nav>`가 가로 가운데 정렬). 목록과의 간격은 `mt-6` 등 `2`·`4`·`6`만 씁니다.
- 조회 결과가 0건이면 Pagination을 표시하지 않습니다. (`total`이 0일 때 전용 처리 없음)

## 접근성

- 현재 페이지 버튼에 `aria-current="page"`가 붙습니다.
- 이전·다음·점프 버튼은 `aria-label`이 영어로 고정되어 있습니다("Go to previous page" 등). `<nav>`의 이름도 `pagination`입니다. 아래 알려진 제약 참고.
- `aria-disabled` 버튼은 마우스만 막히고 Tab으로는 갈 수 있습니다.

## 하면 안 되는 것

- 페이지에서 조각(`PaginationLink` 등)을 직접 조합해 다른 모양 만들기 → `Pagination`을 씁니다.
- `getHref` 없이 `onPageChange`도 빼기 → 눌러도 아무 일이 일어나지 않습니다.

## 알려진 제약

- 접근 이름이 영어입니다: `<nav aria-label="pagination">`, "Go back 10 pages"(점프 거리가 `max`여도 문구는 10 고정), "Go to previous page", "Go to next page", "Go forward 10 pages". `Pagination`에서 바꿀 Props가 없습니다.
- `ellipsis`의 `…` 아이콘이 `lucide-react`(`MoreHorizontalIcon`)입니다. 아이콘 규칙(`src/assets/icons/`만 사용)과 다릅니다. (`docs/pending.md` P9)
- 첫 페이지에서 `<<`를 키보드로 누르면 `onPageChange(1)`이 다시 호출됩니다. (`<` `>`는 막혀 있음)
- `getHref`가 없으면 링크가 `href="#"`입니다. 이동은 막지만 render-lint G7(아무 데도 안 가는 링크) 대상이 될 수 있습니다.
