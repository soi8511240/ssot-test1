# Tabs

> 파일: `src/components/ui/Tabs/Tabs.tsx` (+ `Tabs.types.ts`, `Tabs.module.css`) · 가이드: `/guide/tabs` (Samples · Playground 탭), `/guide/page-scroll-spy`
> 기준: 컴포넌트 코드 (2026-12-02). 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import {
  Tabs, TabsList, TabsTrigger, TabsContent,
  TabsScrollSpyPanel, useTabActive,
} from "@/components/ui";
import type { TabsScrollSpyConfig, TabsScrollSpyPanelProps } from "@/components/ui";
```

Radix Tabs 기반입니다. 쓰는 방법은 두 가지입니다.

| 구성 | 언제 | 패널 |
| --- | --- | --- |
| `Tabs` + `TabsContent` | 탭을 누르면 내용이 바뀌는 일반 탭 | 활성 탭 내용만 보임 (비활성 내용은 DOM에서 빠짐) |
| `Tabs scrollSpy` + `TabsScrollSpyPanel` | 긴 화면에서 구역으로 이동하는 앵커 메뉴 | 모든 패널이 펼쳐져 있고, 스크롤 위치에 따라 활성 탭이 바뀜 |

## Props

**`Tabs`** (Radix `Tabs.Root` 속성 + 아래)

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `variant` | `default` · `btn` | `default` | 모양. `default`: 글자 탭 + 아래 3px 밑줄(활성은 그라디언트), 글자 20px / `btn`: 둥근 버튼형(높이 48), 활성은 진한 배경·흰 글자 |
| `size` | `sm` | 없음 | 작은 글자(16px, 최소 높이 32). **`variant="default"`에서만 적용** |
| `type` | `line` | 없음 | 탭 목록 아래 전체 1px 구분선. **`variant="default"`에서만 적용** |
| `orientation` | `horizontal` · `vertical` | `horizontal` | 세로면 탭 목록이 왼쪽, 내용이 오른쪽 |
| `value` / `defaultValue` | `string` | 없음 | 선택 탭 (제어형 / 비제어형) |
| `onValueChange` | `(value: string) => void` | 없음 | 사용자가 탭을 고를 때 |
| `activationMode` | `automatic` · `manual` | `automatic` | 방향키로 옮길 때 바로 선택 / Enter·Space로 선택 |
| `scrollSpy` | `TabsScrollSpyConfig` | 없음 | 아래 scrollSpy 표. 켜면 `value`·`defaultValue`는 무시됨 |
| `className` | `string` | | 루트(`flex`)에 붙음. 배치용 (예: `gap-4`) |

- `size="default"`는 연결된 스타일이 없어 생략과 같습니다. 기본 크기는 `size`를 쓰지 않습니다.

**`TabsList`** · **`TabsTrigger`** · **`TabsContent`**: Radix 속성을 그대로 전달합니다.

| 조각 | 주요 Props | 설명 |
| --- | --- | --- |
| `TabsList` | `className` | 탭 묶음. 가로면 폭 100%, `default` 간격 24px / `btn` 간격 8px. `variant`·`size`·`type`은 `Tabs`에서 자동으로 받음 |
| `TabsTrigger` | `value`(필수), `disabled` | 탭 버튼. 비활성이면 반투명(0.5)·클릭 불가 |
| `TabsContent` | `value`(필수) | 탭 내용 |

- `variant="btn"` 트리거 안에는 `className="icon"`(아이콘, 비활성일 때 흑백) · `"text"`(글자, 500) · `"value"`(숫자, 굵게)를 붙인 요소를 둘 수 있습니다. (가이드 "Horizontal · variant: btn")

**`scrollSpy`** (`TabsScrollSpyConfig`)

| 키 | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `scrollContainerRef` | `RefObject<HTMLElement \| null>` | — (필수) | 스크롤되는 상자 |
| `sectionIds` | `readonly string[]` | — (필수) | 패널 DOM id 목록. `TabsTrigger value`와 같게 둠 |
| `activeLineRatio` | `number` | `0.22` | 상자 위에서 이 비율 위치를 지난 마지막 구역이 활성 |
| `scrollOffsetPx` | `number` | `0` | 탭 클릭 시 위에서 뺄 픽셀 (sticky 탭 높이) |

**`TabsScrollSpyPanel`** (`<div>` 속성 + 아래)

| Props | 값 | 설명 |
| --- | --- | --- |
| `value` | `string` | 필수. 연결할 `TabsTrigger value` |
| `panelId` | `string` | 패널 DOM id. 생략하면 `value` |

**`useTabActive()`**: `TabsContent`·`TabsScrollSpyPanel` 안의 컴포넌트에서 그 패널이 활성인지 `boolean`으로 돌려줍니다.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 기본 | `Tabs defaultValue` + `TabsList` + `TabsContent` | 주계약 / 특약 / 보험료 |
| 작은 글자 + 구분선 | `size="sm" type="line"` | 설계서 상세 하위 탭 |
| 버튼형 (아이콘·건수) | `variant="btn"`, 트리거 안 `icon`·`text`·`value` | 설계 상태별 건수(작성중 3, 완료 5) |
| 세로 | `orientation="vertical"` (+ `variant="btn"`) | 설정 화면 왼쪽 메뉴 |
| 비활성 탭 | `TabsTrigger disabled` | 가입 불가 상품 탭 |
| 스크롤 앵커 | `scrollSpy` + `TabsScrollSpyPanel` + sticky `TabsList` | 설계서 구역(고객 정보 / 담보 / 보험료) 이동 |

```tsx
<Tabs defaultValue="main" type="line" className="gap-4">
  <TabsList>
    <TabsTrigger value="main">주계약</TabsTrigger>
    <TabsTrigger value="rider">특약</TabsTrigger>
    <TabsTrigger value="premium">보험료</TabsTrigger>
  </TabsList>
  <TabsContent value="main">…</TabsContent>
  <TabsContent value="rider">…</TabsContent>
  <TabsContent value="premium">…</TabsContent>
</Tabs>
```

```tsx
const scrollRef = useRef<HTMLDivElement>(null);
const SECTION_IDS = ["customer", "coverage", "premium"] as const;

<div ref={scrollRef} className="overflow-y-auto">
  <Tabs
    scrollSpy={{ scrollContainerRef: scrollRef, sectionIds: SECTION_IDS, scrollOffsetPx: 56 }}
    size="sm"
  >
    <TabsList className="sticky top-0 bg-base">
      <TabsTrigger value="customer">고객 정보</TabsTrigger>
      {/* … */}
    </TabsList>
    <TabsScrollSpyPanel value="customer" className="scroll-mt-14">…</TabsScrollSpyPanel>
    {/* … */}
  </Tabs>
</div>
```

- 탭 목록과 내용 사이 간격은 `Tabs`의 `className`(`gap-4` 등)으로 줍니다.
- `scrollSpy`에서는 `onValueChange`가 탭을 **눌렀을 때만** 호출됩니다. 스크롤로 활성 탭이 바뀔 때는 호출되지 않습니다.

## 접근성

- Radix가 `tablist`·`tab`·`tabpanel` 역할, `aria-selected`, `aria-controls`, 방향키·Home·End 이동을 자동으로 넣어 줍니다. 트리거를 `<div>`로 바꾸거나 `onClick`을 따로 달지 않습니다.
    - 가로는 ←·→, 세로(`orientation="vertical"`)는 ↑·↓로 이동합니다.
    - `activationMode="manual"`이면 방향키는 포커스만 옮기고 Enter·Space로 선택합니다.
- 탭 글자는 내용을 알 수 있게 씁니다. 예: "Tab 1" (X) → "특약" (O)
- `variant="btn"`의 아이콘은 글자와 같은 뜻이면 장식이므로 `aria-hidden`을 줍니다. 건수(`value`)는 글자로 읽히므로 탭 이름과 이어 읽어도 뜻이 통하게 씁니다.
- 탭 목록이 여러 개면 `TabsList`에 `aria-label`로 구분합니다.
- 트리거 전용 포커스 스타일이 없어 브라우저 기본 포커스 표시를 그대로 씁니다. `outline`을 없애지 않습니다.

## 하면 안 되는 것

- `className`으로 탭 글자 크기·색·밑줄·배경 바꾸기 → `variant`·`size`·`type`을 쓰거나 새 variant를 추가합니다.
    - 허용: `Tabs className="gap-4"`, `TabsList className="sticky top-0 bg-base"`(scrollSpy의 sticky 고정과 가려짐 방지 배경), `TabsScrollSpyPanel className="scroll-mt-14"`
- `variant="btn"`에 `size`·`type` 주기 → 적용되지 않습니다.
- `scrollSpy` 없이 `TabsScrollSpyPanel` 쓰기, `scrollSpy`에 `TabsContent` 쓰기 → 두 구성을 섞지 않습니다.
- 페이지 이동(라우트 변경) 메뉴를 Tabs로 만들기 → `tab` 역할은 화면 안 내용 전환용입니다. 이동은 링크(`Button asChild` 등)를 씁니다.

## 알려진 제약

- `size`·`type`이 `string`으로 선언되어 있어 없는 값(`size="lg"` 등)을 넣어도 타입 오류가 나지 않고 모양도 바뀌지 않습니다.
- `TabsContent`는 비활성 탭 내용을 DOM에서 빼므로, 그 안에서 `useTabActive()`는 사실상 항상 `true`입니다. 가이드 "useTabActive 훅" 예시도 같은 상태입니다. `false`가 의미 있는 곳은 `TabsScrollSpyPanel` 안입니다.
- `scrollSpy`에서 `TabsTrigger`의 `aria-controls`가 Radix가 만든 id(존재하지 않는 `TabsContent`)를 가리키고, `TabsScrollSpyPanel`(`role="tabpanel"`)에는 `aria-labelledby`가 없어 탭과 패널이 보조기기에서 연결되지 않습니다.
- `variant="default"`의 hover 스타일에 `border-color`가 있지만 트리거에 테두리가 없어 효과가 없습니다.
- 가이드 "Vertical" 예시의 `className="flex-row"`는 세로 방향 기본 스타일과 같아 없어도 됩니다. 가이드 `sampleLayout`은 `TabsList className="sticky!"`(important)를 씁니다. 가이드 샘플은 이번 작업(문서 작성) 범위가 아니라 그대로 둡니다.
