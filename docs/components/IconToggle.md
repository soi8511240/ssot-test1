# IconToggle

> 파일: `src/components/ui/IconToggle/IconToggle.tsx` (+ `IconToggle.module.css`) · 가이드: `/guide/icon-toggle` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `IconToggle`(node `2008:1700`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { IconToggle } from "@/components/ui";
```

원형 36px 아이콘 토글 버튼입니다(예: 음성 AI 켜기). `<button type="button" aria-pressed>`로 그려집니다.

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `checked` + `onCheckedChange` | `boolean` / `(checked: boolean) => void` | — | 제어형 (Figma `checked`) |
| `defaultChecked` | `boolean` | `false` | 처음 켜짐 상태 (비제어형) |
| `icon` | 아이콘 이름 (`Icon`의 `name`) | `speak-ai` | 가운데 20px 아이콘 |
| `aria-label` | `string` | **필수** | 무엇을 켜고 끄는지. 예: "음성 AI" |
| `disabled` | `boolean` | `false` | 사용할 수 없는 상태 (투명도 40%) |
| 그 외 | `onClick` 등 `<button>` 속성 | | 그대로 전달. `type` 기본값 `button` |

## 모양

| checked | 배경 | 테두리 | 그림자 | 아이콘 |
| --- | --- | --- | --- | --- |
| `true` | `--color-bg-canvas` | 1px `--gradient-brand` | `--shadow-composer` | 원본 색(브랜드 그라데이션) |
| `false` | `--color-bg-disabled` | 없음 | 없음 | 흰색(`--color-icon-inverse`) |

- 크기 36 × 36(`--size-control-md`), 안쪽 여백 8, 끝까지 둥긂(`--radius-full`), 아이콘 20.
- Figma에 없는 상태: hover는 꺼진 상태에서 10% 검정 레이어(`--color-bg-hover-overlay`), `disabled`는 투명도 40%.

## 접근성

- `aria-pressed`로 켜짐 상태가 전달됩니다. 아이콘은 `aria-hidden`입니다.
- `aria-label`은 타입에서 필수입니다. 상태("켜짐")가 아니라 기능 이름("음성 AI")을 적습니다.
- 키보드: Tab으로 이동, Enter·Space로 토글. 포커스 표시를 없애지 않습니다.

## 하면 안 되는 것

- `className`으로 크기·색·테두리 바꾸기
- 누르면 한 번 동작하고 끝나는 버튼에 쓰기 → `IconButton`
- 설정 목록의 켜기/끄기에 쓰기 → `Switch`
