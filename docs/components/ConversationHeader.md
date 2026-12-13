# ConversationHeader

> 파일: `src/components/patterns/ConversationHeader/ConversationHeader.tsx` (+ `ConversationHeader.module.css`) · 가이드: `/guide/patterns/conversation-header` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `ConversationHeader`(node `82:1822`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { ConversationHeader } from "@/components/patterns";
import { HeaderSwitch } from "@/components/patterns/ConversationHeader/ConversationHeader";

<ConversationHeader
  title="타이틀 노출"
  badge="AI 비서"
  leading={<Button iconOnly icon="sidebar-left" variant="ghost" size="md" shape="round" aria-label="사이드바 열기" />}
  actions={
    <>
      <IconToggle aria-label="음성 AI" defaultChecked />
      <Button icon="refresh" variant="outline" size="md" shape="round">다시 브리핑</Button>
      <HeaderSwitch label="업무맥락" defaultChecked />
    </>
  }
/>
```

## Props

### ConversationHeader

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `title` | `string` | — (필수) | 대화 제목 (Figma `title`). `<h2>`로 그림, 넘치면 말줄임 |
| `badge` | `string` | — | 제목 옆 유형 배지 글자 (`Badge` tone=brand, shape=square) |
| `leading` | `ReactNode` | — | 제목 앞 요소. Figma 기본은 사이드바 아이콘 버튼(`Button` `iconOnly` ghost md round) |
| `actions` | `ReactNode` | — | 오른쪽 액션(간격 8). Figma 기본은 `IconToggle` + `Button`(outline md round) + `HeaderSwitch` |
| 그 외 | `<header>` 속성 | | 그대로 전달. `children`은 받지 않습니다 |

### HeaderSwitch

헤더 액션용 글자 + `Switch` 묶음. `CanvasHeader`에서도 씁니다.

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `label` | `string` | — (필수) | 스위치 앞 글자. `<label for>`로 스위치와 연결 |
| 그 외 | `Switch` Props (`checked`, `defaultChecked`, `onCheckedChange`, `id` 등) | | `Switch`에 전달. `className`은 바깥 묶음에 |

Export 타입: `ConversationHeaderProps`, `HeaderSwitchProps`

## 모양

- 높이 68(`--size-header`), 여백 16, 영역 간격 16. 제목 묶음 왼쪽 8 · 간격 8, 제목 `label/lg-strong` `--color-text-primary`.
- HeaderSwitch: 높이 36, 좌우 8, 간격 8, 글자 `label/md-strong` `--color-text-secondary`.
- Figma 폭 1440은 `width: 100%`로 바꿨습니다.
- Figma 배경은 흰색 이미지 + 흐림(backdrop-blur 2) 효과입니다. 코드에서는 `--color-bg-canvas` 단색으로 대신했습니다.

## 구성

- `Badge`, `Switch` (primitive, 컴포넌트 안)
- `Button`, `IconToggle` (primitive, `leading`·`actions` 슬롯에 넣어 사용)

## 접근성

- 제목은 `<h2>`입니다. 페이지 제목(h1)이 따로 있다고 가정했습니다.
- 아이콘만 있는 `leading`·`actions` 요소(`Button` `iconOnly`·IconToggle)는 `aria-label`이 필수입니다.
- HeaderSwitch 글자를 눌러도 스위치가 켜지고 꺼집니다.

## 하면 안 되는 것

- `className`으로 높이·배경·글자 크기 바꾸기
- `actions`에 primitive가 아닌 임의 버튼(`<button className="…">`) 넣기
- `badge`에 Badge 요소를 직접 넣기 → 글자만 넘깁니다
