import { AxisBottom, AxisLeft } from "@visx/axis";
import { GridRows } from "@visx/grid";
import { Group } from "@visx/group";
import { scaleBand, scaleLinear, scalePoint } from "@visx/scale";
import { Arc, AreaClosed, Bar, LinePath, LineRadial, Pie, Stack } from "@visx/shape";
import { curveBasis, curveLinearClosed, curveMonotoneX } from "d3";
import type { ReactNode } from "react";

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
  GOAL_PROGRESS,
  LINE_SERIES,
  MONTHLY_DATA,
  PIE_DATA,
  RADAR_DATA,
  RADAR_SERIES,
  SPECIAL_CHART_DESCRIPTIONS,
  STREAM_DATA,
  STREAM_KEYS,
  STREAM_LABELS,
} from "@/publish/guide/chartLibraryData";

/*
 * viewBox 크기. SVG 높이를 다른 차트와 같게(h-70 = 280px) 고정하고,
 * 가로는 viewBox 비율대로 가운데에 둡니다.
 */
const WIDTH = 600;
const MARGIN = { top: 16, right: 16, bottom: 32, left: 48 };
const INNER_WIDTH = WIDTH - MARGIN.left - MARGIN.right;
const INNER_HEIGHT = CHART_HEIGHT - MARGIN.top - MARGIN.bottom;

const TICK_LABEL_PROPS = { fill: CHART_AXIS_COLOR, fontSize: 12 };

const months = MONTHLY_DATA.map((item) => item.month);

const xPointScale = scalePoint({ domain: months, range: [0, INNER_WIDTH], padding: 0.5 });
const xBandScale = scaleBand({ domain: months, range: [0, INNER_WIDTH], padding: 0.4 });
const yScale = scaleLinear({
  domain: [0, Math.max(...MONTHLY_DATA.map((item) => item.revenue))],
  range: [INNER_HEIGHT, 0],
  nice: true,
});

/** 범례 (visx는 범례를 기본으로 주지 않아 직접 만듭니다) */
function ChartLegend({ items }: { items: readonly { name: string; color: string }[] }) {
  return (
    <ul className="flex flex-wrap justify-center gap-4 text-sm text-text-tertiary">
      {items.map((item) => (
        <li key={item.name} className="flex items-center gap-2">
          <svg width="12" height="12" aria-hidden="true">
            <rect width="12" height="12" rx="2" fill={item.color} />
          </svg>
          {item.name}
        </li>
      ))}
    </ul>
  );
}

type XYFrameProps = {
  label: string;
  xScale: typeof xPointScale | typeof xBandScale;
  children: ReactNode;
};

/** 격자·축이 있는 SVG 틀 (Line·Area·Bar 공용) */
function XYFrame({ label, xScale, children }: XYFrameProps) {
  return (
    <svg className="h-70 w-full" viewBox={`0 0 ${WIDTH} ${CHART_HEIGHT}`} role="img" aria-label={label}>
      <Group left={MARGIN.left} top={MARGIN.top}>
        <GridRows scale={yScale} width={INNER_WIDTH} stroke={CHART_GRID_COLOR} />
        {children}
        <AxisLeft
          scale={yScale}
          stroke={CHART_GRID_COLOR}
          tickStroke={CHART_GRID_COLOR}
          tickLabelProps={TICK_LABEL_PROPS}
        />
        <AxisBottom
          top={INNER_HEIGHT}
          scale={xScale}
          stroke={CHART_GRID_COLOR}
          tickStroke={CHART_GRID_COLOR}
          tickLabelProps={TICK_LABEL_PROPS}
        />
      </Group>
    </svg>
  );
}

function MonthlyLineChart() {
  return (
    <div className="flex w-full flex-col gap-2">
      <XYFrame label="월별 Sales·Revenue 선 차트" xScale={xPointScale}>
        {LINE_SERIES.map((series) => (
          <LinePath
            key={series.key}
            data={MONTHLY_DATA}
            x={(item) => xPointScale(item.month) ?? 0}
            y={(item) => yScale(item[series.key])}
            stroke={series.color}
            strokeWidth={2}
            curve={curveMonotoneX}
          />
        ))}
      </XYFrame>
      <ChartLegend items={LINE_SERIES} />
    </div>
  );
}

function MonthlyAreaChart() {
  return (
    <div className="flex w-full flex-col gap-2">
      <XYFrame label="월별 Revenue 면적 차트" xScale={xPointScale}>
        <AreaClosed
          data={MONTHLY_DATA}
          x={(item) => xPointScale(item.month) ?? 0}
          y={(item) => yScale(item[AREA_SERIES.key])}
          yScale={yScale}
          fill={AREA_SERIES.color}
          fillOpacity={0.2}
          curve={curveMonotoneX}
        />
        <LinePath
          data={MONTHLY_DATA}
          x={(item) => xPointScale(item.month) ?? 0}
          y={(item) => yScale(item[AREA_SERIES.key])}
          stroke={AREA_SERIES.color}
          strokeWidth={2}
          curve={curveMonotoneX}
        />
      </XYFrame>
      <ChartLegend items={[AREA_SERIES]} />
    </div>
  );
}

function MonthlyBarChart() {
  return (
    <div className="flex w-full flex-col gap-2">
      <XYFrame label="월별 Sales 막대 차트" xScale={xBandScale}>
        {MONTHLY_DATA.map((item) => (
          <Bar
            key={item.month}
            x={xBandScale(item.month)}
            y={yScale(item[BAR_SERIES.key])}
            width={xBandScale.bandwidth()}
            height={INNER_HEIGHT - yScale(item[BAR_SERIES.key])}
            rx={4}
            fill={BAR_SERIES.color}
          />
        ))}
      </XYFrame>
      <ChartLegend items={[BAR_SERIES]} />
    </div>
  );
}

function TrafficPieChart() {
  return (
    <div className="flex w-full flex-col gap-2">
      <svg
        className="h-70 w-full"
        viewBox={`${-WIDTH / 2} ${-CHART_HEIGHT / 2} ${WIDTH} ${CHART_HEIGHT}`}
        role="img"
        aria-label="유입 경로 비율 원형 차트"
      >
        <Pie data={PIE_DATA} pieValue={(item) => item.value} pieSort={null} outerRadius={110}>
          {(pie) =>
            pie.arcs.map((item, index) => (
              <path key={item.data.name} d={pie.path(item) ?? ""} fill={CHART_COLORS[index]} />
            ))
          }
        </Pie>
      </svg>
      <ChartLegend
        items={PIE_DATA.map((item, index) => ({ name: `${item.name} ${item.value}%`, color: CHART_COLORS[index] }))}
      />
    </div>
  );
}

const RADAR_RADIUS = 120;
const radarAngle = (index: number) => (Math.PI * 2 * index) / RADAR_DATA.length;
const radarScale = scaleLinear({ domain: [0, 100], range: [0, RADAR_RADIUS] });

function QualityRadarChart() {
  return (
    <div className="flex w-full flex-col gap-2">
      <svg
        className="h-80 w-full"
        viewBox={`${-WIDTH / 2} ${-CHART_RADAR_HEIGHT / 2} ${WIDTH} ${CHART_RADAR_HEIGHT}`}
        role="img"
        aria-label="품질 지표 방사형 차트"
      >
        {[25, 50, 75, 100].map((level) => (
          <LineRadial
            key={level}
            data={RADAR_DATA}
            angle={(_, index) => radarAngle(index)}
            radius={radarScale(level)}
            curve={curveLinearClosed}
            fill="none"
            stroke={CHART_GRID_COLOR}
          />
        ))}
        {RADAR_DATA.map((item, index) => {
          const angle = radarAngle(index) - Math.PI / 2;
          const labelRadius = RADAR_RADIUS + 18;
          return (
            <g key={item.subject}>
              <line
                x2={Math.cos(angle) * RADAR_RADIUS}
                y2={Math.sin(angle) * RADAR_RADIUS}
                stroke={CHART_GRID_COLOR}
              />
              <text
                x={Math.cos(angle) * labelRadius}
                y={Math.sin(angle) * labelRadius}
                dy="0.32em"
                textAnchor="middle"
                fontSize={12}
                fill={CHART_AXIS_COLOR}
              >
                {item.subject}
              </text>
            </g>
          );
        })}
        {RADAR_SERIES.map((series) => (
          <LineRadial
            key={series.key}
            data={RADAR_DATA}
            angle={(_, index) => radarAngle(index)}
            radius={(item) => radarScale(item[series.key])}
            curve={curveLinearClosed}
            fill={series.color}
            fillOpacity={0.2}
            stroke={series.color}
            strokeWidth={2}
          />
        ))}
      </svg>
      <ChartLegend items={RADAR_SERIES} />
    </div>
  );
}

type StreamItem = (typeof STREAM_DATA)[number];

/* offset="silhouette": 0을 가운데 두고 위아래로 쌓아서, 전체 합의 절반이 위아래 끝이 됩니다. */
const streamHalfMax =
  Math.max(...STREAM_DATA.map((item) => STREAM_KEYS.reduce((sum, key) => sum + item[key], 0))) / 2;
const streamYScale = scaleLinear({
  domain: [-streamHalfMax, streamHalfMax],
  range: [INNER_HEIGHT, 0],
  nice: true,
});

function TrafficStreamgraph() {
  return (
    <div className="flex w-full flex-col gap-2">
      <svg className="h-70 w-full" viewBox={`0 0 ${WIDTH} ${CHART_HEIGHT}`} role="img" aria-label="월별 유입 경로 스트림그래프">
        <Group left={MARGIN.left} top={MARGIN.top}>
          <Stack<StreamItem, (typeof STREAM_KEYS)[number]>
            data={STREAM_DATA}
            keys={[...STREAM_KEYS]}
            offset="silhouette"
            curve={curveBasis}
            x={(item) => xPointScale(item.data.month) ?? 0}
            y0={(item) => streamYScale(item[0])}
            y1={(item) => streamYScale(item[1])}
          >
            {({ stacks, path }) =>
              stacks.map((stack, index) => (
                <path key={stack.key} d={path(stack) ?? ""} fill={CHART_COLORS[index]} fillOpacity={0.85}>
                  <title>{STREAM_LABELS[stack.key]}</title>
                </path>
              ))
            }
          </Stack>
          <AxisBottom
            top={INNER_HEIGHT}
            scale={xPointScale}
            stroke={CHART_GRID_COLOR}
            tickStroke={CHART_GRID_COLOR}
            tickLabelProps={TICK_LABEL_PROPS}
          />
        </Group>
      </svg>
      <ChartLegend items={STREAM_KEYS.map((key, index) => ({ name: STREAM_LABELS[key], color: CHART_COLORS[index] }))} />
    </div>
  );
}

const RING_RADIUS = 110;
const RING_THICKNESS = 22;

function GoalProgressRing() {
  const endAngle = (Math.PI * 2 * GOAL_PROGRESS.value) / 100;
  return (
    <svg
      className="h-70 w-full"
      viewBox={`${-WIDTH / 2} ${-CHART_HEIGHT / 2} ${WIDTH} ${CHART_HEIGHT}`}
      role="img"
      aria-label={`${GOAL_PROGRESS.name} ${GOAL_PROGRESS.value}%`}
    >
      <Arc
        innerRadius={RING_RADIUS - RING_THICKNESS}
        outerRadius={RING_RADIUS}
        startAngle={0}
        endAngle={Math.PI * 2}
        fill={CHART_GRID_COLOR}
      />
      <Arc
        innerRadius={RING_RADIUS - RING_THICKNESS}
        outerRadius={RING_RADIUS}
        startAngle={0}
        endAngle={endAngle}
        cornerRadius={RING_THICKNESS / 2}
        fill={CHART_COLORS[0]}
      />
      <text textAnchor="middle" y={4} fontSize={36} fontWeight={700} fill={CHART_COLORS[0]}>
        {GOAL_PROGRESS.value}%
      </text>
      <text textAnchor="middle" y={30} fontSize={13} fill={CHART_AXIS_COLOR}>
        {GOAL_PROGRESS.name}
      </text>
    </svg>
  );
}

function SampleChartVisxPage() {
  return (
    <GuideChartLibraryPage id="visx">
      <GuideBox
        title="Line Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.line}</p>
            <p>scale(값 → 좌표)을 만들고 LinePath·Axis·GridRows 부품을 SVG 안에 직접 배치합니다. 범례·툴팁은 기본 제공되지 않아 필요하면 만듭니다.</p>
          </>
        }
        code={`
import { scalePoint, scaleLinear } from "@visx/scale";
import { LinePath } from "@visx/shape";
import { AxisBottom, AxisLeft } from "@visx/axis";
import { Group } from "@visx/group";

const xScale = scalePoint({ domain: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], range: [0, innerWidth], padding: 0.5 });
const yScale = scaleLinear({ domain: [0, 260], range: [innerHeight, 0], nice: true });

<svg viewBox="0 0 600 280" className="h-70 w-full">
  <Group left={48} top={16}>
    <LinePath data={MONTHLY_DATA} x={(d) => xScale(d.month)} y={(d) => yScale(d.sales)} stroke="#00997a" />
    <AxisLeft scale={yScale} />
    <AxisBottom top={innerHeight} scale={xScale} />
  </Group>
</svg>
        `}
      >
        <MonthlyLineChart />
      </GuideBox>

      <GuideBox
        title="Area Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.area}</p>
            <p>AreaClosed에 yScale을 넘기면 아래쪽을 0선까지 채운 면적을 그립니다.</p>
          </>
        }
        code={`
import { AreaClosed } from "@visx/shape";

<AreaClosed
  data={MONTHLY_DATA}
  x={(d) => xScale(d.month)}
  y={(d) => yScale(d.revenue)}
  yScale={yScale}
  fill="#a63ac0"
  fillOpacity={0.2}
/>
        `}
      >
        <MonthlyAreaChart />
      </GuideBox>

      <GuideBox
        title="Bar Chart"
        description={CHART_DESCRIPTIONS.bar}
        code={`
import { scaleBand } from "@visx/scale";
import { Bar } from "@visx/shape";

const xScale = scaleBand({ domain: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], range: [0, innerWidth], padding: 0.4 });

{MONTHLY_DATA.map((d) => (
  <Bar
    key={d.month}
    x={xScale(d.month)}
    y={yScale(d.sales)}
    width={xScale.bandwidth()}
    height={innerHeight - yScale(d.sales)}
    fill="#00997a"
  />
))}
        `}
      >
        <MonthlyBarChart />
      </GuideBox>

      <GuideBox
        title="Pie Chart"
        description={CHART_DESCRIPTIONS.pie}
        code={`
import { Pie } from "@visx/shape";

<Pie data={PIE_DATA} pieValue={(d) => d.value} outerRadius={110}>
  {(pie) => pie.arcs.map((arc, i) => <path key={arc.data.name} d={pie.path(arc) ?? ""} fill={CHART_COLORS[i]} />)}
</Pie>
        `}
      >
        <TrafficPieChart />
      </GuideBox>

      <GuideBox
        title="Radar Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.radar}</p>
            <p>visx에는 Radar 완성 차트가 없어서, LineRadial로 각도·반지름을 정해 다각형을 그립니다.</p>
          </>
        }
        code={`
import { LineRadial } from "@visx/shape";
import { curveLinearClosed } from "d3";

<LineRadial
  data={RADAR_DATA}
  angle={(_, i) => (Math.PI * 2 * i) / RADAR_DATA.length}
  radius={(d) => radiusScale(d.current)}
  curve={curveLinearClosed}
  fill="#00997a"
  fillOpacity={0.2}
  stroke="#00997a"
/>
        `}
      >
        <QualityRadarChart />
      </GuideBox>

      <GuideBox
        title="Streamgraph"
        description={
          <>
            <p>{SPECIAL_CHART_DESCRIPTIONS.streamgraph}</p>
            <p>Stack에 offset="silhouette"를 주면 0을 가운데 두고 위아래로 쌓습니다. 쌓는 방식(offset)과 곡선(curve)을 부품 단위로 바꿀 수 있는 것이 visx의 장점입니다.</p>
          </>
        }
        code={`
import { Stack } from "@visx/shape";
import { curveBasis } from "d3";

const yScale = scaleLinear({ domain: [-70, 70], range: [innerHeight, 0] });

<Stack
  data={STREAM_DATA}
  keys={["search", "ad", "direct", "social"]}
  offset="silhouette"
  curve={curveBasis}
  x={(d) => xScale(d.data.month)}
  y0={(d) => yScale(d[0])}
  y1={(d) => yScale(d[1])}
>
  {({ stacks, path }) =>
    stacks.map((stack, i) => <path key={stack.key} d={path(stack) ?? ""} fill={CHART_COLORS[i]} />)
  }
</Stack>
        `}
      >
        <TrafficStreamgraph />
      </GuideBox>

      <GuideBox
        title="Progress Ring"
        description={
          <>
            <p>{SPECIAL_CHART_DESCRIPTIONS.progressRing}</p>
            <p>Arc 두 개(배경 고리, 진행 고리)를 겹치고 가운데에 글자를 넣습니다. 완성 차트가 아니라 부품이라 시안 모양(두께·끝 모양·글자 위치)을 그대로 맞출 수 있습니다.</p>
          </>
        }
        code={`
import { Arc } from "@visx/shape";

<svg viewBox="-300 -140 600 280" className="h-70 w-full" role="img" aria-label="목표 달성률 72%">
  <Arc innerRadius={88} outerRadius={110} startAngle={0} endAngle={Math.PI * 2} fill={gridColor} />
  <Arc innerRadius={88} outerRadius={110} startAngle={0} endAngle={Math.PI * 2 * 0.72} cornerRadius={11} fill="#00997a" />
  <text textAnchor="middle">72%</text>
</svg>
        `}
      >
        <GoalProgressRing />
      </GuideBox>
    </GuideChartLibraryPage>
  );
}

export default SampleChartVisxPage;
