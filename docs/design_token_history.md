# docs/design_token.md 변경 기록 (`docs/design_token_history.md`)

> `docs/design_token.md`의 결정·변경 기록입니다. 새 기록은 아래 표에 한 줄씩 추가합니다. 관련 커밋·작성자 기재 규칙은 `AGENTS.md` 5장을 따릅니다.

| 날짜 | 결정 | 이유 | 관련 커밋 | 작성자 |
|---|---|---|---|---|
| 2026-12-02 | 6장 결정 기록 위치를 `docs/design_history.md`에서 `AGENTS.md` 5장 참조로 변경 | 결정 기록을 한 파일(`design_history.md`)에 모으지 않고 문서 이름을 따라 관리하기 위해(사용자 결정) | 342dc75 | soi8511240 |
| 2026-12-03 | 2장 폰트: 글꼴 NanumSquare Neo(파일 들어오기 전 Pretendard 임시 대체), 굵기 400·700·800 세 단계, Figma 텍스트 스타일 20개를 `--text-*` 토큰(Figma 이름 `/`→`-`, 줄 높이 배수, 자간 -0.02em `임시`)으로 추가. 스타일 없는 11·12px 글자는 토큰 안 만듦 | Figma(Design-test) 폰트 대조 결정 시트 F1~F10 전부 추천안(사용자 결정) | 46adaa5 | soi8511240 |
| 2026-12-03 | 2장 글꼴 파일: NanumSquare Neo 굵기별 TTF 3개(bRg 400·cBd 700·dEb 800)로 연결, 임시 대체 글꼴 Pretendard(파일·@font-face) 제거. 가변 TTF·OTF·Light·Heavy는 쓰지 않음 | 사용자가 네이버 배포본을 넣음. 굵기 3단계와 일치하고 가변 TTF(8.3MB)보다 작음(6.5MB) | 46adaa5 | soi8511240 |
| 2026-12-03 | 2장 자간 -0.02em(Figma -2%)의 `임시` 표시를 지우고 확정, pending P16 해결 | Figma 글자 노드 57개와 브라우저 폭 비교: 글자 사이 간격 일치, CSS 끝 글자 뒤 자간만 차이(0.3px 안팎)(사용자 결정) | 46adaa5 | soi8511240 |
