import {
  arc,
  area,
  curveLinearClosed,
  curveMonotoneX,
  forceCenter,
  forceCollide,
  forceLink,
  forceManyBody,
  forceSimulation,
  hierarchy,
  line,
  lineRadial,
  max,
  pie,
  scaleBand,
  scaleLinear,
  scalePoint,
  treemap,
  type PieArcDatum,
  type SimulationLinkDatum,
  type SimulationNodeDatum,
} from "d3";

import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuideChartLibraryPage,
} from "@/publish/guide/GuideChartLibraryPage";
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
  NETWORK_DATA,
  PIE_DATA,
  RADAR_DATA,
  RADAR_SERIES,
  SPECIAL_CHART_DESCRIPTIONS,
  TREEMAP_DATA,
} from "@/publish/guide/chartLibraryData";

/*
 * viewBox 크기. SVG 높이를 다른 차트와 같게(h-70 = 280px) 고정하고,
 * 가로는 viewBox 비율대로 가운데에 둡니다.
 */
const WIDTH = 600;
const MARGIN = { top: 16, right: 16, bottom: 32, left: 48 };
const INNER_WIDTH = WIDTH - MARGIN.left - MARGIN.right;
const INNER_HEIGHT = CHART_HEIGHT - MARGIN.top - MARGIN.bottom;

type MonthlyItem = (typeof MONTHLY_DATA)[number];
type PieItem = (typeof PIE_DATA)[number];

const yMax = max(MONTHLY_DATA, (item) => item.revenue) ?? 0;
const yScale = scaleLinear().domain([0, yMax]).range([INNER_HEIGHT, 0]).nice();
const xPointScale = scalePoint<string>()
  .domain(MONTHLY_DATA.map((item) => item.month))
  .range([0, INNER_WIDTH])
  .padding(0.5);
const xBandScale = scaleBand<string>()
  .domain(MONTHLY_DATA.map((item) => item.month))
  .range([0, INNER_WIDTH])
  .padding(0.4);

/** 범례 (SVG 밖 HTML) */
function ChartLegend({ items }: { items: readonly { name: string; color: string }[] }) {
  return (
    <ul className="flex flex-wrap justify-center gap-4 text-sm text-font-g">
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

/** 가로·세로 축과 격자 (Line·Area·Bar 공용) */
function XYAxes({ xPositions }: { xPositions: { label: string; x: number }[] }) {
  return (
    <>
      {yScale.ticks(5).map((tick) => (
        <g key={tick} transform={`translate(0,${yScale(tick)})`}>
          <line x2={INNER_WIDTH} stroke={CHART_GRID_COLOR} />
          <text x={-8} dy="0.32em" textAnchor="end" fontSize={12} fill={CHART_AXIS_COLOR}>
            {tick}
          </text>
        </g>
      ))}
      {xPositions.map((item) => (
        <text
          key={item.label}
          x={item.x}
          y={INNER_HEIGHT + 20}
          textAnchor="middle"
          fontSize={12}
          fill={CHART_AXIS_COLOR}
        >
          {item.label}
        </text>
      ))}
    </>
  );
}

const pointXPositions = MONTHLY_DATA.map((item) => ({
  label: item.month,
  x: xPointScale(item.month) ?? 0,
}));

function MonthlyLineChart() {
  return (
    <div className="flex w-full flex-col gap-2">
      <svg className="h-70 w-full" viewBox={`0 0 ${WIDTH} ${CHART_HEIGHT}`} role="img" aria-label="월별 Sales·Revenue 선 차트">
        <g transform={`translate(${MARGIN.left},${MARGIN.top})`}>
          <XYAxes xPositions={pointXPositions} />
          {LINE_SERIES.map((series) => {
            const path = line<MonthlyItem>()
              .x((item) => xPointScale(item.month) ?? 0)
              .y((item) => yScale(item[series.key]))
              .curve(curveMonotoneX)(MONTHLY_DATA);
            return <path key={series.key} d={path ?? ""} fill="none" stroke={series.color} strokeWidth={2} />;
          })}
        </g>
      </svg>
      <ChartLegend items={LINE_SERIES} />
    </div>
  );
}

function MonthlyAreaChart() {
  const areaPath = area<MonthlyItem>()
    .x((item) => xPointScale(item.month) ?? 0)
    .y0(INNER_HEIGHT)
    .y1((item) => yScale(item[AREA_SERIES.key]))
    .curve(curveMonotoneX)(MONTHLY_DATA);
  const linePath = line<MonthlyItem>()
    .x((item) => xPointScale(item.month) ?? 0)
    .y((item) => yScale(item[AREA_SERIES.key]))
    .curve(curveMonotoneX)(MONTHLY_DATA);

  return (
    <div className="flex w-full flex-col gap-2">
      <svg className="h-70 w-full" viewBox={`0 0 ${WIDTH} ${CHART_HEIGHT}`} role="img" aria-label="월별 Revenue 면적 차트">
        <g transform={`translate(${MARGIN.left},${MARGIN.top})`}>
          <XYAxes xPositions={pointXPositions} />
          <path d={areaPath ?? ""} fill={AREA_SERIES.color} fillOpacity={0.2} />
          <path d={linePath ?? ""} fill="none" stroke={AREA_SERIES.color} strokeWidth={2} />
        </g>
      </svg>
      <ChartLegend items={[AREA_SERIES]} />
    </div>
  );
}

function MonthlyBarChart() {
  const bandXPositions = MONTHLY_DATA.map((item) => ({
    label: item.month,
    x: (xBandScale(item.month) ?? 0) + xBandScale.bandwidth() / 2,
  }));

  return (
    <div className="flex w-full flex-col gap-2">
      <svg className="h-70 w-full" viewBox={`0 0 ${WIDTH} ${CHART_HEIGHT}`} role="img" aria-label="월별 Sales 막대 차트">
        <g transform={`translate(${MARGIN.left},${MARGIN.top})`}>
          <XYAxes xPositions={bandXPositions} />
          {MONTHLY_DATA.map((item) => (
            <rect
              key={item.month}
              x={xBandScale(item.month)}
              y={yScale(item[BAR_SERIES.key])}
              width={xBandScale.bandwidth()}
              height={INNER_HEIGHT - yScale(item[BAR_SERIES.key])}
              rx={4}
              fill={BAR_SERIES.color}
            >
              <title>{`${item.month}: ${item[BAR_SERIES.key]}`}</title>
            </rect>
          ))}
        </g>
      </svg>
      <ChartLegend items={[BAR_SERIES]} />
    </div>
  );
}

const PIE_RADIUS = 110;
const pieArcs = pie<PieItem>()
  .value((item) => item.value)
  .sort(null)(PIE_DATA);
const arcPath = arc<PieArcDatum<PieItem>>().innerRadius(0).outerRadius(PIE_RADIUS);

function TrafficPieChart() {
  return (
    <div className="flex w-full flex-col gap-2">
      <svg
        className="h-70 w-full"
        viewBox={`${-WIDTH / 2} ${-CHART_HEIGHT / 2} ${WIDTH} ${CHART_HEIGHT}`}
        role="img"
        aria-label="유입 경로 비율 원형 차트"
      >
        {pieArcs.map((item, index) => (
          <path key={item.data.name} d={arcPath(item) ?? ""} fill={CHART_COLORS[index]}>
            <title>{`${item.data.name}: ${item.data.value}%`}</title>
          </path>
        ))}
      </svg>
      <ChartLegend
        items={PIE_DATA.map((item, index) => ({ name: `${item.name} ${item.value}%`, color: CHART_COLORS[index] }))}
      />
    </div>
  );
}

const RADAR_RADIUS = 120;
const radarAngle = (index: number) => (Math.PI * 2 * index) / RADAR_DATA.length;
const radarScale = scaleLinear().domain([0, 100]).range([0, RADAR_RADIUS]);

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
          <path
            key={level}
            d={
              lineRadial<number>()
                .angle((_, index) => radarAngle(index))
                .radius(radarScale(level))
                .curve(curveLinearClosed)(RADAR_DATA.map(() => level)) ?? ""
            }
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
          <path
            key={series.key}
            d={
              lineRadial<(typeof RADAR_DATA)[number]>()
                .angle((_, index) => radarAngle(index))
                .radius((item) => radarScale(item[series.key]))
                .curve(curveLinearClosed)(RADAR_DATA) ?? ""
            }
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

type TreemapNode = { name: string; value?: number; children?: TreemapNode[] };

/** treemap(): 계층 데이터의 값에 비례하도록 사각형 위치·크기를 계산합니다. */
const treemapRoot = treemap<TreemapNode>()
  .size([WIDTH, CHART_HEIGHT])
  .paddingInner(2)
  .paddingOuter(2)
  .round(true)(
  hierarchy<TreemapNode>(TREEMAP_DATA)
    .sum((item) => item.value ?? 0)
    .sort((a, b) => (b.value ?? 0) - (a.value ?? 0)),
);
const treemapGroups = treemapRoot.children?.map((item) => item.data.name) ?? [];

function ProductTreemapChart() {
  return (
    <div className="flex w-full flex-col gap-2">
      <svg className="h-70 w-full" viewBox={`0 0 ${WIDTH} ${CHART_HEIGHT}`} role="img" aria-label="상품군별 매출 트리맵">
        {treemapRoot.leaves().map((leaf) => {
          const groupIndex = treemapGroups.indexOf(leaf.parent?.data.name ?? "");
          const width = leaf.x1 - leaf.x0;
          const height = leaf.y1 - leaf.y0;
          return (
            <g key={leaf.data.name} transform={`translate(${leaf.x0},${leaf.y0})`}>
              <rect width={width} height={height} rx={4} fill={CHART_COLORS[groupIndex]}>
                <title>{`${leaf.parent?.data.name} > ${leaf.data.name}: ${leaf.value}`}</title>
              </rect>
              {width > 48 && height > 40 ? (
                <text x={8} y={20} fontSize={13} fontWeight={600} fill="#ffffff">
                  {leaf.data.name}
                  <tspan x={8} dy={18} fontWeight={400}>
                    {leaf.value}
                  </tspan>
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
      <ChartLegend items={treemapGroups.map((name, index) => ({ name, color: CHART_COLORS[index] }))} />
    </div>
  );
}

type NetworkNode = SimulationNodeDatum & (typeof NETWORK_DATA.nodes)[number];
type NetworkLink = SimulationLinkDatum<NetworkNode>;

/*
 * forceSimulation(): 점끼리 밀어내고(manyBody) 선으로 당기는(link) 힘을 계산해 자리를 잡습니다.
 * 화면에서 움직이는 애니메이션 대신, 미리 300번 계산한 최종 위치만 그립니다.
 */
const networkNodes: NetworkNode[] = NETWORK_DATA.nodes.map((item) => ({ ...item }));
const networkLinks: NetworkLink[] = NETWORK_DATA.links.map((item) => ({ ...item }));
forceSimulation(networkNodes)
  .force("link", forceLink<NetworkNode, NetworkLink>(networkLinks).id((item) => item.id).distance(70))
  .force("charge", forceManyBody().strength(-260))
  .force("collide", forceCollide(28))
  .force("center", forceCenter(0, 0))
  .stop()
  .tick(300);

/* 계산된 위치가 SVG 밖으로 나가지 않도록, 전체 범위를 그림 영역(글자 자리 여백 포함)에 맞춰 줄입니다. */
const NETWORK_PADDING = { x: 40, top: 16, bottom: 32 };
const networkXs = networkNodes.map((node) => node.x ?? 0);
const networkYs = networkNodes.map((node) => node.y ?? 0);
const networkCenterX = (Math.min(...networkXs) + Math.max(...networkXs)) / 2;
const networkCenterY = (Math.min(...networkYs) + Math.max(...networkYs)) / 2;
const networkFit = Math.min(
  1,
  (WIDTH - NETWORK_PADDING.x * 2) / (Math.max(...networkXs) - Math.min(...networkXs) || 1),
  (CHART_HEIGHT - NETWORK_PADDING.top - NETWORK_PADDING.bottom) /
    (Math.max(...networkYs) - Math.min(...networkYs) || 1),
);
const fitX = (value = 0) => (value - networkCenterX) * networkFit;
const fitY = (value = 0) => (value - networkCenterY) * networkFit + (NETWORK_PADDING.top - NETWORK_PADDING.bottom) / 2;

const NETWORK_GROUPS = ["메인", "상품", "가입", "마이", "고객센터"];

function ScreenNetworkChart() {
  return (
    <div className="flex w-full flex-col gap-2">
      <svg
        className="h-70 w-full"
        viewBox={`${-WIDTH / 2} ${-CHART_HEIGHT / 2} ${WIDTH} ${CHART_HEIGHT}`}
        role="img"
        aria-label="화면 사이 이동 관계 네트워크 그래프"
      >
        {networkLinks.map((link) => {
          const source = link.source as NetworkNode;
          const target = link.target as NetworkNode;
          return (
            <line
              key={`${source.id}-${target.id}`}
              x1={fitX(source.x)}
              y1={fitY(source.y)}
              x2={fitX(target.x)}
              y2={fitY(target.y)}
              stroke={CHART_AXIS_COLOR}
              strokeOpacity={0.6}
              strokeWidth={1.5}
            />
          );
        })}
        {networkNodes.map((node) => (
          <g key={node.id} transform={`translate(${fitX(node.x)},${fitY(node.y)})`}>
            <circle r={10} fill={CHART_COLORS[node.group]} />
            <text y={24} textAnchor="middle" fontSize={12} fill={CHART_AXIS_COLOR}>
              {node.id}
            </text>
          </g>
        ))}
      </svg>
      <ChartLegend items={NETWORK_GROUPS.map((name, index) => ({ name, color: CHART_COLORS[index] }))} />
    </div>
  );
}

function SampleChartD3Page() {
  return (
    <GuideChartLibraryPage id="d3">
      <GuideBox
        title="Line Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.line}</p>
            <p>React와 함께 쓸 때는 D3로 좌표만 계산하고(scale, line), 그리기는 JSX의 SVG로 합니다. D3가 DOM을 직접 바꾸게 하면 React와 충돌하기 쉽습니다.</p>
          </>
        }
        code={`
import { curveMonotoneX, line, scaleLinear, scalePoint } from "d3";

const xScale = scalePoint<string>().domain(["Jan", "Feb", "Mar", "Apr", "May", "Jun"]).range([0, innerWidth]).padding(0.5);
const yScale = scaleLinear().domain([0, 260]).range([innerHeight, 0]).nice();
const path = line<MonthlyItem>()
  .x((d) => xScale(d.month) ?? 0)
  .y((d) => yScale(d.sales))
  .curve(curveMonotoneX)(MONTHLY_DATA);

<svg viewBox="0 0 600 280" className="h-70 w-full">
  <path d={path ?? ""} fill="none" stroke="#00997a" strokeWidth={2} />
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
            <p>area()에 아래선(y0)과 위선(y1)을 주면 면적 path를 만듭니다.</p>
          </>
        }
        code={`
import { area } from "d3";

const areaPath = area<MonthlyItem>()
  .x((d) => xScale(d.month) ?? 0)
  .y0(innerHeight)
  .y1((d) => yScale(d.revenue))(MONTHLY_DATA);

<path d={areaPath ?? ""} fill="#a63ac0" fillOpacity={0.2} />
        `}
      >
        <MonthlyAreaChart />
      </GuideBox>

      <GuideBox
        title="Bar Chart"
        description={CHART_DESCRIPTIONS.bar}
        code={`
import { scaleBand } from "d3";

const xScale = scaleBand<string>().domain(["Jan", "Feb", "Mar", "Apr", "May", "Jun"]).range([0, innerWidth]).padding(0.4);

{MONTHLY_DATA.map((d) => (
  <rect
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
        description={
          <>
            <p>{CHART_DESCRIPTIONS.pie}</p>
            <p>pie()로 각 조각의 각도를 계산하고, arc()로 SVG path 문자열을 만듭니다.</p>
          </>
        }
        code={`
import { arc, pie } from "d3";

const arcs = pie<PieItem>().value((d) => d.value).sort(null)(PIE_DATA);
const arcPath = arc<PieArcDatum<PieItem>>().innerRadius(0).outerRadius(110);

<svg viewBox="-300 -140 600 280" className="h-70 w-full">
  {arcs.map((d, i) => <path key={d.data.name} d={arcPath(d) ?? ""} fill={CHART_COLORS[i]} />)}
</svg>
        `}
      >
        <TrafficPieChart />
      </GuideBox>

      <GuideBox
        title="Radar Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.radar}</p>
            <p>D3에는 Radar 차트가 따로 없어서, lineRadial()로 각도·반지름을 계산해 다각형을 직접 그립니다.</p>
          </>
        }
        code={`
import { curveLinearClosed, lineRadial, scaleLinear } from "d3";

const angle = (i: number) => (Math.PI * 2 * i) / RADAR_DATA.length;
const radius = scaleLinear().domain([0, 100]).range([0, 120]);
const path = lineRadial<RadarItem>()
  .angle((_, i) => angle(i))
  .radius((d) => radius(d.current))
  .curve(curveLinearClosed)(RADAR_DATA);

<svg viewBox="-300 -160 600 320" className="h-80 w-full">
  <path d={path ?? ""} fill="#00997a" fillOpacity={0.2} stroke="#00997a" />
</svg>
        `}
      >
        <QualityRadarChart />
      </GuideBox>

      <GuideBox
        title="Treemap"
        description={
          <>
            <p>{SPECIAL_CHART_DESCRIPTIONS.treemap}</p>
            <p>hierarchy()로 계층 데이터를 만들고 sum()으로 값을 더한 뒤, treemap()이 사각형 좌표(x0·y0·x1·y1)를 계산합니다. 배치 알고리즘을 직접 골라 쓸 수 있는 것이 D3의 장점입니다.</p>
          </>
        }
        code={`
import { hierarchy, treemap } from "d3";

const root = treemap<TreemapNode>().size([600, 280]).paddingInner(2)(
  hierarchy<TreemapNode>(TREEMAP_DATA).sum((d) => d.value ?? 0),
);

<svg viewBox="0 0 600 280" className="h-70 w-full">
  {root.leaves().map((leaf) => (
    <rect
      key={leaf.data.name}
      x={leaf.x0}
      y={leaf.y0}
      width={leaf.x1 - leaf.x0}
      height={leaf.y1 - leaf.y0}
      fill={colorOf(leaf.parent?.data.name)}
    />
  ))}
</svg>
        `}
      >
        <ProductTreemapChart />
      </GuideBox>

      <GuideBox
        title="Network Graph"
        description={
          <>
            <p>{SPECIAL_CHART_DESCRIPTIONS.network}</p>
            <p>forceSimulation()이 점끼리 밀어내고 선으로 당기는 힘을 계산해 자리를 잡습니다. 이 샘플은 tick(300)으로 최종 위치만 미리 계산해 그립니다.</p>
          </>
        }
        code={`
import { forceCenter, forceLink, forceManyBody, forceSimulation } from "d3";

const nodes = NETWORK_DATA.nodes.map((d) => ({ ...d }));
const links = NETWORK_DATA.links.map((d) => ({ ...d }));

forceSimulation(nodes)
  .force("link", forceLink(links).id((d) => d.id).distance(70))
  .force("charge", forceManyBody().strength(-260))
  .force("center", forceCenter(0, 0))
  .stop()
  .tick(300); // 애니메이션 없이 최종 위치만 계산

{links.map((l) => <line x1={l.source.x} y1={l.source.y} x2={l.target.x} y2={l.target.y} />)}
{nodes.map((n) => <circle cx={n.x} cy={n.y} r={10} />)}
        `}
      >
        <ScreenNetworkChart />
      </GuideBox>
    </GuideChartLibraryPage>
  );
}

export default SampleChartD3Page;
