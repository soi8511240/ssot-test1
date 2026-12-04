import type { EChartsOption } from "echarts";
import { BarChart, GaugeChart, HeatmapChart, LineChart, PieChart, RadarChart } from "echarts/charts";
import {
  CalendarComponent,
  GridComponent,
  LegendComponent,
  RadarComponent,
  TooltipComponent,
  VisualMapComponent,
} from "echarts/components";
import * as echarts from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";
import ReactEChartsCore from "echarts-for-react/lib/core";

import { GuideBox } from "@/publish/guide/GuideBox";
import { GuideChartLibraryPage } from "@/publish/guide/GuideChartLibraryPage";
import {
  AREA_SERIES,
  BAR_SERIES,
  CHART_AXIS_COLOR,
  CHART_COLORS,
  CHART_DESCRIPTIONS,
  CHART_GRID_COLOR,
  DAILY_VISIT_DATA,
  GOAL_PROGRESS,
  LINE_SERIES,
  MONTHLY_DATA,
  PIE_DATA,
  RADAR_DATA,
  RADAR_SERIES,
  SPECIAL_CHART_DESCRIPTIONS,
} from "@/publish/guide/chartLibraryData";

// 필요한 차트만 등록해 번들을 줄입니다.
echarts.use([
  LineChart,
  BarChart,
  PieChart,
  RadarChart,
  GaugeChart,
  HeatmapChart,
  GridComponent,
  RadarComponent,
  CalendarComponent,
  VisualMapComponent,
  TooltipComponent,
  LegendComponent,
  CanvasRenderer,
]);

// echarts-for-react는 기본 높이(300px)를 인라인으로 넣어서, 다른 차트와 같은 높이로 덮어씁니다.
const CHART_CLASS = "h-70! w-full";
const RADAR_CLASS = "h-80! w-full";

const AXIS_STYLE = {
  axisLabel: { color: CHART_AXIS_COLOR },
  axisLine: { lineStyle: { color: CHART_GRID_COLOR } },
  splitLine: { lineStyle: { color: CHART_GRID_COLOR } },
};

const LEGEND = { bottom: 0, textStyle: { color: CHART_AXIS_COLOR } };
const GRID = { left: 48, right: 16, top: 16, bottom: 56 };
const X_AXIS = { type: "category" as const, data: MONTHLY_DATA.map((item) => item.month), ...AXIS_STYLE };
const Y_AXIS = { type: "value" as const, ...AXIS_STYLE };

const lineOption: EChartsOption = {
  tooltip: { trigger: "axis" },
  legend: LEGEND,
  grid: GRID,
  xAxis: X_AXIS,
  yAxis: Y_AXIS,
  series: LINE_SERIES.map((series) => ({
    name: series.name,
    type: "line",
    smooth: true,
    color: series.color,
    data: MONTHLY_DATA.map((item) => item[series.key]),
  })),
};

const areaOption: EChartsOption = {
  tooltip: { trigger: "axis" },
  legend: LEGEND,
  grid: GRID,
  xAxis: { ...X_AXIS, boundaryGap: false },
  yAxis: Y_AXIS,
  series: [
    {
      name: AREA_SERIES.name,
      type: "line",
      smooth: true,
      color: AREA_SERIES.color,
      areaStyle: { opacity: 0.2 },
      data: MONTHLY_DATA.map((item) => item[AREA_SERIES.key]),
    },
  ],
};

const barOption: EChartsOption = {
  tooltip: { trigger: "axis" },
  legend: LEGEND,
  grid: GRID,
  xAxis: X_AXIS,
  yAxis: Y_AXIS,
  series: [
    {
      name: BAR_SERIES.name,
      type: "bar",
      barWidth: "40%",
      color: BAR_SERIES.color,
      itemStyle: { borderRadius: [4, 4, 0, 0] },
      data: MONTHLY_DATA.map((item) => item[BAR_SERIES.key]),
    },
  ],
};

const pieOption: EChartsOption = {
  color: CHART_COLORS,
  tooltip: { trigger: "item", formatter: "{b}: {c}%" },
  legend: LEGEND,
  series: [
    {
      name: "유입 경로",
      type: "pie",
      radius: "65%",
      center: ["50%", "45%"],
      label: { color: CHART_AXIS_COLOR },
      data: PIE_DATA,
    },
  ],
};

const radarOption: EChartsOption = {
  tooltip: {},
  legend: LEGEND,
  radar: {
    indicator: RADAR_DATA.map((item) => ({ name: item.subject, max: 100 })),
    center: ["50%", "45%"],
    radius: "65%",
    axisName: { color: CHART_AXIS_COLOR },
    splitLine: { lineStyle: { color: CHART_GRID_COLOR } },
    axisLine: { lineStyle: { color: CHART_GRID_COLOR } },
    splitArea: { show: false },
  },
  series: [
    {
      type: "radar",
      data: RADAR_SERIES.map((series) => ({
        name: series.name,
        value: RADAR_DATA.map((item) => item[series.key]),
        itemStyle: { color: series.color },
        areaStyle: { opacity: 0.2 },
      })),
    },
  ],
};

const gaugeOption: EChartsOption = {
  series: [
    {
      type: "gauge",
      min: 0,
      max: 100,
      center: ["50%", "60%"],
      radius: "90%",
      progress: { show: true, width: 16, itemStyle: { color: CHART_COLORS[0] } },
      axisLine: { lineStyle: { width: 16, color: [[1, CHART_GRID_COLOR]] } },
      axisTick: { lineStyle: { color: CHART_AXIS_COLOR } },
      splitLine: { length: 12, lineStyle: { color: CHART_AXIS_COLOR } },
      axisLabel: { distance: 24, color: CHART_AXIS_COLOR },
      pointer: { itemStyle: { color: CHART_COLORS[0] } },
      anchor: { show: true, size: 14, itemStyle: { color: CHART_COLORS[0] } },
      title: { offsetCenter: [0, "72%"], color: CHART_AXIS_COLOR },
      detail: { offsetCenter: [0, "42%"], formatter: "{value}%", fontSize: 28, color: CHART_COLORS[0] },
      data: [GOAL_PROGRESS],
    },
  ],
};

const calendarOption: EChartsOption = {
  tooltip: {
    formatter: (params) => {
      // heatmap 한 칸에 마우스를 올리면 params는 배열이 아닌 한 개이고, value는 [날짜, 값]입니다.
      const [date, value] = (params as unknown as { value: [string, number] }).value;
      return `${date}<br />방문 ${value}명`;
    },
  },
  visualMap: {
    min: 20,
    max: 120,
    orient: "horizontal",
    left: "center",
    bottom: 0,
    inRange: { color: ["#e6f5f1", CHART_COLORS[0]] },
    text: ["많음", "적음"],
    textStyle: { color: CHART_AXIS_COLOR },
  },
  calendar: {
    range: ["2026-01-01", "2026-06-30"],
    top: 32,
    left: 40,
    right: 16,
    cellSize: ["auto", 18],
    // 한국어 이름표는 배열로 직접 넣습니다. (dayLabel은 일요일부터)
    dayLabel: { firstDay: 1, nameMap: ["일", "월", "화", "수", "목", "금", "토"], color: CHART_AXIS_COLOR },
    monthLabel: {
      nameMap: Array.from({ length: 12 }, (_, index) => `${index + 1}월`),
      color: CHART_AXIS_COLOR,
    },
    yearLabel: { show: false },
    splitLine: { lineStyle: { color: CHART_AXIS_COLOR } },
    itemStyle: { color: "transparent", borderColor: CHART_GRID_COLOR },
  },
  series: [
    {
      type: "heatmap",
      coordinateSystem: "calendar",
      data: DAILY_VISIT_DATA.map((item) => [item.date, item.value]),
    },
  ],
};

function SampleChartEchartsPage() {
  return (
    <GuideChartLibraryPage id="echarts">
      <GuideBox
        title="Line Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.line}</p>
            <p>echarts/core에 쓰는 차트·컴포넌트만 등록하고, echarts-for-react의 core 컴포넌트에 넘깁니다. 모든 설정은 option 객체 하나로 합니다.</p>
          </>
        }
        code={`
import * as echarts from "echarts/core";
import { LineChart } from "echarts/charts";
import { GridComponent, TooltipComponent, LegendComponent } from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
import ReactEChartsCore from "echarts-for-react/lib/core";

echarts.use([LineChart, GridComponent, TooltipComponent, LegendComponent, CanvasRenderer]);

<ReactEChartsCore
  echarts={echarts}
  option={{
    xAxis: { type: "category", data: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"] },
    yAxis: { type: "value" },
    series: [
      { name: "Sales", type: "line", smooth: true, data: [120, 98, 140, 110, 170, 155] },
      { name: "Revenue", type: "line", smooth: true, data: [180, 150, 210, 170, 260, 230] },
    ],
  }}
/>
        `}
      >
        <ReactEChartsCore echarts={echarts} option={lineOption} className={CHART_CLASS} />
      </GuideBox>

      <GuideBox
        title="Area Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.area}</p>
            <p>line 시리즈에 areaStyle을 주면 면적 차트가 됩니다.</p>
          </>
        }
        code={`
option={{
  xAxis: { type: "category", boundaryGap: false, data: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"] },
  yAxis: { type: "value" },
  series: [{ name: "Revenue", type: "line", areaStyle: {}, data: [180, 150, 210, 170, 260, 230] }],
}}
        `}
      >
        <ReactEChartsCore echarts={echarts} option={areaOption} className={CHART_CLASS} />
      </GuideBox>

      <GuideBox
        title="Bar Chart"
        description={CHART_DESCRIPTIONS.bar}
        code={`
option={{
  xAxis: { type: "category", data: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"] },
  yAxis: { type: "value" },
  series: [{ name: "Sales", type: "bar", data: [120, 98, 140, 110, 170, 155] }],
}}
        `}
      >
        <ReactEChartsCore echarts={echarts} option={barOption} className={CHART_CLASS} />
      </GuideBox>

      <GuideBox
        title="Pie Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.pie}</p>
            <p>radius에 [안쪽, 바깥쪽] 두 값을 주면 도넛이 됩니다.</p>
          </>
        }
        code={`
option={{
  series: [{ type: "pie", radius: "65%", data: PIE_DATA }],
}}
        `}
      >
        <ReactEChartsCore echarts={echarts} option={pieOption} className={CHART_CLASS} />
      </GuideBox>

      <GuideBox
        title="Radar Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.radar}</p>
            <p>radar.indicator에 축 이름과 최댓값을 정하고, RadarChart·RadarComponent를 등록합니다.</p>
          </>
        }
        code={`
echarts.use([RadarChart, RadarComponent]);

option={{
  radar: {
    indicator: [{ name: "성능", max: 100 }, { name: "접근성", max: 100 }, ...],
  },
  series: [{
    type: "radar",
    data: [
      { name: "현재", value: [84, 72, 80, 78, 69] },
      { name: "목표", value: [90, 88, 85, 87, 82] },
    ],
  }],
}}
        `}
      >
        <ReactEChartsCore echarts={echarts} option={radarOption} className={RADAR_CLASS} />
      </GuideBox>

      <GuideBox
        title="Gauge Chart"
        description={
          <>
            <p>{SPECIAL_CHART_DESCRIPTIONS.gauge}</p>
            <p>GaugeChart를 등록하고 type: "gauge"로 그립니다. 바늘(pointer)·진행 막대(progress)·눈금을 옵션으로 켜고 끕니다.</p>
          </>
        }
        code={`
echarts.use([GaugeChart]);

option={{
  series: [{
    type: "gauge",
    min: 0,
    max: 100,
    progress: { show: true, width: 16 },
    detail: { formatter: "{value}%" },
    data: [{ name: "목표 달성률", value: 72 }],
  }],
}}
        `}
      >
        <ReactEChartsCore echarts={echarts} option={gaugeOption} className={CHART_CLASS} />
      </GuideBox>

      <GuideBox
        title="Calendar Heatmap"
        description={
          <>
            <p>{SPECIAL_CHART_DESCRIPTIONS.calendarHeatmap}</p>
            <p>calendar 좌표계에 heatmap 시리즈를 올리고, visualMap으로 값 범위와 색을 정합니다. 달력 좌표계는 다른 라이브러리에는 거의 없는 ECharts만의 기능입니다.</p>
          </>
        }
        code={`
echarts.use([HeatmapChart, CalendarComponent, VisualMapComponent]);

option={{
  visualMap: { min: 20, max: 120, orient: "horizontal", inRange: { color: ["#e6f5f1", "#00997a"] } },
  calendar: {
    range: ["2026-01-01", "2026-06-30"],
    dayLabel: { firstDay: 1, nameMap: ["일", "월", "화", "수", "목", "금", "토"] },
    monthLabel: { nameMap: ["1월", "2월", "3월", "4월", "5월", "6월", ...] },
  },
  series: [{
    type: "heatmap",
    coordinateSystem: "calendar",
    data: [["2026-01-01", 64], ["2026-01-02", 98], ...],
  }],
}}
        `}
      >
        <ReactEChartsCore echarts={echarts} option={calendarOption} className={CHART_CLASS} />
      </GuideBox>
    </GuideChartLibraryPage>
  );
}

export default SampleChartEchartsPage;
