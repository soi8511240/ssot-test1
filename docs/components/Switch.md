# Switch

> 파일: `src/components/ui/Switch/Switch.tsx` (+ `Switch.module.css`) · 가이드: `/guide/switch` (Samples · Playground 탭, 샘플 파일은 `src/publish/guide/components/sampleToggle.tsx`)
> 기준: 컴포넌트 코드 (2026-12-02). 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { Switch } from "@/components/ui";
```

Radix Switch 기반입니다. 켜고 끄는 설정 하나를 바로 바꿀 때 씁니다.

## Props

**Switch** (Radix `Switch.Root` 속성 + 아래)

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `checked` + `onCheckedChange` | `boolean` / `(checked: boolean) => void` | — | 제어형 (값은 부모 `useState`) |
| `defaultChecked` | `boolean` | `false` | 처음 켜짐 상태 (비제어형) |
| `size` | `default` · `sm` | `default` | 크기. `sm`은 켜짐·꺼짐 문구를 표시하지 않음 |
| `onLabel` | 글자 · 요소 | `"ON"` | 켜졌을 때 안쪽 문구 (`size="default"`에서만 표시) |
| `offLabel` | 글자 · 요소 | `"OFF"` | 꺼졌을 때 안쪽 문구 (`size="default"`에서만 표시) |
| `disabled` | `boolean` | `false` | 비활성 (반투명 0.5) |
| 그 외 | `id`, `name`, `value`, `required`, `aria-*` 등 | | 스위치(`button role="switch"`)에 전달 |

## 쓸 수 있는 형태 (가이드에 있는 것만)

| 형태 | 구성 | 보험 설계 예 |
| --- | --- | --- |
| 기본 | `<Switch />` (ON/OFF 문구) | 알림 받기 |
| 작은 크기 | `size="sm"` (문구 없음) | 표 안·목록 안 설정 |
| 제어형 | `checked` + `onCheckedChange` | 켜면 아래 입력 항목을 보여 줄 때 |
| 문구 바꾸기 | `onLabel="사용"` `offLabel="미사용"` | 특약 사용 여부, 공개 설정 |
| 비활성 | `disabled` | 가입 조건상 바꿀 수 없는 설정 |

- variant Props는 없습니다. 켜짐 색은 `size`에 따라 다릅니다: `default`는 `--btn-b`, `sm`은 `--primary`. 꺼짐 색은 둘 다 `--btn-g`.
- 가이드 "Custom labels" 예시는 문구가 길어 `className="w-20"`으로 폭을 넓힙니다.

## 크기

| 항목 | `default` | `sm` |
| --- | --- | --- |
| 전체 (`.switchRootSize*`) | 최소 폭 68px · 높이 32px · 안쪽 여백 4px | 26 × 16px · 안쪽 여백 2px |
| 동그라미 (`.switchThumb`) | 24 × 24px | 12 × 12px |
| 문구 (`.switchText`) | 14px, 굵기 700, 흰 글자(`--font-w`) | 표시 안 함 |

- 문구가 길면 최소 폭 68px을 넘어 스위치가 넓어질 수 있습니다.

## 접근성

- Radix가 `role="switch"`, `aria-checked`, `Space`·`Enter` 키 토글을 자동으로 넣어 줍니다.
- **이름을 반드시 붙입니다.** 컴포넌트에 라벨 기능이 없고, 안쪽 ON/OFF 문구는 `aria-hidden`이라 이름이 되지 않습니다.
    - 보이는 글자가 있으면 `<label htmlFor={id}>` + `Switch id={id}`로 연결합니다.
    - 보이는 글자가 없으면 `aria-label`로 무엇을 켜고 끄는지 적습니다. 예: `aria-label="알림 받기"`
- 켜짐·꺼짐 상태는 `aria-checked`로 전달되므로 문구(`onLabel`·`offLabel`)에 상태 설명을 따로 넣지 않아도 됩니다.
- id는 `useId()`로 만듭니다. 하드코딩하지 않습니다.

```tsx
const alarmId = useId();

<div className="flex items-center gap-2">
  <Switch id={alarmId} checked={alarm} onCheckedChange={setAlarm} />
  <label htmlFor={alarmId}>알림 받기</label>
</div>
```

## 하면 안 되는 것

- `className`으로 높이·색·동그라미 크기 바꾸기 → `size`를 쓰거나 새 variant를 추가합니다.
- `size="sm"`에 `onLabel`·`offLabel` 넣고 문구가 보이길 기대하기 → `sm`은 문구를 숨깁니다.
- 이름 없이 쓰기 (`aria-label`도 `<label>` 연결도 없음) → 화면낭독기에서 무엇을 켜는지 알 수 없습니다.
- 여러 항목 중 고르는 선택에 쓰기 → 하나 고르기는 `Radio`, 여러 개 고르기는 `Checkbox`를 씁니다.

## 알려진 제약

- 꺼짐 상태 문구(흰 글자 `--font-w` on `--btn-g`)는 글자 대비가 낮습니다. (라이트 모드 #ffffff / #b8c2cc)
- `sm` 크기(26 × 16px)는 누르는 영역이 작습니다.
- 가이드 예시는 보이는 글자(`<span>`)와 `aria-label`을 따로 적어 `<label>`로 연결되어 있지 않습니다. 가이드 샘플은 이번 작업(문서 작성) 범위가 아니라 그대로 둡니다.
