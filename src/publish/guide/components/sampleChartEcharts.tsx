import type { EChartsOption } from "echarts";
import { BarChart, LineChart, PieChart, RadarChart } from "echarts/charts";
import {
  GridComponent,
  LegendComponent,
  RadarComponent,
  TooltipComponent,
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
  LINE_SERIES,
  MONTHLY_DATA,
  PIE_DATA,
  RADAR_DATA,
  RADAR_SERIES,
} from "@/publish/guide/chartLibraryData";

// 필요한 차트만 등록해 번들을 줄입니다.
echarts.use([
  LineChart,
  BarChart,
  PieChart,
  RadarChart,
  GridComponent,
  RadarComponent,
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
  radar: { indicator: [{ name: "성능", max: 100 }, { name: "접근성", max: 100 }, ...] },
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
    </GuideChartLibraryPage>
  );
}

export default SampleChartEchartsPage;
