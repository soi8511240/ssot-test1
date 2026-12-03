import { useEffect, useRef } from "react";
import {
  AreaSeries,
  ColorType,
  createChart,
  HistogramSeries,
  LineSeries,
  type ChartOptions,
  type DeepPartial,
  type IChartApi,
} from "lightweight-charts";

import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuideChartLibraryPage,
  GuideChartNotSupported,
} from "@/publish/guide/GuideChartLibraryPage";
import {
  AREA_SERIES,
  BAR_SERIES,
  CHART_AXIS_COLOR,
  CHART_DESCRIPTIONS,
  CHART_GRID_COLOR,
  LINE_SERIES,
  MONTHLY_TIME_DATA,
} from "@/publish/guide/chartLibraryData";

const CHART_OPTIONS: DeepPartial<ChartOptions> = {
  autoSize: true,
  layout: {
    background: { type: ColorType.Solid, color: "transparent" },
    textColor: CHART_AXIS_COLOR,
  },
  grid: {
    vertLines: { color: CHART_GRID_COLOR },
    horzLines: { color: CHART_GRID_COLOR },
  },
  localization: { locale: "ko-KR" },
};

type TimeSeriesChartProps = {
  label: string;
  /** 차트에 series를 추가합니다. */
  setup: (chart: IChartApi) => void;
};

/** createChart로 만들고 페이지를 떠나면 정리하는 공용 틀 */
function TimeSeriesChart({ label, setup }: TimeSeriesChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const chart = createChart(containerRef.current, CHART_OPTIONS);
    setup(chart);
    chart.timeScale().fitContent();

    // 페이지를 떠나면 차트(이벤트 리스너 포함)를 정리합니다.
    return () => chart.remove();
  }, [setup]);

  return <div ref={containerRef} className="h-70 w-full" role="img" aria-label={label} />;
}

const setupLineChart = (chart: IChartApi) => {
  LINE_SERIES.forEach((series) => {
    chart
      .addSeries(LineSeries, { color: series.color, lineWidth: 2, title: series.name })
      .setData(MONTHLY_TIME_DATA.map((item) => ({ time: item.time, value: item[series.key] })));
  });
};

const setupAreaChart = (chart: IChartApi) => {
  chart
    .addSeries(AreaSeries, {
      lineColor: AREA_SERIES.color,
      topColor: "rgba(166, 58, 192, 0.4)",
      bottomColor: "rgba(166, 58, 192, 0)",
      title: AREA_SERIES.name,
    })
    .setData(MONTHLY_TIME_DATA.map((item) => ({ time: item.time, value: item[AREA_SERIES.key] })));
};

const setupBarChart = (chart: IChartApi) => {
  chart
    .addSeries(HistogramSeries, { color: BAR_SERIES.color, title: BAR_SERIES.name })
    .setData(MONTHLY_TIME_DATA.map((item) => ({ time: item.time, value: item[BAR_SERIES.key] })));
};

function SampleChartLightweightChartsPage() {
  return (
    <GuideChartLibraryPage id="lightweightCharts">
      <GuideBox
        title="Line Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.line}</p>
            <p>React 컴포넌트가 없어서 useEffect에서 createChart로 만들고, cleanup에서 chart.remove()로 정리합니다. autoSize: true면 부모 크기를 따라갑니다. 드래그·두 손가락으로 이동·확대할 수 있습니다.</p>
          </>
        }
        code={`
import { createChart, LineSeries } from "lightweight-charts";

const containerRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  if (!containerRef.current) return;
  const chart = createChart(containerRef.current, { autoSize: true });
  chart.addSeries(LineSeries, { color: "#00997a", title: "Sales" }).setData([
    { time: "2026-01-01", value: 120 },
    { time: "2026-02-01", value: 98 },
    // ...
  ]);
  chart.timeScale().fitContent();
  return () => chart.remove();
}, []);

<div ref={containerRef} className="h-70 w-full" />
        `}
      >
        <TimeSeriesChart label="월별 Sales·Revenue 선 차트" setup={setupLineChart} />
      </GuideBox>

      <GuideBox
        title="Area Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.area}</p>
            <p>AreaSeries를 쓰고, topColor·bottomColor로 면적의 위아래 색을 정합니다.</p>
          </>
        }
        code={`
chart.addSeries(AreaSeries, {
  lineColor: "#a63ac0",
  topColor: "rgba(166, 58, 192, 0.4)",
  bottomColor: "rgba(166, 58, 192, 0)",
}).setData(revenueData);
        `}
      >
        <TimeSeriesChart label="월별 Revenue 면적 차트" setup={setupAreaChart} />
      </GuideBox>

      <GuideBox
        title="Bar Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.bar}</p>
            <p>막대는 HistogramSeries로 그립니다. 시간 축만 있어서 날짜별 막대만 되고, 항목별(카테고리) 막대는 그릴 수 없습니다.</p>
          </>
        }
        code={`
chart.addSeries(HistogramSeries, { color: "#00997a" }).setData(salesData);
        `}
      >
        <TimeSeriesChart label="월별 Sales 막대 차트" setup={setupBarChart} />
      </GuideBox>

      <GuideBox title="Pie Chart" description={CHART_DESCRIPTIONS.pie}>
        <GuideChartNotSupported reason="시간 축 차트(선·면적·캔들·막대)만 있어서 원형 차트가 없음." />
      </GuideBox>

      <GuideBox title="Radar Chart" description={CHART_DESCRIPTIONS.radar}>
        <GuideChartNotSupported reason="시간 축 차트(선·면적·캔들·막대)만 있어서 방사형 차트가 없음." />
      </GuideBox>
    </GuideChartLibraryPage>
  );
}

export default SampleChartLightweightChartsPage;
