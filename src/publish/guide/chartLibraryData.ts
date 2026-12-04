/**
 * 가이드 "Chart/N. 라이브러리" 샘플 페이지 공용 데이터
 * - 라이브러리 정보: 2026-12-03 GitHub API(star)·npm API(최근 7일 다운로드) 조회 값
 * - 순위: 조사한 차트 라이브러리 20개 안에서의 순위
 * - 목업 데이터: 1. Recharts(기존 Chart 페이지)와 같은 데이터 (모든 차트 샘플이 같은 데이터를 씁니다)
 */

export type ChartLibraryId =
  | "recharts"
  | "chartjs"
  | "echarts"
  | "nivo"
  | "visx"
  | "d3"
  | "victory"
  | "lightweightCharts"
  | "apexcharts"
  | "highcharts";

export type ChartLibraryInfo = {
  id: ChartLibraryId;
  order: number;
  name: string;
  /** 추천 이유 (한두 문장) */
  reason: string;
  /** 이 프로젝트에서 쓸 때 주의할 점 */
  caution?: string;
  /** 커스텀 자유도 순위 (10개 라이브러리 중 3위까지만 표시) */
  customizeRank?: { rank: number; reason: string };
  stars: string;
  starRank: number;
  weeklyDownloads: string;
  downloadRank: number;
  /** 다운로드 수 기준 패키지 */
  downloadPackage: string;
  license: string;
  isPaid: boolean;
  /** 유료 조건 */
  paidNote?: string;
  /** 설치한 패키지 */
  packages: string[];
  githubUrl: string;
  docsUrl: string;
};

export const CHART_LIBRARY_INFO: Record<ChartLibraryId, ChartLibraryInfo> = {
  recharts: {
    id: "recharts",
    order: 1,
    name: "Recharts",
    reason:
      "프로젝트에 처음부터 설치되어 있던 라이브러리로, 기존 Chart 컴포넌트가 이것으로 만들어져 있음. React 컴포넌트를 조립하는 방식이라 배우기 쉽고, 사용량이 가장 많음.",
    caution: "해당 화면에서는 Recharts를 직접 쓰지 않고 기존 Chart 컴포넌트로 씀. (docs/components/Chart.md)",
    stars: "27,869",
    starRank: 4,
    weeklyDownloads: "6,464만",
    downloadRank: 1,
    downloadPackage: "recharts",
    license: "MIT",
    isPaid: false,
    packages: ["recharts"],
    githubUrl: "https://github.com/recharts/recharts",
    docsUrl: "https://recharts.org",
  },
  chartjs: {
    id: "chartjs",
    order: 3,
    name: "Chart.js",
    reason:
      "가볍고 설정이 단순함. canvas로 그려서 데이터가 많아도 모바일에서 빠르고, react-chartjs-2로 React 컴포넌트처럼 씀.",
    caution: "canvas라 CSS 변수(토큰)를 직접 쓸 수 없어 색을 값으로 넣어야 함.",
    stars: "67,855",
    starRank: 3,
    weeklyDownloads: "1,711만",
    downloadRank: 3,
    downloadPackage: "chart.js",
    license: "MIT",
    isPaid: false,
    packages: ["chart.js", "react-chartjs-2"],
    githubUrl: "https://github.com/chartjs/Chart.js",
    docsUrl: "https://www.chartjs.org",
  },
  echarts: {
    id: "echarts",
    order: 5,
    name: "ECharts",
    reason:
      "차트 종류가 가장 많고, 모바일 터치 확대·이동과 큰 데이터 처리가 기본으로 들어 있음. Apache 재단 프로젝트라 오래 유지될 가능성이 높음.",
    caution: "전체를 불러오면 번들이 큼. 실제 화면에서는 필요한 차트만 불러와야 함.",
    customizeRank: {
      rank: 3,
      reason: "설정 객체(option) 방식이지만 옵션이 가장 많고, custom 시리즈(renderItem)로 원하는 모양을 직접 그릴 수 있음.",
    },
    stars: "67,861",
    starRank: 2,
    weeklyDownloads: "1,063만",
    downloadRank: 5,
    downloadPackage: "echarts",
    license: "Apache-2.0",
    isPaid: false,
    packages: ["echarts", "echarts-for-react"],
    githubUrl: "https://github.com/apache/echarts",
    docsUrl: "https://echarts.apache.org",
  },
  nivo: {
    id: "nivo",
    order: 8,
    name: "Nivo",
    reason:
      "React 전용이라 디자인이 깔끔하고, theme 객체로 글자·선 색을 한 번에 바꿀 수 있어 다크모드에 맞추기 쉬움.",
    caution: "차트 종류마다 패키지를 따로 설치함. (@nivo/line, @nivo/bar, @nivo/pie)",
    stars: "14,145",
    starRank: 10,
    weeklyDownloads: "191만",
    downloadRank: 9,
    downloadPackage: "@nivo/core",
    license: "MIT",
    isPaid: false,
    packages: ["@nivo/core", "@nivo/line", "@nivo/bar", "@nivo/pie"],
    githubUrl: "https://github.com/plouc/nivo",
    docsUrl: "https://nivo.rocks",
  },
  visx: {
    id: "visx",
    order: 4,
    name: "visx",
    reason:
      "Airbnb가 만든 React + D3 조합. 완성된 차트가 아니라 부품을 조립하는 방식이라, 디자인 시안의 모양을 그대로 구현하기 좋음.",
    caution: "범례·툴팁을 직접 만들어야 해서 코드가 길어짐.",
    customizeRank: {
      rank: 2,
      reason: "D3만큼 자유롭지만 축·격자 같은 부품을 React 컴포넌트로 줘서 조립하기가 덜 번거로움.",
    },
    stars: "21,130",
    starRank: 5,
    weeklyDownloads: "1,072만",
    downloadRank: 4,
    downloadPackage: "@visx/shape",
    license: "MIT",
    isPaid: false,
    packages: ["@visx/shape", "@visx/scale", "@visx/group", "@visx/axis", "@visx/grid"],
    githubUrl: "https://github.com/airbnb/visx",
    docsUrl: "https://airbnb.io/visx",
  },
  d3: {
    id: "d3",
    order: 2,
    name: "D3",
    reason:
      "대부분의 차트 라이브러리가 바탕으로 쓰는 도구. 차트를 직접 그려야 해서 손이 많이 가지만, 표현하지 못하는 모양이 없음.",
    caution:
      "다운로드 수에는 다른 라이브러리가 내부에서 같이 설치한 수가 포함되어 있음. 이 샘플은 D3로 계산만 하고 그리기는 React(SVG)로 함.",
    customizeRank: {
      rank: 1,
      reason: "완성된 차트 없이 좌표만 계산하고 SVG를 직접 그려서, 표현하지 못하는 모양이 없음.",
    },
    stars: "114,072",
    starRank: 1,
    weeklyDownloads: "3,376만",
    downloadRank: 2,
    downloadPackage: "d3",
    license: "ISC",
    isPaid: false,
    packages: ["d3", "@types/d3"],
    githubUrl: "https://github.com/d3/d3",
    docsUrl: "https://d3js.org",
  },
  victory: {
    id: "victory",
    order: 10,
    name: "Victory",
    reason:
      "React 컴포넌트 방식이고, 같은 코드를 React Native 앱(victory-native)에서도 쓸 수 있어 모바일 앱으로 넓힐 때 유리함.",
    stars: "11,277",
    starRank: 15,
    weeklyDownloads: "75만",
    downloadRank: 14,
    downloadPackage: "victory",
    license: "MIT",
    isPaid: false,
    packages: ["victory"],
    githubUrl: "https://github.com/FormidableLabs/victory",
    docsUrl: "https://commerce.nearform.com/open-source/victory",
  },
  lightweightCharts: {
    id: "lightweightCharts",
    order: 9,
    name: "Lightweight Charts",
    reason:
      "약 45KB로 아주 가벼운 시계열 전용 차트. 적립금·수익률 추이처럼 날짜에 따라 변하는 값을 모바일에서 터치로 확대·이동하며 볼 때 좋음.",
    caution: "시간 축 차트(선·면적·캔들·막대)만 있고, 원형 차트는 없음.",
    stars: "18,073",
    starRank: 7,
    weeklyDownloads: "166만",
    downloadRank: 11,
    downloadPackage: "lightweight-charts",
    license: "Apache-2.0",
    isPaid: false,
    packages: ["lightweight-charts"],
    githubUrl: "https://github.com/tradingview/lightweight-charts",
    docsUrl: "https://tradingview.github.io/lightweight-charts",
  },
  apexcharts: {
    id: "apexcharts",
    order: 7,
    name: "ApexCharts",
    reason:
      "애니메이션과 기본 디자인이 예뻐서 설정을 적게 해도 보기 좋음. 툴바(확대·내려받기)도 기본으로 들어 있음.",
    stars: "15,189",
    starRank: 8,
    weeklyDownloads: "277만",
    downloadRank: 7,
    downloadPackage: "apexcharts",
    license: "Community(무료 조건부) / Commercial",
    isPaid: true,
    paidNote:
      "연 매출·예산이 200만 달러 이상인 회사는 상업 라이선스를 사야 함. 보험사 서비스는 해당됨.",
    packages: ["apexcharts", "react-apexcharts"],
    githubUrl: "https://github.com/apexcharts/apexcharts.js",
    docsUrl: "https://apexcharts.com",
  },
  highcharts: {
    id: "highcharts",
    order: 6,
    name: "Highcharts",
    reason:
      "금융·보험권에서 오래 써 온 라이브러리라 접근성(스크린리더 설명, 키보드 이동)이 가장 잘 되어 있음.",
    stars: "12,508",
    starRank: 13,
    weeklyDownloads: "326만",
    downloadRank: 6,
    downloadPackage: "highcharts",
    license: "Highcharts License (상업용 유료)",
    isPaid: true,
    paidNote: "개인·비영리 용도만 무료이고, 회사 서비스에 쓰려면 라이선스를 사야 함.",
    packages: ["highcharts", "highcharts-react-official"],
    githubUrl: "https://github.com/highcharts/highcharts",
    docsUrl: "https://www.highcharts.com",
  },
};

/** 차트 색 (가이드 Chart 샘플과 같은 색, 라이트모드 토큰 값) */
export const CHART_COLORS = ["#00997a", "#2b7bd6", "#a63ac0", "#e73434", "#ad7f23"];

/** canvas 차트용 축 글자·격자 색 (라이트·다크 모두에서 읽히는 회색) */
export const CHART_AXIS_COLOR = "#7a8599";
export const CHART_GRID_COLOR = "rgba(122, 133, 153, 0.25)";

/** 차트 높이 (1. Recharts 기존 Chart 컴포넌트 기본값과 같게) */
export const CHART_HEIGHT = 280;
export const CHART_RADAR_HEIGHT = 320;

/*
 * 목업 데이터: 1. Recharts(기존 Chart 페이지)와 같은 데이터를 써서 라이브러리끼리 비교하기 쉽게 합니다.
 */

/** Line·Area·Bar: 월별 Sales·Revenue */
export const MONTHLY_DATA = [
  { month: "Jan", sales: 120, revenue: 180 },
  { month: "Feb", sales: 98, revenue: 150 },
  { month: "Mar", sales: 140, revenue: 210 },
  { month: "Apr", sales: 110, revenue: 170 },
  { month: "May", sales: 170, revenue: 260 },
  { month: "Jun", sales: 155, revenue: 230 },
];

/** 시간 축 차트(Lightweight Charts)용: MONTHLY_DATA의 월을 날짜로 바꾼 값 */
export const MONTHLY_TIME_DATA = MONTHLY_DATA.map((item, index) => ({
  time: `2026-0${index + 1}-01`,
  sales: item.sales,
  revenue: item.revenue,
}));

/** Line Chart series (Sales·Revenue) */
export const LINE_SERIES = [
  { key: "sales", name: "Sales", color: "#00997a" },
  { key: "revenue", name: "Revenue", color: "#2b7bd6" },
] as const;

/** Area Chart series (Revenue) */
export const AREA_SERIES = { key: "revenue", name: "Revenue", color: "#a63ac0" } as const;

/** Bar Chart series (Sales) */
export const BAR_SERIES = { key: "sales", name: "Sales", color: "#00997a" } as const;

/** Pie: 유입 경로 비율 */
export const PIE_DATA = [
  { name: "검색", value: 36 },
  { name: "광고", value: 24 },
  { name: "직접유입", value: 20 },
  { name: "소셜", value: 20 },
];

/** Radar: 품질 지표 */
export const RADAR_DATA = [
  { subject: "성능", current: 84, target: 90 },
  { subject: "접근성", current: 72, target: 88 },
  { subject: "SEO", current: 80, target: 85 },
  { subject: "유지보수", current: 78, target: 87 },
  { subject: "테스트", current: 69, target: 82 },
];

export const RADAR_SERIES = [
  { key: "current", name: "현재", color: "#00997a" },
  { key: "target", name: "목표", color: "#2b7bd6" },
] as const;

/** 샘플 설명 문구 (1. Recharts 페이지와 같게) */
export const CHART_DESCRIPTIONS = {
  line: "시계열 추세를 선형으로 표시합니다.",
  area: "누적 느낌의 변화량을 면적으로 보여줍니다.",
  bar: "항목별 값을 막대로 비교할 때 사용합니다.",
  pie: "구성 비율을 한눈에 보여줍니다.",
  radar: "다중 지표를 방사형으로 비교할 때 사용합니다.",
} as const;
/*
 * 라이브러리별 특화 차트용 목업 데이터
 * - 페이지마다 그 라이브러리에만 있거나 특히 잘하는 차트를 2개씩 보여 줍니다.
 * - 무작위처럼 보이는 값도 새로고침마다 바뀌지 않도록 고정된 값(seed)으로 만듭니다.
 */

/** 고정 seed 난수 (mulberry32): 같은 seed면 항상 같은 순서의 값을 돌려줍니다. */
function createSeededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 날짜를 YYYY-MM-DD 문자열로 바꿉니다. (UTC 기준이라 시간대에 따라 날짜가 바뀌지 않음) */
function toDateString(date: Date) {
  return date.toISOString().slice(0, 10);
}

/** 특화 차트 설명 문구 */
export const SPECIAL_CHART_DESCRIPTIONS = {
  treemap: "계층 구조의 비율을 사각형 면적으로 보여줍니다.",
  network: "항목 사이의 연결 관계를 점과 선으로 보여줍니다.",
  polarArea: "각도는 같게 두고 반지름 길이로 값을 비교합니다.",
  bubble: "x·y 위치와 원 크기로 세 가지 값을 함께 보여줍니다.",
  streamgraph: "가운데 축을 기준으로 여러 항목의 흐름을 쌓아 보여줍니다.",
  progressRing: "목표 대비 달성률을 고리 모양으로 보여줍니다.",
  gauge: "현재 값이 범위 안에서 어디쯤인지 계기판처럼 보여줍니다.",
  calendarHeatmap: "날짜별 값을 달력 칸의 색 농도로 보여줍니다.",
  stock: "아래 미니 차트(네비게이터)에서 기간을 골라 확대해 봅니다.",
  gantt: "작업별 시작일·종료일을 일정 막대로 보여줍니다.",
  radialBar: "여러 지표의 달성률을 겹친 고리로 보여줍니다.",
  heatmap: "두 기준(요일·시간)이 만나는 칸의 값을 색으로 보여줍니다.",
  patternBar: "색 대신 무늬(빗금·점)로도 항목을 구분합니다.",
  divergingBar: "0을 기준으로 늘어난 값과 줄어든 값을 양쪽으로 보여줍니다.",
  candlestick: "기간별 시가·고가·저가·종가를 봉 모양으로 보여줍니다.",
  baseline: "기준값보다 높으면 초록, 낮으면 빨강으로 나눠 보여줍니다.",
  boxPlot: "값의 분포(최솟값·사분위·중앙값·최댓값)를 상자로 보여줍니다.",
  errorBar: "값과 함께 오차 범위를 막대 위 선으로 보여줍니다.",
  longLabel: "좁은 칸에 긴 x축 라벨이 들어갈 때 폭을 재서 여러 줄로 나눕니다.",
  richTooltip: "정보가 많은 툴팁의 크기를 내용에 맞추고, 화면 끝에 닿으면 반대쪽으로 뒤집습니다.",
  designCustom: "디자인 시안처럼 그라데이션·둥근 막대 끝·목표선·강조 배지를 직접 그립니다.",
} as const;

/** Treemap: 상품군별 매출 (계층 2단계) */
export const TREEMAP_DATA = {
  name: "전체",
  children: [
    {
      name: "보장성",
      children: [
        { name: "종신", value: 42 },
        { name: "건강", value: 35 },
        { name: "암", value: 28 },
      ],
    },
    {
      name: "저축성",
      children: [
        { name: "연금", value: 30 },
        { name: "저축", value: 18 },
      ],
    },
    {
      name: "기타",
      children: [
        { name: "자동차", value: 22 },
        { name: "여행자", value: 9 },
      ],
    },
  ],
};

/** Network: 화면 사이 이동 관계 */
export const NETWORK_DATA = {
  nodes: [
    { id: "메인", group: 0 },
    { id: "상품", group: 1 },
    { id: "상품상세", group: 1 },
    { id: "가입", group: 2 },
    { id: "결제", group: 2 },
    { id: "마이", group: 3 },
    { id: "계약조회", group: 3 },
    { id: "고객센터", group: 4 },
  ],
  links: [
    { source: "메인", target: "상품" },
    { source: "상품", target: "상품상세" },
    { source: "상품상세", target: "가입" },
    { source: "가입", target: "결제" },
    { source: "메인", target: "마이" },
    { source: "마이", target: "계약조회" },
    { source: "메인", target: "고객센터" },
    { source: "계약조회", target: "고객센터" },
    { source: "상품상세", target: "고객센터" },
  ],
};

/** Bubble: 상품별 가입자 수(x)·만족도(y)·매출(r) */
export const BUBBLE_DATA = [
  { name: "종신", x: 120, y: 78, r: 42 },
  { name: "건강", x: 160, y: 84, r: 35 },
  { name: "암", x: 90, y: 72, r: 28 },
  { name: "연금", x: 70, y: 88, r: 30 },
  { name: "자동차", x: 200, y: 66, r: 22 },
];

/** Streamgraph: 월별 유입 경로별 방문 수 */
export const STREAM_KEYS = ["search", "ad", "direct", "social"] as const;
export const STREAM_LABELS: Record<(typeof STREAM_KEYS)[number], string> = {
  search: "검색",
  ad: "광고",
  direct: "직접유입",
  social: "소셜",
};
export const STREAM_DATA = [
  { month: "Jan", search: 36, ad: 24, direct: 20, social: 12 },
  { month: "Feb", search: 30, ad: 28, direct: 18, social: 16 },
  { month: "Mar", search: 42, ad: 22, direct: 24, social: 20 },
  { month: "Apr", search: 38, ad: 30, direct: 22, social: 26 },
  { month: "May", search: 50, ad: 26, direct: 28, social: 22 },
  { month: "Jun", search: 46, ad: 34, direct: 26, social: 30 },
];

/** 진행률·게이지: 이번 달 목표 달성률(%) */
export const GOAL_PROGRESS = { name: "목표 달성률", value: 72 };

/** 달력 히트맵: 2026-01-01 ~ 2026-06-30 일별 방문 수 */
export const DAILY_VISIT_DATA = (() => {
  const random = createSeededRandom(7);
  const start = Date.UTC(2026, 0, 1);
  const end = Date.UTC(2026, 5, 30);
  const result: { date: string; value: number }[] = [];
  for (let time = start; time <= end; time += 86400000) {
    const date = new Date(time);
    const weekend = date.getUTCDay() === 0 || date.getUTCDay() === 6;
    result.push({ date: toDateString(date), value: Math.round((weekend ? 20 : 60) + random() * 60) });
  }
  return result;
})();

/** Stock·Baseline: 2026-01-01부터 180일 일별 수익률 지수 (시작 100) */
export const DAILY_INDEX_DATA = (() => {
  const random = createSeededRandom(21);
  const start = Date.UTC(2026, 0, 1);
  let value = 100;
  return Array.from({ length: 180 }, (_, index) => {
    value = Math.max(80, value + (random() - 0.48) * 3);
    return { time: start + index * 86400000, date: toDateString(new Date(start + index * 86400000)), value: Number(value.toFixed(2)) };
  });
})();

/** Gantt: 프로젝트 일정 (UTC 기준 날짜) */
export const GANTT_TASKS = [
  { name: "기획", start: "2026-01-05", end: "2026-01-23" },
  { name: "디자인", start: "2026-01-19", end: "2026-02-13" },
  { name: "퍼블리싱", start: "2026-02-09", end: "2026-03-13" },
  { name: "개발", start: "2026-02-23", end: "2026-04-10" },
  { name: "테스트", start: "2026-04-06", end: "2026-04-24" },
  { name: "오픈", start: "2026-04-27", end: "2026-04-30" },
];

/** 히트맵: 요일 × 시간대별 상담 건수 */
export const HEATMAP_DAYS = ["월", "화", "수", "목", "금", "토", "일"];
export const HEATMAP_HOURS = ["09시", "11시", "13시", "15시", "17시", "19시"];
export const HEATMAP_DATA = (() => {
  const random = createSeededRandom(3);
  return HEATMAP_DAYS.map((day, dayIndex) => ({
    day,
    values: HEATMAP_HOURS.map((hour) => ({
      hour,
      value: Math.round((dayIndex >= 5 ? 5 : 20) + random() * 40),
    })),
  }));
})();

/** 좌우 비교 막대: 월별 신규 가입(+)·해지(-) 건수 */
export const DIVERGING_DATA = [
  { month: "Jan", join: 42, leave: -18 },
  { month: "Feb", join: 35, leave: -22 },
  { month: "Mar", join: 50, leave: -15 },
  { month: "Apr", join: 38, leave: -26 },
  { month: "May", join: 56, leave: -20 },
  { month: "Jun", join: 48, leave: -24 },
];

/** 캔들스틱: 2026-01-01부터 40일 일별 시가·고가·저가·종가 */
export const CANDLE_DATA = (() => {
  const random = createSeededRandom(11);
  const start = Date.UTC(2026, 0, 1);
  let close = 100;
  return Array.from({ length: 40 }, (_, index) => {
    const open = close;
    close = Number((open + (random() - 0.48) * 6).toFixed(2));
    const high = Number((Math.max(open, close) + random() * 3).toFixed(2));
    const low = Number((Math.min(open, close) - random() * 3).toFixed(2));
    return { time: toDateString(new Date(start + index * 86400000)), open, high, low, close };
  });
})();

/** 박스플롯: 채널별 상담 처리 시간(분) 원본 값 */
export const BOX_DATA = [
  { channel: "전화", values: [4, 6, 7, 8, 9, 10, 12, 13, 15, 22] },
  { channel: "채팅", values: [2, 3, 3, 4, 5, 6, 7, 8, 9, 14] },
  { channel: "이메일", values: [8, 10, 12, 15, 18, 20, 22, 26, 30, 38] },
  { channel: "방문", values: [10, 12, 13, 15, 16, 18, 19, 21, 24, 28] },
];

/** 오차 막대: 월별 Sales와 오차 범위(±) */
export const ERROR_DATA = MONTHLY_DATA.map((item, index) => ({
  month: item.month,
  sales: item.sales,
  error: [12, 8, 15, 10, 18, 14][index],
}));

/** 긴 라벨 줄바꿈: 띄어쓰기가 거의 없는 긴 기간 이름별 가입 건수 */
export const LONG_LABEL_DATA = [
  { label: "봄부터여름까지", value: 120 },
  { label: "여름부터가을까지", value: 98 },
  { label: "여름부터가을초입을지나 초겨울까지", value: 140 },
  { label: "초겨울부터한겨울까지", value: 110 },
  { label: "늦가을 단풍이 지고 첫눈이 내리기 전까지의 기간", value: 170 },
  { label: "겨울", value: 155 },
];

/** 정보가 많은 툴팁: 월별 메모 (길이를 다르게 해서 툴팁 크기가 바뀌는 것을 보여 줍니다) */
export const TOOLTIP_MEMOS: Record<string, string> = {
  Jan: "신년 프로모션 시작",
  Feb: "설 연휴로 영업일이 줄어 판매가 감소함",
  Mar: "신상품 출시. 온라인 광고 집행을 늘림",
  Apr: "광고 종료 후 정상 수준으로 돌아옴",
  May: "가정의 달 이벤트와 제휴 채널 추가로 상반기 최고 실적. 다음 분기 목표 상향 검토 필요",
  Jun: "반기 마감",
};

/** Revenue 목표값 (툴팁 달성률 계산용) */
export const REVENUE_TARGET = 200;

/** 시안형 스타일: Sales 목표선 */
export const SALES_TARGET = 150;
