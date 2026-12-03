import Highcharts from "highcharts";
// Radar(극좌표) 차트를 켭니다 (불러오기만 하면 적용).
import "highcharts/highcharts-more";
// 스크린리더 설명·키보드 이동을 켭니다 (불러오기만 하면 적용).
import "highcharts/modules/accessibility";
import HighchartsReact from "highcharts-react-official";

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

const AXIS_LABEL_STYLE = { color: CHART_AXIS_COLOR };

const BASE_OPTIONS: Highcharts.Options = {
  chart: { backgroundColor: "transparent", height: CHART_HEIGHT, style: { fontFamily: "inherit" } },
  title: { text: undefined },
  credits: { enabled: false },
  legend: { itemStyle: { color: CHART_AXIS_COLOR } },
};

const MONTH_AXIS: Highcharts.XAxisOptions = {
  categories: MONTHLY_DATA.map((item) => item.month),
  labels: { style: AXIS_LABEL_STYLE },
  lineColor: CHART_GRID_COLOR,
};

const VALUE_AXIS: Highcharts.YAxisOptions = {
  title: { text: undefined },
  labels: { style: AXIS_LABEL_STYLE },
  gridLineColor: CHART_GRID_COLOR,
};

const lineOptions: Highcharts.Options = {
  ...BASE_OPTIONS,
  accessibility: { description: "1월부터 6월까지 월별 Sales와 Revenue 추이입니다." },
  xAxis: MONTH_AXIS,
  yAxis: VALUE_AXIS,
  tooltip: { shared: true },
  series: LINE_SERIES.map((series) => ({
    type: "spline" as const,
    name: series.name,
    color: series.color,
    data: MONTHLY_DATA.map((item) => item[series.key]),
  })),
};

const areaOptions: Highcharts.Options = {
  ...BASE_OPTIONS,
  accessibility: { description: "1월부터 6월까지 월별 Revenue 변화량을 나타낸 면적 차트입니다." },
  xAxis: MONTH_AXIS,
  yAxis: VALUE_AXIS,
  plotOptions: { areaspline: { fillOpacity: 0.2 } },
  series: [
    {
      type: "areaspline",
      name: AREA_SERIES.name,
      color: AREA_SERIES.color,
      data: MONTHLY_DATA.map((item) => item[AREA_SERIES.key]),
    },
  ],
};

const barOptions: Highcharts.Options = {
  ...BASE_OPTIONS,
  accessibility: { description: "1월부터 6월까지 월별 Sales를 비교한 막대 차트입니다." },
  xAxis: MONTH_AXIS,
  yAxis: VALUE_AXIS,
  plotOptions: { column: { borderRadius: 4, pointPadding: 0.2, borderWidth: 0 } },
  series: [
    {
      type: "column",
      name: BAR_SERIES.name,
      color: BAR_SERIES.color,
      data: MONTHLY_DATA.map((item) => item[BAR_SERIES.key]),
    },
  ],
};

const pieOptions: Highcharts.Options = {
  ...BASE_OPTIONS,
  colors: CHART_COLORS,
  accessibility: { description: "유입 경로별 비율을 나타낸 원형 차트입니다." },
  tooltip: { pointFormat: "<b>{point.y}%</b>" },
  plotOptions: {
    pie: {
      borderWidth: 0,
      dataLabels: {
        enabled: true,
        format: "{point.name} {point.y}%",
        style: { color: CHART_AXIS_COLOR, textOutline: "none" },
      },
    },
  },
  series: [
    {
      type: "pie",
      name: "유입 경로",
      data: PIE_DATA.map((item) => ({ name: item.name, y: item.value })),
    },
  ],
};

const radarOptions: Highcharts.Options = {
  ...BASE_OPTIONS,
  chart: { ...BASE_OPTIONS.chart, polar: true, height: CHART_RADAR_HEIGHT },
  accessibility: { description: "성능·접근성·SEO·유지보수·테스트의 현재 값과 목표 값을 비교한 방사형 차트입니다." },
  pane: { size: "75%" },
  xAxis: {
    categories: RADAR_DATA.map((item) => item.subject),
    tickmarkPlacement: "on",
    lineWidth: 0,
    labels: { style: AXIS_LABEL_STYLE },
    gridLineColor: CHART_GRID_COLOR,
  },
  yAxis: {
    gridLineInterpolation: "polygon",
    min: 0,
    max: 100,
    labels: { enabled: false },
    gridLineColor: CHART_GRID_COLOR,
  },
  tooltip: { shared: true },
  series: RADAR_SERIES.map((series) => ({
    type: "area" as const,
    name: series.name,
    color: series.color,
    fillOpacity: 0.2,
    pointPlacement: "on" as const,
    data: RADAR_DATA.map((item) => item[series.key]),
  })),
};

function SampleChartHighchartsPage() {
  return (
    <GuideChartLibraryPage id="highcharts">
      <GuideBox
        title="Line Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.line}</p>
            <p>accessibility 모듈을 불러오면 차트 설명을 스크린리더가 읽고, Tab·방향키로 데이터 점을 하나씩 이동할 수 있습니다. 차트를 Tab으로 선택해 확인해 보세요.</p>
          </>
        }
        code={`
import Highcharts from "highcharts";
import "highcharts/modules/accessibility";
import HighchartsReact from "highcharts-react-official";

<HighchartsReact
  highcharts={Highcharts}
  options={{
    chart: { height: 280 },
    title: { text: undefined },
    accessibility: { description: "1월부터 6월까지 월별 Sales와 Revenue 추이입니다." },
    xAxis: { categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"] },
    series: [
      { type: "spline", name: "Sales", data: [120, 98, 140, 110, 170, 155] },
      { type: "spline", name: "Revenue", data: [180, 150, 210, 170, 260, 230] },
    ],
  }}
/>
        `}
      >
        <div className="w-full">
          <HighchartsReact highcharts={Highcharts} options={lineOptions} />
        </div>
      </GuideBox>

      <GuideBox
        title="Area Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.area}</p>
            <p>series type을 &quot;areaspline&quot;(곡선) 또는 &quot;area&quot;(직선)로 정합니다.</p>
          </>
        }
        code={`
options={{
  xAxis: { categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"] },
  series: [{ type: "areaspline", name: "Revenue", data: [180, 150, 210, 170, 260, 230] }],
}}
        `}
      >
        <div className="w-full">
          <HighchartsReact highcharts={Highcharts} options={areaOptions} />
        </div>
      </GuideBox>

      <GuideBox
        title="Bar Chart"
        description={CHART_DESCRIPTIONS.bar}
        code={`
options={{
  xAxis: { categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"] },
  series: [{ type: "column", name: "Sales", data: [120, 98, 140, 110, 170, 155] }],
}}
        `}
      >
        <div className="w-full">
          <HighchartsReact highcharts={Highcharts} options={barOptions} />
        </div>
      </GuideBox>

      <GuideBox
        title="Pie Chart"
        description={CHART_DESCRIPTIONS.pie}
        code={`
options={{
  series: [{ type: "pie", data: [{ name: "검색", y: 36 } /* ... */] }],
}}
        `}
      >
        <div className="w-full">
          <HighchartsReact highcharts={Highcharts} options={pieOptions} />
        </div>
      </GuideBox>

      <GuideBox
        title="Radar Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.radar}</p>
            <p>highcharts-more 모듈을 불러오고 chart.polar: true를 주면 방사형 차트가 됩니다.</p>
          </>
        }
        code={`
import "highcharts/highcharts-more";

options={{
  chart: { polar: true, height: 320 },
  xAxis: { categories: ["성능", "접근성", "SEO", "유지보수", "테스트"], tickmarkPlacement: "on" },
  yAxis: { gridLineInterpolation: "polygon", min: 0, max: 100 },
  series: [
    { type: "area", name: "현재", data: [84, 72, 80, 78, 69], pointPlacement: "on" },
    { type: "area", name: "목표", data: [90, 88, 85, 87, 82], pointPlacement: "on" },
  ],
}}
        `}
      >
        <div className="w-full">
          <HighchartsReact highcharts={Highcharts} options={radarOptions} />
        </div>
      </GuideBox>
    </GuideChartLibraryPage>
  );
}

export default SampleChartHighchartsPage;
