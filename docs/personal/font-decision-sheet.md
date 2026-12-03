# 폰트 결정 시트 (Figma Design-test ↔ 우리 토큰)

> 개인 메모입니다. 답을 받은 뒤 `docs/design_token.md` 2장·`_font.css`·`/guide/font`·컴포넌트 md에 반영합니다.
> 답하는 법: `F1 a, F2 a, …` (전부 추천대로면 "전부 추천")
> 확인일: 2026-12-03 (Figma 로컬 텍스트 스타일 20개, Component 페이지 글자 299개 다시 읽음)
>
> **답 (2026-12-03): 전부 추천, Figma 기준. 우리에게 없던 값(자간 % 등)은 `임시`로 넣고 나중에 맞춤 → 반영 완료(미커밋).** 남은 일은 `docs/pending.md` P15(글꼴 파일)·P16(자간 확정)·P17(나머지 컴포넌트 굵기).

## 같은 것·확인만 한 것

- Figma 글꼴은 **NanumSquare Neo 하나**뿐(299개 전부). 우리는 Pretendard Variable 하나.
- Figma 스타일 20개: display 44·32·28 / heading 24·20·18·16·14 (ExtraBold) / body 20·16·14·13·12 (Regular, 각각 -bold = Bold) / body medium-compact·medium-bold-compact 14.
- 줄 높이: display·heading xlarge 140%, 나머지 150%, compact 130%.
- **이전 측정에 없던 것:** 자간 — body large 이하(16·14·13·12)는 **-2%**, 나머지 0.
- 우리는 글자 크기·굵기 토큰이 아직 없음(컴포넌트 CSS에 px 직접: 16·14·12, 굵기 400·500·600·700).

## 정할 것

| # | 정할 것 | Figma | 우리 | 추천 | 답 |
| --- | --- | --- | --- | --- | --- |
| F1 | 기본 글꼴 | NanumSquare Neo | Pretendard Variable | **a** NanumSquare Neo로 교체(Pretendard 파일·설정 제거) / b 유지 / c 둘 다 두고 기본만 Neo | |
| F2 | 글꼴 파일 출처 (임의 대체 금지) | — | `src/assets/fonts/PretendardVariable.woff2` | **a** 네이버 공식 배포본(OFL) 가변 woff2를 **사용자가 받아** `src/assets/fonts/`에 넣음 / b 디자이너에게 받음 / c CDN 링크 | |
| F3 | 텍스트 스타일을 토큰으로 | 스타일 20개 | 없음 | **a** 20개 전부 `@theme` 토큰(`--text-*`) / b 컴포넌트가 쓰는 것만 / c 만들지 않음 | |
| F4 | 토큰 이름 | `body/medium-bold` | — | **a** Figma 이름 그대로(`/`→`-`: `text-body-medium-bold`) / b 짧게 줄임(`text-b14b` 등) | |
| F5 | 굵기 단계 | Regular·Bold·ExtraBold | 400·500·600·700 | **a** 400·700·800 세 단계만 허용(500→400, 600→700) / b 제한 안 함 | |
| F6 | 줄 높이 단위 | 140%·150%·130% | Table만 16px 고정 | **a** 배수(1.4·1.5·1.3)로 토큰에 포함 / b px로 환산 | |
| F7 | 자간 -2% | body 16 이하 | 없음 | **a** `-0.02em` 토큰에 포함 / b 반영 안 함 | |
| F8 | 스타일 없는 글자 11·12px ExtraBold, 11px Regular (12개) | 스타일 미지정 | — | **a** 토큰 안 만들고 해당 화면 작업 때 확인 / b `caption` 토큰 추가 | |
| F9 | 컴포넌트 글자를 Figma에 맞춤 | Button CTA 18·16 ExtraBold, Action 16·13 Bold / Input 값 16 Bold·레이블 14 Regular / Table 14 Bold·Regular | Button 16/700·14 / Input 14/500 / Table 14/500, 줄높이 16px | **a** 이번에 같이 맞춤(Select·DatePicker는 Input과 같게) / b 토큰만 만들고 컴포넌트는 `pending.md`로 미룸 | |
| F10 | `/guide/font` 화면 | — | 크기 5×굵기 3 샘플 | **a** 텍스트 스타일 20개 목록(이름·값·샘플)으로 교체 / b 기존 샘플 유지 + 스타일 목록 추가 | |
