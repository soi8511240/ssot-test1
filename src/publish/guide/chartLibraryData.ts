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