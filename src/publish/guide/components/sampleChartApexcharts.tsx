import type { ApexOptions } from "apexcharts";
import ReactApexChart from "react-apexcharts";

import { GuideBox } from "@/publish/guide/GuideBox";
import { GuideChartLibraryPage } from "@/publish/guide/GuideChartLibraryPage";
import {
  AREA_SERIES,
  BAR_SERIES,
  CHART_AXIS_COLOR,
  CHART_COLORS,
  CHART_DESCRIPTIONS,
  CHART_GRID_COLOR,
  CHART_HEIGHT,
  CHART_RADAR_HEIGHT,
  HEATMAP_DATA,
  LINE_SERIES,
  MONTHLY_DATA,
  PIE_DATA,
  RADAR_DATA,
  RADAR_SERIES,
  SPECIAL_CHART_DESCRIPTIONS,
} from "@/publish/guide/chartLibraryData";

const BASE_OPTIONS: ApexOptions = {
  chart: { foreColor: CHART_AXIS_COLOR, toolbar: { show: false }, fontFamily: "inherit" },
  grid: { borderColor: CHART_GRID_COLOR },
  legend: { position: "bottom", labels: { colors: CHART_AXIS_COLOR } },
  dataLabels: { enabled: false },
};

const MONTHS = MONTHLY_DATA.map((item) => item.month);

const lineOptions: ApexOptions = {
  ...BASE_OPTIONS,
  colors: LINE_SERIES.map((series) => series.color),
  stroke: { curve: "smooth", width: 2 },
  xaxis: { categories: MONTHS },
};

const lineSeries = LINE_SERIES.map((series) => ({
  name: series.name,
  data: MONTHLY_DATA.map((item) => item[series.key]),
}));

const areaOptions: ApexOptions = {
  ...BASE_OPTIONS,
  colors: [AREA_SERIES.color],
  stroke: { curve: "smooth", width: 2 },
  fill: { type: "solid", opacity: 0.2 },
  xaxis: { categories: MONTHS },
  legend: { ...BASE_OPTIONS.legend, showForSingleSeries: true },
};

const areaSeries = [
  { name: AREA_SERIES.name, data: MONTHLY_DATA.map((item) => item[AREA_SERIES.key]) },
];

const barOptions: ApexOptions = {
  ...BASE_OPTIONS,
  colors: [BAR_SERIES.color],
  plotOptions: { bar: { columnWidth: "40%", borderRadius: 4 } },
  xaxis: { categories: MONTHS },
  legend: { ...BASE_OPTIONS.legend, showForSingleSeries: true },
};

const barSeries = [
  { name: BAR_SERIES.name, data: MONTHLY_DATA.map((item) => item[BAR_SERIES.key]) },
];

const pieOptions: ApexOptions = {
  ...BASE_OPTIONS,
  colors: CHART_COLORS,
  labels: PIE_DATA.map((item) => item.name),
  stroke: { width: 0 },
  tooltip: { y: { formatter: (value) => `${value}%` } },
};

const pieSeries = PIE_DATA.map((item) => item.value);

const radarOptions: ApexOptions = {
  ...BASE_OPTIONS,
  colors: RADAR_SERIES.map((series) => series.color),
  xaxis: { categories: RADAR_DATA.map((item) => item.subject) },
  yaxis: { show: false, max: 100 },
  fill: { opacity: 0.2 },
  stroke: { width: 2 },
  plotOptions: { radar: { polygons: { strokeColors: CHART_GRID_COLOR, connectorColors: CHART_GRID_COLOR } } },
};

const radarSeries = RADAR_SERIES.map((series) => ({
  name: series.name,
  data: RADAR_DATA.map((item) => item[series.key]),
}));

/** Radial Bar: 품질 지표의 현재 값(%)을 겹친 고리로 표시 */
const radialBarOptions: ApexOptions = {
  ...BASE_OPTIONS,
  colors: CHART_COLORS,
  labels: RADAR_DATA.map((item) => item.subject),
  plotOptions: {
    radialBar: {
      hollow: { size: "30%" },
      track: { background: CHART_GRID_COLOR },
      dataLabels: {
        name: { color: CHART_AXIS_COLOR },
        value: { color: CHART_AXIS_COLOR, formatter: (value) => `${value}%` },
        // 가운데에는 전체 평균을 보여 줍니다.
        total: {
          show: true,
          label: "평균",
          color: CHART_AXIS_COLOR,
          formatter: () =>
            `${Math.round(RADAR_DATA.reduce((sum, item) => sum + item.current, 0) / RADAR_DATA.length)}%`,
        },
      },
    },
  },
  legend: { ...BASE_OPTIONS.legend, show: true },
};

const radialBarSeries = RADAR_DATA.map((item) => item.current);

/** Heatmap: 요일(행) × 시간대(열) 상담 건수. 아래 행부터 그려져서 월요일이 위에 오도록 뒤집습니다. */
const heatmapOptions: ApexOptions = {
  ...BASE_OPTIONS,
  colors: [CHART_COLORS[0]],
  // 옅은 칸에서도 읽히도록 칸 안 숫자는 어두운 색으로 둡니다.
  dataLabels: { enabled: true, style: { colors: ["#1f2533"] } },
  plotOptions: { heatmap: { radius: 4, shadeIntensity: 0.6 } },
  stroke: { width: 2, colors: ["transparent"] },
  legend: { show: false },
  tooltip: { y: { formatter: (value) => `${value}건` } },
};

const heatmapSeries = [...HEATMAP_DATA].reverse().map((row) => ({
  name: row.day,
  data: row.values.map((cell) => ({ x: cell.hour, y: cell.value })),
}));

function SampleChartApexchartsPage() {
  return (
    <GuideChartLibraryPage id="apexcharts">
      <GuideBox
        title="Line Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.line}</p>
            <p>type·series·options 세 가지로 그립니다. 처음 그릴 때 애니메이션이 기본으로 들어 있습니다.</p>
          </>
        }
        code={`
import ReactApexChart from "react-apexcharts";

<ReactApexChart
  type="line"
  height={280}
  series={[
    { name: "Sales", data: [120, 98, 140, 110, 170, 155] },
    { name: "Revenue", data: [180, 150, 210, 170, 260, 230] },
  ]}
  options={{
    colors: ["#00997a", "#2b7bd6"],
    stroke: { curve: "smooth" },
    xaxis: { categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"] },
  }}
/>
        `}
      >
        <div className="w-full">
          <ReactApexChart type="line" height={CHART_HEIGHT} series={lineSeries} options={lineOptions} />
        </div>
      </GuideBox>

      <GuideBox
        title="Area Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.area}</p>
            <p>type을 &quot;area&quot;로 바꾸면 면적 차트가 됩니다. fill로 면적 투명도를 정합니다.</p>
          </>
        }
        code={`
<ReactApexChart
  type="area"
  height={280}
  series={[{ name: "Revenue", data: [180, 150, 210, 170, 260, 230] }]}
  options={{ colors: ["#a63ac0"], fill: { type: "solid", opacity: 0.2 } }}
/>
        `}
      >
        <div className="w-full">
          <ReactApexChart type="area" height={CHART_HEIGHT} series={areaSeries} options={areaOptions} />
        </div>
      </GuideBox>

      <GuideBox
        title="Bar Chart"
        description={CHART_DESCRIPTIONS.bar}
        code={`
<ReactApexChart
  type="bar"
  height={280}
  series={[{ name: "Sales", data: [120, 98, 140, 110, 170, 155] }]}
  options={{ xaxis: { categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"] } }}
/>
        `}
      >
        <div className="w-full">
          <ReactApexChart type="bar" height={CHART_HEIGHT} series={barSeries} options={barOptions} />
        </div>
      </GuideBox>

      <GuideBox
        title="Pie Chart"
        description={CHART_DESCRIPTIONS.pie}
        code={`
<ReactApexChart
  type="pie"
  height={280}
  series={[36, 24, 20, 20]}
  options={{ labels: ["검색", "광고", "직접유입", "소셜"] }}
/>
        `}
      >
        <div className="w-full">
          <ReactApexChart type="pie" height={CHART_HEIGHT} series={pieSeries} options={pieOptions} />
        </div>
      </GuideBox>

      <GuideBox
        title="Radar Chart"
        description={CHART_DESCRIPTIONS.radar}
        code={`
<ReactApexChart
  type="radar"
  height={320}
  series={[
    { name: "현재", data: [84, 72, 80, 78, 69] },
    { name: "목표", data: [90, 88, 85, 87, 82] },
  ]}
  options={{ xaxis: { categories: ["성능", "접근성", "SEO", "유지보수", "테스트"] } }}
/>
        `}
      >
        <div className="w-full">
          <ReactApexChart type="radar" height={CHART_RADAR_HEIGHT} series={radarSeries} options={radarOptions} />
        </div>
      </GuideBox>

      <GuideBox
        title="Radial Bar Chart"
        description={
          <>
            <p>{SPECIAL_CHART_DESCRIPTIONS.radialBar}</p>
            <p>type="radialBar"에 0~100 값을 넣으면 고리 하나씩 그려지고, dataLabels.total로 가운데에 합계·평균을 넣습니다. 그려질 때 고리가 차오르는 애니메이션이 기본으로 들어 있습니다.</p>
          </>
        }
        code={`
<ReactApexChart
  type="radialBar"
  height={320}
  series={[84, 72, 80, 78, 69]}
  options={{
    labels: ["성능", "접근성", "SEO", "유지보수", "테스트"],
    plotOptions: {
      radialBar: {
        hollow: { size: "30%" },
        dataLabels: { total: { show: true, label: "평균", formatter: () => "77%" } },
      },
    },
  }}
/>
        `}
      >
        <div className="w-full">
          <ReactApexChart
            type="radialBar"
            height={CHART_RADAR_HEIGHT}
            series={radialBarSeries}
            options={radialBarOptions}
          />
        </div>
      </GuideBox>

      <GuideBox
        title="Heatmap"
        description={
          <>
            <p>{SPECIAL_CHART_DESCRIPTIONS.heatmap}</p>
            <p>type="heatmap"에 행마다 시리즈 하나({"{ name, data: [{ x, y }] }"})를 넣습니다. 색 하나만 정하면 값에 따라 농도를 자동으로 나눕니다. 시리즈는 아래 행부터 그려집니다.</p>
          </>
        }
        code={`
<ReactApexChart
  type="heatmap"
  height={280}
  series={[
    { name: "일", data: [{ x: "09시", y: 12 }, { x: "11시", y: 30 }, ...] },
    ...
    { name: "월", data: [{ x: "09시", y: 41 }, { x: "11시", y: 25 }, ...] },
  ]}
  options={{ colors: ["#00997a"], dataLabels: { enabled: true } }}
/>
        `}
      >
        <div className="w-full">
          <ReactApexChart type="heatmap" height={CHART_HEIGHT} series={heatmapSeries} options={heatmapOptions} />
        </div>
      </GuideBox>
    </GuideChartLibraryPage>
  );
}

export default SampleChartApexchartsPage;
