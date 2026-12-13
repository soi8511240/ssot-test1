# Switch

> 파일: `src/components/ui/Switch/Switch.tsx` (+ `Switch.module.css`) · 가이드: `/guide/switch` (Samples · Playground 탭, 샘플 파일은 `src/publish/guide/components/sampleToggle.tsx`)
> 기준: Figma `Test-AI-Native-Sales` Primitives `Switch`(node `2008:1699`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { Switch } from "@/components/ui";
```

Radix Switch 기반입니다. 켜고 끄는 설정 하나를 바로 바꿀 때 씁니다.

## Props

**Switch** (Radix `Switch.Root` 속성)

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `checked` + `onCheckedChange` | `boolean` / `(checked: boolean) => void` | — | 제어형 (Figma `checked`) |
| `defaultChecked` | `boolean` | `false` | 처음 켜짐 상태 (비제어형) |
| `disabled` | `boolean` | `false` | 비활성 (투명도 40%) |
| 그 외 | `id`, `name`, `value`, `required`, `aria-*` 등 | | 스위치(`button role="switch"`)에 전달 |

- 크기는 Figma 한 가지(36 × 20)뿐이라 `size` Prop이 없습니다. 안쪽 ON/OFF 문구도 없습니다.
- **폼 라이브러리(React Hook Form 등):** `Controller`로 `checked`·`onCheckedChange`·`onBlur`·`name`·`disabled`·`ref`를 연결합니다. `ref`가 스위치 `<button>`에 붙어 오류 시 자동 포커스도 됩니다.

## 모양

| checked | 바탕 | 동그라미 |
| --- | --- | --- |
| `true` | `--color-bg-brand` | 16px 흰색(`--color-bg-canvas`), 오른쪽 |
| `false` | `--color-bg-disabled` | 16px 흰색, 왼쪽 |

- 전체 36 × 20, 끝까지 둥긂(`--radius-full`), 안쪽 여백 2.
- Figma에 없는 상태: `disabled`는 Button과 같은 투명도 40%.

## 접근성

- Radix가 `role="switch"`, `aria-checked`, `Space`·`Enter` 키 토글을 자동으로 넣어 줍니다.
- **이름을 반드시 붙입니다.** 컴포넌트에 라벨 기능이 없습니다.
    - 보이는 글자가 있으면 `<label htmlFor={id}>` + `Switch id={id}`로 연결합니다.
    - 보이는 글자가 없으면 `aria-label`로 무엇을 켜고 끄는지 적습니다. 예: `aria-label="알림 받기"`
- id는 `useId()`로 만듭니다.

```tsx
const alarmId = useId();

<div className="flex items-center gap-2">
  <Switch id={alarmId} checked={alarm} onCheckedChange={setAlarm} />
  <label htmlFor={alarmId}>알림 받기</label>
</div>
```

## 하면 안 되는 것

- 이름 없이 쓰기 (`aria-label`도 `<label>` 연결도 없음)
- 여러 항목 중 고르는 선택에 쓰기 → 하나 고르기는 `Radio`, 여러 개 고르기는 `Checkbox`
- 아이콘으로 켜고 끄는 원형 버튼이 필요하면 `IconToggle`을 씁니다.

## 알려진 제약

- 20px 높이라 누르는 영역이 작습니다. 옆 글자를 `<label htmlFor>`로 연결해 누르는 영역을 넓힙니다.
