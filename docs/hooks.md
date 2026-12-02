---
status: 확정 # 임시 | 초안 | 확정 | 동결
---

# 공통 훅 (Hooks)

> 이 문서는 프로젝트의 **공통 훅 전체 목록**을 관리합니다.
> 옵션·반환값 등 자세한 사용법은 각 훅 파일의 주석과 `/guide/hooks/{경로}` 샘플 페이지가 기준입니다. 공통 컴포넌트 목록은 `docs/components.md`를 따릅니다.
> 마지막 수정: 2026-12-02

---

## 1. 관리 규칙

- 공통 훅은 `src/hooks/`에 둡니다. 2곳 이상에서 쓰일 때만 공통 훅으로 만들고, 1곳에서만 쓰는 로직은 해당 페이지·컴포넌트 파일 안에 작성합니다.
- 공통 훅을 추가·삭제하면 같은 작업에서 2장 표와 가이드(`hooks` 섹션)를 갱신합니다.
- `가이드` 열은 찾아가기용 참조입니다. 가이드 메뉴의 공식 원본은 `src/publish/guide/sampleMeta.ts`이며, 둘이 다르면 `sampleMeta.ts`를 기준으로 이 표를 고칩니다.

## 2. 훅 목록

| 훅 | 파일 (`src/hooks/`) | 역할 | 가이드 |
| --- | --- | --- | --- |
| useHtmlRootClass | `useHtmlRootClass.ts` | `<html>`에 클래스를 붙였다가 언마운트되거나 `enabled`가 false가 되면 제거 | `/guide/hooks/use-html-root-class` |
| useHtmlTag | `useHtmlTag.ts` | `<head>` 또는 `<body>`에 meta·link·style 등 DOM 노드를 붙였다가 언마운트 시 제거 | `/guide/hooks/use-html-tag` |
| useLayoutClass | `useLayoutClass.ts` | `PageLayoutBasic` 하위 페이지에서 레이아웃 루트에 클래스(예: `type2`)를 붙이고, 라우트를 벗어나면 제거 | `/guide/hooks/use-layout-class` |
| useMediaDevice | `useMediaDevice.ts` | 뷰포트 너비로 `mobile`/`tablet`/`desktop` 구간을 판별. 구간 값은 `docs/stack.md` 13장 반응형 기준과 맞춤 | `/guide/hooks/use-media-device` |
| useNearestScrollableMetrics | `useNearestScrollableMetrics.ts` | 지정한 요소에서 가장 가까운 스크롤 조상을 찾아 `scrollTop`·`scrollHeight`·`clientHeight` 등을 구독 | `/guide/hooks/use-nearest-scrollable-metrics` |
| useRemainingHeight | `useRemainingHeight.ts` | 기준 높이(컨테이너 또는 100vh)에서 상단 영역과 간격을 뺀 나머지 높이를 계산 | `/guide/hooks/use-remaining-height` |
| useScrollSpy | `useScrollSpy.ts` | 스크롤 컨테이너 안에서 기준선을 지난 마지막 섹션 `id`를 반환(문서형 ScrollSpy) | `/guide/hooks/use-scroll-spy` |
