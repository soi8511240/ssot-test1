# ChatMessage

> 파일: `src/components/patterns/ChatMessage/ChatMessage.tsx` (+ `ChatMessage.module.css`) · 가이드: `/guide/patterns/chat-message` (Samples · Playground 탭)
> 기준: Figma `Test-AI-Native-Sales` Patterns `ChatMessage`(node `8:892`), 2026-12-07. 토큰 이름: `docs/component_token.md`. 규칙: `docs/stack.md` 4장 className 사용 범위

```tsx
import { ChatMessage } from "@/components/patterns";
```

## Props

| Props | 값 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `text` | `ReactNode` | (필수) | 말풍선 글자 (Figma `text`) |
| 그 외 | `<div>` 속성 | | 그대로 전달 |

- Figma `role`은 `user` 하나뿐이라 Prop을 만들지 않았습니다 (`docs/component_token.md` 7.1 "값이 하나뿐인 속성"). **AI 응답은 `AiMessage`**를 씁니다.

## 구성

- 프리미티브 없음. 줄(`<div>`, 오른쪽 정렬, 최대 폭 `--size-content`) + 말풍선(`<p>`).
- 말풍선: bg/brand-subtle, 여백 12·16, 모서리 24(`--radius-xl`), 글자 body/lg-light text/on-brand-subtle. 길면 줄바꿈하고 줄바꿈 문자를 유지합니다.

## 접근성

- 말풍선은 `<p>`입니다. 대화 목록은 페이지에서 `<ol>`/`<li>` 또는 `role="log"` 영역으로 감쌉니다.
- 누가 말했는지 색·위치로만 구분되므로, 필요하면 화면낭독기용 숨김 글자("내 메시지")를 `text` 안에 넣습니다.

## 하면 안 되는 것

- `className`으로 말풍선 색·모서리·글자 크기 바꾸기
- AI 응답을 ChatMessage 말풍선으로 그리기 → `AiMessage`
