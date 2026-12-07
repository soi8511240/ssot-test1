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
import { useId, useLayoutEffect, useRef, useState, type FocusEvent, type MouseEvent } from "react";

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
  LONG_LABEL_DATA,
  MONTHLY_DATA,
  NETWORK_DATA,
  PIE_DATA,
  RADAR_DATA,
  RADAR_SERIES,
  REVENUE_TARGET,
  SALES_TARGET,
  SPECIAL_CHART_DESCRIPTIONS,
  TOOLTIP_MEMOS,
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

/* ---------- 1. 긴 x축 라벨 줄바꿈 ---------- */

const LABEL_FONT_SIZE = 12;
const LABEL_LINE_HEIGHT = 15;
const LABEL_MAX_LINES = 3;

let measureContext: CanvasRenderingContext2D | null = null;

/** 글자 폭을 canvas로 잽니다. (SVG viewBox 단위와 같은 px 기준) */
function measureTextWidth(text: string) {
  measureContext ??= document.createElement("canvas").getContext("2d");
  if (!measureContext) return text.length * LABEL_FONT_SIZE;
  measureContext.font = `${LABEL_FONT_SIZE}px ${getComputedStyle(document.body).fontFamily}`;
  return measureContext.measureText(text).width;
}

/**
 * 라벨을 maxWidth 안에 들어가게 여러 줄로 나눕니다.
 * - 띄어쓰기가 없어도 글자 단위로 자릅니다.
 * - maxLines를 넘으면 마지막 줄 끝을 "…"로 줄입니다.
 */
function wrapLabel(text: string, maxWidth: number, maxLines: number) {
  const lines: string[] = [];
  let current = "";
  for (const char of text) {
    const next = current + char;
    if (current && measureTextWidth(next) > maxWidth) {
      lines.push(current.trim());
      current = char.trim();
    } else {
      current = next;
    }
  }
  if (current.trim()) lines.push(current.trim());
  if (lines.length <= maxLines) return { lines, truncated: false };

  const kept = lines.slice(0, maxLines);
  let last = kept[maxLines - 1];
  while (last && measureTextWidth(`${last}…`) > maxWidth) last = last.slice(0, -1);
  kept[maxLines - 1] = `${last}…`;
  return { lines: kept, truncated: true };
}

function LongLabelBarChart() {
  const xScale = scaleBand<string>()
    .domain(LONG_LABEL_DATA.map((item) => item.label))
    .range([0, INNER_WIDTH])
    .padding(0.3);
  // 칸 폭 = 막대 폭 + 막대 사이 여백. 라벨은 칸 폭 안에서 나눕니다.
  const cellWidth = xScale.step() - 4;
  const wrapped = LONG_LABEL_DATA.map((item) => wrapLabel(item.label, cellWidth, LABEL_MAX_LINES));
  const lineCount = Math.max(...wrapped.map((item) => item.lines.length));
  // 줄 수만큼 아래 여백을 늘려서 라벨이 잘리지 않게 합니다.
  const bottom = 12 + lineCount * LABEL_LINE_HEIGHT;
  const innerHeight = CHART_HEIGHT - MARGIN.top - bottom;
  const yScale = scaleLinear()
    .domain([0, max(LONG_LABEL_DATA, (item) => item.value) ?? 0])
    .range([innerHeight, 0])
    .nice();

  return (
    <svg className="h-70 w-full" viewBox={`0 0 ${WIDTH} ${CHART_HEIGHT}`} role="img" aria-label="긴 기간 이름별 가입 건수 막대 차트">
      <g transform={`translate(${MARGIN.left},${MARGIN.top})`}>
        {yScale.ticks(4).map((tick) => (
          <g key={tick} transform={`translate(0,${yScale(tick)})`}>
            <line x2={INNER_WIDTH} stroke={CHART_GRID_COLOR} />
            <text x={-8} dy="0.32em" textAnchor="end" fontSize={LABEL_FONT_SIZE} fill={CHART_AXIS_COLOR}>
              {tick}
            </text>
          </g>
        ))}
        {LONG_LABEL_DATA.map((item, index) => {
          const x = xScale(item.label) ?? 0;
          const center = x + xScale.bandwidth() / 2;
          return (
            <g key={item.label}>
              <rect
                x={x}
                y={yScale(item.value)}
                width={xScale.bandwidth()}
                height={innerHeight - yScale(item.value)}
                rx={4}
                fill={CHART_COLORS[0]}
              >
                <title>{`${item.label}: ${item.value}`}</title>
              </rect>
              <text y={innerHeight + 18} textAnchor="middle" fontSize={LABEL_FONT_SIZE} fill={CHART_AXIS_COLOR}>
                {/* 줄인 라벨은 마우스를 올리면 전체 이름이 보이게 title을 둡니다. */}
                {wrapped[index].truncated ? <title>{item.label}</title> : null}
                {wrapped[index].lines.map((lineText, lineIndex) => (
                  <tspan key={lineText} x={center} dy={lineIndex === 0 ? 0 : LABEL_LINE_HEIGHT}>
                    {lineText}
                  </tspan>
                ))}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/* ---------- 2. 정보가 많고, 화면 끝에서 뒤집히는 툴팁 ---------- */

type ActivePoint = { index: number; x: number; y: number };

const TOOLTIP_OFFSET = 12;

const tooltipXScale = scaleBand<string>()
  .domain(MONTHLY_DATA.map((item) => item.month))
  .range([0, INNER_WIDTH]);

/** 툴팁 위치: 기본은 커서 오른쪽 아래, 넘치면 왼쪽·위로 뒤집고 마지막으로 영역 안으로 맞춥니다. */
function getTooltipPosition(point: ActivePoint, tooltip: HTMLElement, container: HTMLElement) {
  const width = tooltip.offsetWidth;
  const height = tooltip.offsetHeight;
  let left = point.x + TOOLTIP_OFFSET;
  let top = point.y + TOOLTIP_OFFSET;
  if (left + width > container.clientWidth) left = point.x - TOOLTIP_OFFSET - width;
  if (top + height > container.clientHeight) top = point.y - TOOLTIP_OFFSET - height;
  return {
    left: Math.max(0, Math.min(left, container.clientWidth - width)),
    top: Math.max(0, Math.min(top, container.clientHeight - height)),
  };
}

function formatDiff(value: number) {
  return value > 0 ? `+${value}` : `${value}`;
}

function RichTooltipChart() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<ActivePoint | null>(null);

  // 툴팁을 그린 뒤 실제 크기를 재서 위치를 정합니다. (내용이 길면 크기가 바뀌기 때문)
  useLayoutEffect(() => {
    const tooltip = tooltipRef.current;
    const container = containerRef.current;
    if (!active || !tooltip || !container) return;
    const { left, top } = getTooltipPosition(active, tooltip, container);
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
    tooltip.style.visibility = "visible";
  }, [active]);

  const toContainerPoint = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    return { x: clientX - (rect?.left ?? 0), y: clientY - (rect?.top ?? 0) };
  };

  const handleMouseMove = (index: number) => (event: MouseEvent<SVGRectElement>) => {
    setActive({ index, ...toContainerPoint(event.clientX, event.clientY) });
  };

  // 키보드로 이동하면 막대 칸의 위쪽 가운데를 기준으로 툴팁을 띄웁니다.
  const handleFocus = (index: number) => (event: FocusEvent<SVGRectElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setActive({ index, ...toContainerPoint(rect.left + rect.width / 2, rect.top + 24) });
  };

  const item = active ? MONTHLY_DATA[active.index] : null;
  const previous = active && active.index > 0 ? MONTHLY_DATA[active.index - 1] : null;

  return (
    <div ref={containerRef} className="relative flex w-full flex-col gap-2">
      <svg
        className="h-70 w-full"
        viewBox={`0 0 ${WIDTH} ${CHART_HEIGHT}`}
        role="group"
        aria-label="월별 Sales·Revenue 선 차트. 월별 칸으로 이동하면 자세한 정보가 나옵니다."
        onMouseLeave={() => setActive(null)}
      >
        <g transform={`translate(${MARGIN.left},${MARGIN.top})`}>
          <XYAxes xPositions={pointXPositions} />
          {active ? (
            <rect
              x={tooltipXScale(MONTHLY_DATA[active.index].month)}
              width={tooltipXScale.bandwidth()}
              height={INNER_HEIGHT}
              fill={CHART_AXIS_COLOR}
              fillOpacity={0.12}
            />
          ) : null}
          {LINE_SERIES.map((series) => {
            const path = line<MonthlyItem>()
              .x((point) => xPointScale(point.month) ?? 0)
              .y((point) => yScale(point[series.key]))
              .curve(curveMonotoneX)(MONTHLY_DATA);
            return <path key={series.key} d={path ?? ""} fill="none" stroke={series.color} strokeWidth={2} />;
          })}
          {active
            ? LINE_SERIES.map((series) => (
                <circle
                  key={series.key}
                  cx={xPointScale(MONTHLY_DATA[active.index].month)}
                  cy={yScale(MONTHLY_DATA[active.index][series.key])}
                  r={5}
                  fill={series.color}
                  stroke="#ffffff"
                  strokeWidth={2}
                />
              ))
            : null}
          {/* 월별 투명 칸: 마우스·키보드로 고르는 영역 */}
          {MONTHLY_DATA.map((point, index) => (
            <rect
              key={point.month}
              x={tooltipXScale(point.month)}
              width={tooltipXScale.bandwidth()}
              height={INNER_HEIGHT}
              fill="transparent"
              tabIndex={0}
              aria-label={`${point.month}: Sales ${point.sales}, Revenue ${point.revenue}. ${TOOLTIP_MEMOS[point.month]}`}
              onMouseMove={handleMouseMove(index)}
              onFocus={handleFocus(index)}
              onBlur={() => setActive(null)}
            />
          ))}
        </g>
      </svg>
      <ChartLegend items={LINE_SERIES} />

      {item ? (
        <div
          ref={tooltipRef}
          // 위치는 useLayoutEffect에서 크기를 잰 뒤 정합니다. 그 전에는 보이지 않게 둡니다.
          style={{ visibility: "hidden", left: 0, top: 0 }}
          className="pointer-events-none absolute z-10 flex max-w-56 flex-col gap-2 rounded-sm border bg-bg-subtle p-2 text-sm text-text-primary shadow-md"
          aria-hidden="true"
        >
          <p className="font-semibold">{item.month} 실적</p>
          <dl className="grid grid-cols-[auto_auto] gap-x-4">
            {LINE_SERIES.map((series) => (
              <div key={series.key} className="contents">
                <dt className="flex items-center gap-2">
                  <svg width="8" height="8" aria-hidden="true">
                    <circle cx="4" cy="4" r="4" fill={series.color} />
                  </svg>
                  {series.name}
                </dt>
                <dd className="text-right">{item[series.key]}</dd>
              </div>
            ))}
            <dt>전월 대비 Sales</dt>
            <dd className="text-right">{previous ? formatDiff(item.sales - previous.sales) : "-"}</dd>
            <dt>Revenue 달성률</dt>
            <dd className="text-right">{Math.round((item.revenue / REVENUE_TARGET) * 100)}%</dd>
          </dl>
          <p className="text-text-tertiary">{TOOLTIP_MEMOS[item.month]}</p>
        </div>
      ) : null}
    </div>
  );
}

/* ---------- 3. 디자인 시안에 맞춘 스타일 ---------- */

/** 위쪽 두 모서리만 둥근 막대 path */
function roundedTopBarPath(x: number, y: number, width: number, height: number, radius: number) {
  const r = Math.min(radius, width / 2, height);
  return `M${x},${y + height}V${y + r}Q${x},${y} ${x + r},${y}H${x + width - r}Q${x + width},${y} ${x + width},${y + r}V${y + height}Z`;
}

function DesignCustomBarChart() {
  // useId는 차트가 여러 개 있어도 그라데이션 id가 겹치지 않게 합니다. (url(#id)에 쓸 수 없는 글자는 뺌)
  const gradientId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const designYScale = scaleLinear().domain([0, 200]).range([INNER_HEIGHT, 0]);
  const designXScale = scaleBand<string>()
    .domain(MONTHLY_DATA.map((item) => item.month))
    .range([0, INNER_WIDTH])
    .padding(0.45);
  const bestMonth = MONTHLY_DATA.reduce((best, item) => (item.sales > best.sales ? item : best));
  const targetY = designYScale(SALES_TARGET);

  return (
    <svg className="h-70 w-full" viewBox={`0 0 ${WIDTH} ${CHART_HEIGHT}`} role="img" aria-label={`월별 Sales 막대 차트. 목표 ${SALES_TARGET}, 최고 ${bestMonth.month} ${bestMonth.sales}`}>
      <defs>
        <linearGradient id={`${gradientId}-normal`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={CHART_COLORS[1]} stopOpacity={0.9} />
          <stop offset="100%" stopColor={CHART_COLORS[1]} stopOpacity={0.25} />
        </linearGradient>
        <linearGradient id={`${gradientId}-best`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={CHART_COLORS[0]} />
          <stop offset="100%" stopColor={CHART_COLORS[0]} stopOpacity={0.5} />
        </linearGradient>
      </defs>
      <g transform={`translate(${MARGIN.left},${MARGIN.top})`}>
        {/* 축선 없이 점선 격자만 둡니다. */}
        {designYScale.ticks(4).map((tick) => (
          <g key={tick} transform={`translate(0,${designYScale(tick)})`}>
            <line x2={INNER_WIDTH} stroke={CHART_GRID_COLOR} strokeDasharray="2 4" />
            <text x={-8} dy="0.32em" textAnchor="end" fontSize={12} fill={CHART_AXIS_COLOR}>
              {tick}
            </text>
          </g>
        ))}
        {MONTHLY_DATA.map((item) => {
          const x = designXScale(item.month) ?? 0;
          const y = designYScale(item.sales);
          const isBest = item.month === bestMonth.month;
          return (
            <g key={item.month}>
              <path
                d={roundedTopBarPath(x, y, designXScale.bandwidth(), INNER_HEIGHT - y, 10)}
                fill={`url(#${gradientId}-${isBest ? "best" : "normal"})`}
              >
                <title>{`${item.month}: ${item.sales}`}</title>
              </path>
              <text
                x={x + designXScale.bandwidth() / 2}
                y={INNER_HEIGHT + 20}
                textAnchor="middle"
                fontSize={12}
                fontWeight={isBest ? 700 : 400}
                fill={isBest ? CHART_COLORS[0] : CHART_AXIS_COLOR}
              >
                {item.month}
              </text>
            </g>
          );
        })}
        {/* 목표선 + 왼쪽 끝 알약 모양 라벨 */}
        <line x2={INNER_WIDTH} y1={targetY} y2={targetY} stroke={CHART_COLORS[3]} strokeWidth={1.5} strokeDasharray="6 4" />
        <g transform={`translate(0,${targetY - 26})`}>
          <rect width={64} height={22} rx={11} fill={CHART_COLORS[3]} />
          <text x={32} y={14} textAnchor="middle" fontSize={11} fontWeight={600} fill="#ffffff">
            목표 {SALES_TARGET}
          </text>
        </g>
        {/* 최고값 강조 배지 (말풍선 꼬리 포함) */}
        {(() => {
          const centerX = (designXScale(bestMonth.month) ?? 0) + designXScale.bandwidth() / 2;
          const badgeY = designYScale(bestMonth.sales) - 34;
          return (
            <g transform={`translate(${centerX - 36},${badgeY})`}>
              <rect width={72} height={24} rx={6} fill={CHART_COLORS[0]} />
              <path d="M30,24 L36,30 L42,24 Z" fill={CHART_COLORS[0]} />
              <text x={36} y={16} textAnchor="middle" fontSize={12} fontWeight={700} fill="#ffffff">
                최고 {bestMonth.sales}
              </text>
            </g>
          );
        })()}
      </g>
    </svg>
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

      <GuideBox
        title="Long Label Wrap"
        description={
          <>
            <p>{SPECIAL_CHART_DESCRIPTIONS.longLabel}</p>
            <p>D3에는 자동 줄바꿈이 없어서, canvas로 글자 폭을 재며 칸 폭을 넘기 직전에 줄을 넘깁니다. 띄어쓰기가 없어도 글자 단위로 자르고, 3줄을 넘으면 "…"로 줄인 뒤 마우스를 올리면 전체 이름이 보입니다. 줄 수만큼 아래 여백도 늘립니다.</p>
          </>
        }
        code={`
function wrapLabel(text: string, maxWidth: number, maxLines: number) {
  const lines: string[] = [];
  let current = "";
  for (const char of text) {
    const next = current + char;
    if (current && measureTextWidth(next) > maxWidth) {
      lines.push(current.trim()); // 폭을 넘기 직전에 줄을 넘김
      current = char.trim();
    } else {
      current = next;
    }
  }
  if (current.trim()) lines.push(current.trim());
  if (lines.length <= maxLines) return { lines, truncated: false };
  // 최대 줄 수를 넘으면 마지막 줄을 "…"로 줄임
  ...
}

const wrapped = wrapLabel(label, xScale.step() - 4, 3);

<text y={innerHeight + 18} textAnchor="middle">
  {wrapped.truncated ? <title>{label}</title> : null}
  {wrapped.lines.map((line, i) => (
    <tspan key={line} x={center} dy={i === 0 ? 0 : 15}>{line}</tspan>
  ))}
</text>
        `}
      >
        <LongLabelBarChart />
      </GuideBox>

      <GuideBox
        title="Rich Tooltip"
        description={
          <>
            <p>{SPECIAL_CHART_DESCRIPTIONS.richTooltip}</p>
            <p>툴팁은 React로 만든 HTML 상자라 표·메모 등 무엇이든 넣을 수 있고, 크기는 내용에 맞춰 바뀝니다. 그린 뒤 실제 크기를 재서 오른쪽·아래가 넘치면 왼쪽·위로 뒤집습니다. 월별 칸은 Tab으로도 이동할 수 있습니다. (오른쪽 May·Jun에 마우스를 올려 보세요)</p>
          </>
        }
        code={`
function getTooltipPosition(point, tooltip, container) {
  const width = tooltip.offsetWidth;   // 내용에 따라 바뀌는 실제 크기
  const height = tooltip.offsetHeight;
  let left = point.x + 12;
  let top = point.y + 12;
  if (left + width > container.clientWidth) left = point.x - 12 - width; // 오른쪽이 넘치면 왼쪽으로
  if (top + height > container.clientHeight) top = point.y - 12 - height; // 아래가 넘치면 위로
  return { left: Math.max(0, left), top: Math.max(0, top) };
}

// 툴팁을 그린 뒤 크기를 재서 위치를 정합니다.
useLayoutEffect(() => {
  if (!active || !tooltipRef.current || !containerRef.current) return;
  const { left, top } = getTooltipPosition(active, tooltipRef.current, containerRef.current);
  tooltipRef.current.style.left = \`\${left}px\`;
  tooltipRef.current.style.top = \`\${top}px\`;
  tooltipRef.current.style.visibility = "visible";
}, [active]);

<div ref={containerRef} className="relative">
  <svg>... 월별 투명 칸 <rect tabIndex={0} onMouseMove={...} onFocus={...} /> ...</svg>
  {active ? <div ref={tooltipRef} className="absolute max-w-56 ...">...</div> : null}
</div>
        `}
      >
        <RichTooltipChart />
      </GuideBox>

      <GuideBox
        title="Design Custom"
        description={
          <>
            <p>{SPECIAL_CHART_DESCRIPTIONS.designCustom}</p>
            <p>막대는 위쪽 모서리만 둥근 path로 직접 그리고, linearGradient로 채웁니다. 축선 없이 점선 격자만 두고, 목표선 라벨과 최고값 말풍선 배지도 SVG 도형으로 만듭니다. 그라데이션 id는 useId로 만들어 겹치지 않게 합니다.</p>
          </>
        }
        code={`
function roundedTopBarPath(x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height);
  return \`M\${x},\${y + height}V\${y + r}Q\${x},\${y} \${x + r},\${y}H\${x + width - r}Q\${x + width},\${y} \${x + width},\${y + r}V\${y + height}Z\`;
}

const gradientId = useId().replace(/[^a-zA-Z0-9_-]/g, "");

<defs>
  <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stopColor="#2b7bd6" stopOpacity={0.9} />
    <stop offset="100%" stopColor="#2b7bd6" stopOpacity={0.25} />
  </linearGradient>
</defs>
<path d={roundedTopBarPath(x, y, barWidth, innerHeight - y, 10)} fill={\`url(#\${gradientId})\`} />
<line x2={innerWidth} y1={targetY} y2={targetY} strokeDasharray="6 4" /> {/* 목표선 */}
        `}
      >
        <DesignCustomBarChart />
      </GuideBox>
    </GuideChartLibraryPage>
  );
}

export default SampleChartD3Page;
