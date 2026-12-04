import Highcharts from "highcharts";
// Radar(극좌표) 차트를 켭니다 (불러오기만 하면 적용).
import "highcharts/highcharts-more";
// Stock(네비게이터·기간 선택)과 Gantt(일정) 차트를 켭니다 (불러오기만 하면 적용).
import "highcharts/modules/stock";
import "highcharts/modules/gantt";
// 스크린리더 설명·키보드 이동을 켭니다 (불러오기만 하면 적용).
// stock 모듈 뒤에 불러와야 기간 선택 버튼의 키보드 이동이 동작합니다.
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
  DAILY_INDEX_DATA,
  GANTT_TASKS,
  LINE_SERIES,
  MONTHLY_DATA,
  PIE_DATA,
  RADAR_DATA,
  RADAR_SERIES,
  SPECIAL_CHART_DESCRIPTIONS,
} from "@/publish/guide/chartLibraryData";

/*
 * accessibility 모듈이 범례 키보드 이동용으로 만드는 버튼 요소에는 type이 없습니다.
 * 차트를 그릴 때마다 type="button"을 넣어 줍니다. (폼 안에 들어가도 submit으로 동작하지 않게)
 */
Highcharts.addEvent(Highcharts.Chart, "render", function (this: Highcharts.Chart) {
  this.container.parentElement
    ?.querySelectorAll("button.highcharts-a11y-proxy-element:not([type])")
    .forEach((button) => button.setAttribute("type", "button"));
});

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

/** 네비게이터·기간 선택 버튼까지 들어가서 다른 차트보다 높게 둡니다. */
const STOCK_HEIGHT = 380;

const stockOptions: Highcharts.Options = {
  ...BASE_OPTIONS,
  chart: { ...BASE_OPTIONS.chart, height: STOCK_HEIGHT },
  accessibility: { description: "2026년 1월부터 180일 동안의 일별 수익률 지수입니다. 아래 네비게이터로 기간을 고를 수 있습니다." },
  rangeSelector: {
    selected: 1,
    inputEnabled: false,
    buttons: [
      { type: "month", count: 1, text: "1개월" },
      { type: "month", count: 3, text: "3개월" },
      { type: "all", text: "전체" },
    ],
    buttonTheme: { width: 48 },
    labelStyle: { color: CHART_AXIS_COLOR },
  },
  navigator: { maskFill: "rgba(43, 123, 214, 0.15)", xAxis: { gridLineColor: CHART_GRID_COLOR } },
  scrollbar: { enabled: false },
  xAxis: { labels: { style: AXIS_LABEL_STYLE }, lineColor: CHART_GRID_COLOR },
  yAxis: { ...VALUE_AXIS, opposite: false },
  tooltip: { xDateFormat: "%Y-%m-%d", valueDecimals: 2 },
  series: [
    {
      type: "line",
      name: "수익률 지수",
      color: CHART_COLORS[1],
      data: DAILY_INDEX_DATA.map((item) => [item.time, item.value]),
    },
  ],
};

const ganttOptions: Highcharts.Options = {
  ...BASE_OPTIONS,
  chart: { ...BASE_OPTIONS.chart, height: CHART_HEIGHT + 40 },
  accessibility: { description: "2026년 1월부터 4월까지 프로젝트 단계별 일정입니다." },
  xAxis: [
    { labels: { style: AXIS_LABEL_STYLE }, gridLineColor: CHART_GRID_COLOR, lineColor: CHART_GRID_COLOR },
    { labels: { style: AXIS_LABEL_STYLE }, gridLineColor: CHART_GRID_COLOR, lineColor: CHART_GRID_COLOR },
  ],
  yAxis: { labels: { style: AXIS_LABEL_STYLE }, gridLineColor: CHART_GRID_COLOR, lineColor: CHART_GRID_COLOR },
  tooltip: { xDateFormat: "%Y-%m-%d" },
  series: [
    {
      type: "gantt",
      name: "프로젝트",
      color: CHART_COLORS[0],
      data: GANTT_TASKS.map((task, index) => ({
        name: task.name,
        start: Date.parse(task.start),
        end: Date.parse(task.end),
        color: CHART_COLORS[index % CHART_COLORS.length],
        // 마지막 "오픈"은 하루짜리 일정이라 마름모(마일스톤)로 표시합니다.
        milestone: index === GANTT_TASKS.length - 1,
      })),
    },
  ],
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

      <GuideBox
        title="Stock Chart"
        description={
          <>
            <p>{SPECIAL_CHART_DESCRIPTIONS.stock}</p>
            <p>stock 모듈을 불러오고 constructorType="stockChart"로 그립니다. 기간 선택 버튼(rangeSelector)과 아래 미니 차트(navigator)가 기본으로 들어 있어, 긴 기간의 수익률 추이를 볼 때 좋습니다.</p>
          </>
        }
        code={`
import "highcharts/modules/stock";

<HighchartsReact
  highcharts={Highcharts}
  constructorType="stockChart"
  options={{
    rangeSelector: {
      selected: 1,
      buttons: [
        { type: "month", count: 1, text: "1개월" },
        { type: "month", count: 3, text: "3개월" },
        { type: "all", text: "전체" },
      ],
    },
    navigator: { enabled: true },
    series: [{ type: "line", name: "수익률 지수", data: [[1767225600000, 100], ...] }],
  }}
/>
        `}
      >
        <div className="w-full">
          <HighchartsReact highcharts={Highcharts} constructorType="stockChart" options={stockOptions} />
        </div>
      </GuideBox>

      <GuideBox
        title="Gantt Chart"
        description={
          <>
            <p>{SPECIAL_CHART_DESCRIPTIONS.gantt}</p>
            <p>gantt 모듈을 불러오고 constructorType="ganttChart"로 그립니다. 날짜 축이 위에 두 줄(월·주)로 자동으로 나오고, milestone: true면 마름모로 표시합니다.</p>
          </>
        }
        code={`
import "highcharts/modules/gantt";

<HighchartsReact
  highcharts={Highcharts}
  constructorType="ganttChart"
  options={{
    series: [{
      type: "gantt",
      name: "프로젝트",
      data: [
        { name: "기획", start: Date.parse("2026-01-05"), end: Date.parse("2026-01-23") },
        { name: "디자인", start: Date.parse("2026-01-19"), end: Date.parse("2026-02-13") },
        ...
        { name: "오픈", start: Date.parse("2026-04-27"), end: Date.parse("2026-04-30"), milestone: true },
      ],
    }],
  }}
/>
        `}
      >
        <div className="w-full">
          <HighchartsReact highcharts={Highcharts} constructorType="ganttChart" options={ganttOptions} />
        </div>
      </GuideBox>
    </GuideChartLibraryPage>
  );
}

export default SampleChartHighchartsPage;
