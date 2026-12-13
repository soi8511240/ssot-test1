# Composer

> 파일: `src/components/patterns/Composer/Composer.tsx` (+ `Composer.module.css`) · 가이드: `/guide/patterns/composer` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `Composer`(node `8:860`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { Composer } from "@/components/patterns";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `value` / `onValueChange` | `string` / `(value) => void` | — | 제어형 입력값. `value`가 없으면 내부 상태로 동작 |
| `defaultValue` | `string` | `""` | 비제어형 처음 값 |
| `onSubmit` | `(value: string) => void` | — | Enter 또는 전송 버튼. 앞뒤 공백을 뺀 값이 비어 있으면 호출되지 않음. 비제어형은 전송 후 입력을 비움 |
| `placeholder` | `string` | `어떤 도움을 드릴까요?` | 입력 안내 문구 (Figma `placeholder`) |
| `label` | `string` | `메시지 입력` | 입력칸 접근성 이름 (화면에 보이지 않음) |
| `onAttach` · `onVoice` | `() => void` | — | 첨부(+) · 음성 버튼 |
| `attachLabel` · `voiceLabel` · `submitLabel` | `string` | `파일 첨부` · `음성으로 입력` · `전송` | 아이콘 버튼 `aria-label` |
| `disabled` | `boolean` | `false` | 입력·버튼 전체 비활성 |
| 그 외 | `<form>` 속성 (`onSubmit` 제외) | | 그대로 전달 |

- Figma `state=active`(입력 중)는 Prop이 아닙니다. 값이 있으면 전송 버튼이 자동으로 켜집니다 (`docs/component_token.md` 7.1 `filled`).

## 구성

| 영역 | 사용 컴포넌트 |
| --- | --- |
| 첨부 | `Button` `iconOnly` ghost md round, `add` |
| 입력 | `<input type="text">` (body/lg-light, 안내 문구 text/placeholder) |
| 음성 | `Button` `iconOnly` ghost md round, `mic` |
| 전송 | `Button` `iconOnly` solid md round, `arrow-up`, `type="submit"`. 값이 비면 `disabled`(투명도 40%) |

- 상자: 높이 52, 여백 8, 간격 8, 모서리 24(`--radius-xl`), 테두리 border/default, 그림자 `--shadow-composer`.
- 폭: Figma 760 → `max-width: var(--size-content)`, 그 안에서는 부모 폭을 따릅니다.

## 접근성

- 바깥이 `<form>`이라 Enter로 전송됩니다. 한글 조합 중 Enter는 글자 확정으로만 쓰이고 전송되지 않습니다.
- 아이콘 버튼은 모두 `aria-label`이 있습니다. 문맥에 맞게 바꿀 때는 `attachLabel` 등으로 바꿉니다.
- 입력칸 키보드 포커스는 상자 전체 테두리(`--color-border-brand`)로 표시합니다. 없애지 않습니다.

## 하면 안 되는 것

- `className`으로 높이·모서리·그림자·색 바꾸기 (허용: 배치용 `mx-auto`, `mt-6` 등)
- `state="active"` 같은 Prop을 만들어 전송 버튼을 켜기 → 값으로 자동 결정
- 전송 버튼을 `Button` 대신 `<div onClick>`으로 만들기
