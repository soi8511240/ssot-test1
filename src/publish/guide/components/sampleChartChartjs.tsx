import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  RadialLinearScale,
  Tooltip,
  type ChartOptions,
} from "chart.js";
import { Bar, Line, Pie, Radar } from "react-chartjs-2";

import { GuideBox } from "@/publish/guide/GuideBox";
import { GuideChartLibraryPage } from "@/publish/guide/GuideChartLibraryPage";
import {
  AREA_SERIES,
  BAR_SERIES,
  CHART_AXIS_COLOR,
  CHART_COLORS,
  CHART_DESCRIPTIONS,
  CHART_GRID_COLOR,
  LINE_SERIES,
  MONTHLY_DATA,
  PIE_DATA,
  RADAR_DATA,
  RADAR_SERIES,
} from "@/publish/guide/chartLibraryData";

// 쓰는 부품만 등록합니다 (트리 셰이킹).
ChartJS.register(
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Filler,
  Tooltip,
  Legend,
);

const AXIS_OPTIONS = {
  ticks: { color: CHART_AXIS_COLOR },
  grid: { color: CHART_GRID_COLOR },
};

const LEGEND_OPTIONS = { labels: { color: CHART_AXIS_COLOR } };

const XY_OPTIONS: ChartOptions<"line" | "bar"> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: LEGEND_OPTIONS },
  scales: { x: AXIS_OPTIONS, y: AXIS_OPTIONS },
};

const PIE_OPTIONS: ChartOptions<"pie"> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: LEGEND_OPTIONS },
};

const RADAR_OPTIONS: ChartOptions<"radar"> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: LEGEND_OPTIONS },
  scales: {
    r: {
      ticks: { color: CHART_AXIS_COLOR, backdropColor: "transparent" },
      grid: { color: CHART_GRID_COLOR },
      angleLines: { color: CHART_GRID_COLOR },
      pointLabels: { color: CHART_AXIS_COLOR },
    },
  },
};

const labels = MONTHLY_DATA.map((item) => item.month);

const lineData = {
  labels,
  datasets: LINE_SERIES.map((series) => ({
    label: series.name,
    data: MONTHLY_DATA.map((item) => item[series.key]),
    borderColor: series.color,
    backgroundColor: series.color,
    tension: 0.3,
  })),
};

const areaData = {
  labels,
  datasets: [
    {
      label: AREA_SERIES.name,
      data: MONTHLY_DATA.map((item) => item[AREA_SERIES.key]),
      borderColor: AREA_SERIES.color,
      backgroundColor: `${AREA_SERIES.color}33`,
      fill: true,
      tension: 0.3,
    },
  ],
};

const barData = {
  labels,
  datasets: [
    {
      label: BAR_SERIES.name,
      data: MONTHLY_DATA.map((item) => item[BAR_SERIES.key]),
      backgroundColor: BAR_SERIES.color,
      borderRadius: 4,
    },
  ],
};

const pieData = {
  labels: PIE_DATA.map((item) => item.name),
  datasets: [
    {
      data: PIE_DATA.map((item) => item.value),
      backgroundColor: CHART_COLORS,
      borderWidth: 0,
    },
  ],
};

const radarData = {
  labels: RADAR_DATA.map((item) => item.subject),
  datasets: RADAR_SERIES.map((series) => ({
    label: series.name,
    data: RADAR_DATA.map((item) => item[series.key]),
    borderColor: series.color,
    backgroundColor: `${series.color}33`,
  })),
};

function SampleChartChartjsPage() {
  return (
    <GuideChartLibraryPage id="chartjs">
      <GuideBox
        title="Line Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.line}</p>
            <p>쓰는 부품(Scale, Element, Plugin)을 ChartJS.register로 먼저 등록합니다. 부모 높이를 정하고 maintainAspectRatio: false를 주면 높이를 맞춥니다.</p>
          </>
        }
        code={`
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

<div className="h-70">
  <Line
    data={{
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      datasets: [
        { label: "Sales", data: [120, 98, 140, 110, 170, 155], borderColor: "#00997a" },
        { label: "Revenue", data: [180, 150, 210, 170, 260, 230], borderColor: "#2b7bd6" },
      ],
    }}
    options={{ maintainAspectRatio: false }}
  />
</div>
        `}
      >
        <div className="h-70 w-full">
          <Line data={lineData} options={XY_OPTIONS as ChartOptions<"line">} />
        </div>
      </GuideBox>

      <GuideBox
        title="Area Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.area}</p>
            <p>Line 차트에 fill: true를 주면 면적 차트가 됩니다. Filler 플러그인을 등록해야 합니다.</p>
          </>
        }
        code={`
ChartJS.register(Filler);

<Line
  data={{
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [{ label: "Revenue", data: [180, 150, 210, 170, 260, 230], borderColor: "#a63ac0", fill: true }],
  }}
/>
        `}
      >
        <div className="h-70 w-full">
          <Line data={areaData} options={XY_OPTIONS as ChartOptions<"line">} />
        </div>
      </GuideBox>

      <GuideBox
        title="Bar Chart"
        description={CHART_DESCRIPTIONS.bar}
        code={`
<Bar
  data={{
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [{ label: "Sales", data: [120, 98, 140, 110, 170, 155], backgroundColor: "#00997a" }],
  }}
/>
        `}
      >
        <div className="h-70 w-full">
          <Bar data={barData} options={XY_OPTIONS as ChartOptions<"bar">} />
        </div>
      </GuideBox>

      <GuideBox
        title="Pie Chart"
        description={CHART_DESCRIPTIONS.pie}
        code={`
<Pie
  data={{
    labels: ["검색", "광고", "직접유입", "소셜"],
    datasets: [{ data: [36, 24, 20, 20], backgroundColor: CHART_COLORS }],
  }}
/>
        `}
      >
        <div className="h-70 w-full">
          <Pie data={pieData} options={PIE_OPTIONS} />
        </div>
      </GuideBox>

      <GuideBox
        title="Radar Chart"
        description={CHART_DESCRIPTIONS.radar}
        code={`
ChartJS.register(RadialLinearScale);

<Radar
  data={{
    labels: ["성능", "접근성", "SEO", "유지보수", "테스트"],
    datasets: [
      { label: "현재", data: [84, 72, 80, 78, 69], borderColor: "#00997a" },
      { label: "목표", data: [90, 88, 85, 87, 82], borderColor: "#2b7bd6" },
    ],
  }}
/>
        `}
      >
        <div className="h-80 w-full">
          <Radar data={radarData} options={RADAR_OPTIONS} />
        </div>
      </GuideBox>
    </GuideChartLibraryPage>
  );
}

export default SampleChartChartjsPage;
