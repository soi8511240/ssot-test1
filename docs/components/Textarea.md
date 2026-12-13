# Textarea

> 파일: `src/components/ui/TextArea/Textarea.tsx` (+ `TextArea.module.css`) · 가이드: `/guide/textarea` (Samples · Playground 탭)
> 기준: 컴포넌트 코드 (2026-12-02). 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { Textarea } from "@/components/ui";
// 위·아래에 글자·버튼을 붙일 때 (TextField 문서 참고)
import { TextFieldGroup, TextFieldGroupAddon, TextFieldGroupText, TextFieldGroupButton, TextFieldGroupTextarea } from "@/components/ui";
```

기본 `<textarea>`에 공통 모양만 입힌 컴포넌트입니다. 폴더 이름은 `TextArea/`, 컴포넌트 이름은 `Textarea`입니다.

## Props

**Textarea** — 여러 줄 입력창

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `value` / `onChange` | `string` / 이벤트 | — | 제어형으로 씁니다 (값은 부모 `useState`) |
| `rows` | `number` | 브라우저 기본 | 처음 보이는 줄 수. 최소 높이는 64px |
| `maxLength` | `number` | — | 입력할 수 있는 최대 글자 수 |
| 그 외 | `id`, `name`, `placeholder`, `disabled`, `readOnly`, `aria-*` 등 `<textarea>` 속성 | | 그대로 전달 |

- variant·size Props는 없습니다.
- **폼 라이브러리(React Hook Form 등):** `<textarea>`에 속성이 그대로 가므로 `register`로 바로 연결됩니다.

**TextFieldGroupTextarea** — `TextFieldGroup` 안에서 쓰는 Textarea (`Textarea`와 같은 Props). 묶음 안 모양(위아래 여백 12px, 크기 조절 손잡이 없음)이 붙습니다. 묶음 구성은 `docs/components/TextField.md`를 따릅니다.

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 기본 | `<Textarea rows={4} />` | 상담 메모 |
| 글자 수 표시 | `maxLength` + 아래에 안내 문구·`{길이} / {최대}` 카운터 | 요청사항 (최대 500자) |
| 위 안내 | `TextFieldGroup` + `TextFieldGroupAddon align="block-start"` + `TextFieldGroupTextarea` | "상세 설명" 제목 |
| 아래 동작 | `TextFieldGroupAddon align="block-end"` + `TextFieldGroupText` · `TextFieldGroupButton` | 첨부 개수 + 업로드 버튼 |
| 묶음 + 글자 수 | `block-end`에 안내 문구와 카운터 | 내부 공유 메모 (최대 300자) |
| 상태 | `disabled`, `readOnly`, `aria-invalid="true"`(빨간 테두리) | |

- 가이드 카운터는 90% 이상 입력하면 글자를 빨간색(`text-red`)으로 바꾸고, `aria-live="polite"`로 바뀐 숫자를 알립니다.

## 크기

| 항목 | 값 (`TextArea.module.css`) |
| --- | --- |
| 폭 | 100% (부모를 꽉 채움) |
| 최소 높이 | 64px |
| 안쪽 여백 | 위아래 8px · 좌우 12px |
| 글자 크기 / 줄 높이 | 14px / 20px |
| 테두리 / 모서리 | 1px `--line02` / 8px |
| 크기 조절 | 세로만 (`resize: vertical`). `TextFieldGroupTextarea`는 조절 안 됨 |

## 접근성

- **라벨을 반드시 연결합니다.** 컴포넌트에 라벨 기능이 없으므로 페이지에서 `useId()`로 만든 id를 `<label htmlFor>`와 `Textarea id`에 함께 넣습니다. `placeholder`를 라벨 대신 쓰지 않습니다.
- 안내 문구·글자 수 카운터는 `aria-describedby`로 연결합니다. 여러 개면 id를 띄어 써서 함께 넣습니다.
- 오류는 `aria-invalid="true"`와 함께 오류 문구를 화면에 보이게 쓰고 `aria-describedby`로 연결합니다. 빨간 테두리만으로 오류를 알리지 않습니다.
- id를 하드코딩(`id="textarea-hint"`)하지 않습니다. 같은 화면에 두 번 쓰이면 충돌합니다.

```tsx
const MAX = 500;
const memoId = useId();
const hintId = useId();
const countId = useId();

<label htmlFor={memoId}>요청사항</label>
<Textarea
  id={memoId}
  value={memo}
  onChange={(e) => setMemo(e.target.value)}
  maxLength={MAX}
  rows={5}
  aria-describedby={`${hintId} ${countId}`}
/>
<div className="flex items-center justify-between gap-2 text-sm">
  <span id={hintId} className="text-font-g">최대 {MAX}자까지 입력할 수 있습니다.</span>
  <span id={countId} aria-live="polite">{memo.length} / {MAX}</span>
</div>
```

## 하면 안 되는 것

- 높이는 `className`이 아니라 `rows`로 정합니다.
- `TextFieldGroup` 안에서 `Textarea`를 직접 쓰기 → `TextFieldGroupTextarea`를 씁니다.
- 한 줄 입력에 Textarea 쓰기 → `TextField`을 씁니다.

## 알려진 제약

- `readOnly`는 모양이 따로 없어 입력 가능한 상태와 똑같이 보입니다.
- 포커스·오류 테두리 그림자는 토큰이 아닌 고정 색(`rgba(37, 99, 235, …)`, `rgba(220, 38, 38, …)`)이라 다크모드에서 바뀌지 않습니다.
- 가이드 "최대 글자 수" 예시는 id를 하드코딩(`textarea-hint`, `textarea-count`)하고 라벨 없이 `placeholder`만 있습니다. 가이드 샘플은 이번 작업(문서 작성) 범위가 아니라 그대로 둡니다.
