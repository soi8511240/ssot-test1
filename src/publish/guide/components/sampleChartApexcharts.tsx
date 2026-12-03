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
  LINE_SERIES,
  MONTHLY_DATA,
  PIE_DATA,
  RADAR_DATA,
  RADAR_SERIES,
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
    </GuideChartLibraryPage>
  );
}

export default SampleChartApexchartsPage;
