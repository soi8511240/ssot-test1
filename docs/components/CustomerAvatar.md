# CustomerAvatar

> 파일: `src/components/ui/CustomerAvatar/CustomerAvatar.tsx` (+ `CustomerAvatar.module.css`) · 가이드: `/guide/customer-avatar` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Primitives `CustomerAvatar`(node `88:4469`), 2026-12-07. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { CustomerAvatar } from "@/components/ui";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `gender` | `woman` · `man` | `woman` | 성별 (Figma `gender`) |
| `outfit` | `suit` · `casual` | `suit` | 옷차림 (Figma `outfit`). **`man`은 `suit`만 있음** |
| `alt` | `string` | `""` (장식) | 대체 텍스트 |
| 그 외 | `id` 등 `<span>` 속성 | | 그대로 전달 (`children`은 받지 않음) |

## Figma → 코드 이름

| Figma | 코드 | 일러스트 파일 |
| --- | --- | --- |
| `gender=woman, outfit=suit` | `gender="woman" outfit="suit"` | `src/assets/images/customer-woman-suit.png` |
| `gender=woman, outfit=casual` | `gender="woman" outfit="casual"` | `src/assets/images/customer-woman-casual.png` |
| `gender=man, outfit=suit` | `gender="man" outfit="suit"` | `src/assets/images/customer-man-suit.png` |
| (없음) `gender=man, outfit=casual` | `gender="man" outfit="casual"` | **man + suit로 대신 그림** (`data-outfit="suit"`) |

## 모양

- 44×44 원(`--size-control-lg`, `--radius-full`), 배경 `--color-bg-subtle`, 넘치는 부분은 잘림.
- 일러스트는 원과 같은 44×44로, 위에서 3px 내려 놓습니다(Figma 배치. 3px은 간격 토큰에 없어 값 그대로). `woman + casual`은 Figma대로 102.27% 크기입니다.
- 일러스트는 Figma 원본 이미지(314×314 PNG)를 그대로 씁니다.

## 접근성

- 기본 `alt=""`(장식)입니다. 고객 목록·카드처럼 옆에 고객 이름이 보이는 경우가 대부분이라서입니다.
- 아바타만 단독으로 고객을 나타내면 `alt`에 고객 이름을 줍니다(예: `alt="김민지 고객"`). 성별·옷차림은 대체 텍스트에 넣지 않습니다.

## 하면 안 되는 것

- 실제 고객 사진에 쓰기 → 사진은 `Avatar`(`src`)를 씁니다.
- `className`으로 크기 바꾸기

## Figma와 다른 점

- Figma에 `man + casual` 조합이 없습니다. 코드는 오류 없이 `man + suit`로 그립니다(사용자 결정). Figma에 추가되면 일러스트를 받아 연결합니다.
