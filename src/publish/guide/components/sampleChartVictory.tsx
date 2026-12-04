import {
  VictoryArea,
  VictoryAxis,
  VictoryBar,
  VictoryBoxPlot,
  VictoryChart,
  VictoryErrorBar,
  VictoryGroup,
  VictoryLegend,
  VictoryLine,
  VictoryPie,
  VictoryPolarAxis,
  VictoryTooltip,
  VictoryVoronoiContainer,
} from "victory";

import { GuideBox } from "@/publish/guide/GuideBox";
import { GuideChartLibraryPage } from "@/publish/guide/GuideChartLibraryPage";
import {
  AREA_SERIES,
  BAR_SERIES,
  BOX_DATA,
  CHART_AXIS_COLOR,
  CHART_COLORS,
  CHART_DESCRIPTIONS,
  CHART_GRID_COLOR,
  CHART_HEIGHT,
  CHART_RADAR_HEIGHT,
  ERROR_DATA,
  LINE_SERIES,
  MONTHLY_DATA,
  PIE_DATA,
  RADAR_DATA,
  RADAR_SERIES,
  SPECIAL_CHART_DESCRIPTIONS,
} from "@/publish/guide/chartLibraryData";

/*
 * Victory SVG는 기본으로 너비에 맞춰 비율대로 커져서 높이가 들쭉날쭉합니다.
 * 바깥 높이를 다른 차트와 같게 고정하고, SVG는 그 높이 안에 비율을 유지한 채 가운데에 둡니다.
 */
const CHART_FRAME = "h-70 w-full [&_svg]:h-full! [&>div]:h-full!";
const RADAR_FRAME = "h-80 w-full [&_svg]:h-full! [&>div]:h-full!";
const VIEW_WIDTH = 600;

const AXIS_STYLE = {
  axis: { stroke: CHART_GRID_COLOR },
  grid: { stroke: CHART_GRID_COLOR },
  tickLabels: { fill: CHART_AXIS_COLOR, fontSize: 12 },
};

const LEGEND_STYLE = { labels: { fill: CHART_AXIS_COLOR, fontSize: 12 } };
const PADDING = { top: 16, right: 24, bottom: 56, left: 48 };

function ChartLegend({ items }: { items: readonly { name: string; color: string }[] }) {
  return (
    <VictoryLegend
      x={VIEW_WIDTH / 2 - items.length * 48}
      y={CHART_HEIGHT - 24}
      orientation="horizontal"
      gutter={24}
      style={LEGEND_STYLE}
      data={items.map((item) => ({ name: item.name, symbol: { fill: item.color } }))}
    />
  );
}

/** 박스플롯: 원본 값 배열을 넣으면 Victory가 최솟값·사분위·중앙값·최댓값을 계산합니다. */
const boxPlotData = BOX_DATA.map((item) => ({ x: item.channel, y: item.values }));

function SampleChartVictoryPage() {
  return (
    <GuideChartLibraryPage id="victory">
      <GuideBox
        title="Line Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.line}</p>
            <p>VictoryChart 안에 축·선·범례 컴포넌트를 넣어 조립합니다. SVG가 기본으로 부모 너비에 맞춰 비율대로 늘어나므로, 높이를 맞추려면 바깥 크기를 정합니다.</p>
          </>
        }
        code={`
import { VictoryChart, VictoryLine, VictoryAxis } from "victory";

<VictoryChart width={600} height={280}>
  <VictoryAxis />
  <VictoryAxis dependentAxis />
  <VictoryLine data={MONTHLY_DATA} x="month" y="sales" style={{ data: { stroke: "#00997a" } }} />
  <VictoryLine data={MONTHLY_DATA} x="month" y="revenue" style={{ data: { stroke: "#2b7bd6" } }} />
</VictoryChart>
        `}
      >
        <div className={CHART_FRAME}>
          <VictoryChart
            width={VIEW_WIDTH}
            height={CHART_HEIGHT}
            padding={PADDING}
            containerComponent={
              <VictoryVoronoiContainer
                labels={({ datum }) => `${datum.month}: ${datum._y}`}
                labelComponent={<VictoryTooltip />}
              />
            }
          >
            <VictoryAxis style={AXIS_STYLE} />
            <VictoryAxis dependentAxis style={AXIS_STYLE} />
            {LINE_SERIES.map((series) => (
              <VictoryLine
                key={series.key}
                data={MONTHLY_DATA}
                x="month"
                y={series.key}
                interpolation="monotoneX"
                style={{ data: { stroke: series.color, strokeWidth: 2 } }}
              />
            ))}
            <ChartLegend items={LINE_SERIES} />
          </VictoryChart>
        </div>
      </GuideBox>

      <GuideBox
        title="Area Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.area}</p>
            <p>VictoryArea로 면적을 그리고, 위에 VictoryLine을 겹치면 테두리 선이 생깁니다.</p>
          </>
        }
        code={`
<VictoryChart width={600} height={280}>
  <VictoryArea data={MONTHLY_DATA} x="month" y="revenue" style={{ data: { fill: "#a63ac0", fillOpacity: 0.2 } }} />
</VictoryChart>
        `}
      >
        <div className={CHART_FRAME}>
          <VictoryChart width={VIEW_WIDTH} height={CHART_HEIGHT} padding={PADDING}>
            <VictoryAxis style={AXIS_STYLE} />
            <VictoryAxis dependentAxis style={AXIS_STYLE} />
            <VictoryArea
              data={MONTHLY_DATA}
              x="month"
              y={AREA_SERIES.key}
              interpolation="monotoneX"
              style={{ data: { fill: AREA_SERIES.color, fillOpacity: 0.2, stroke: AREA_SERIES.color, strokeWidth: 2 } }}
            />
            <ChartLegend items={[AREA_SERIES]} />
          </VictoryChart>
        </div>
      </GuideBox>

      <GuideBox
        title="Bar Chart"
        description={CHART_DESCRIPTIONS.bar}
        code={`
<VictoryChart width={600} height={280} domainPadding={32}>
  <VictoryAxis />
  <VictoryAxis dependentAxis />
  <VictoryBar data={MONTHLY_DATA} x="month" y="sales" style={{ data: { fill: "#00997a" } }} />
</VictoryChart>
        `}
      >
        <div className={CHART_FRAME}>
          <VictoryChart width={VIEW_WIDTH} height={CHART_HEIGHT} domainPadding={32} padding={PADDING}>
            <VictoryAxis style={AXIS_STYLE} />
            <VictoryAxis dependentAxis style={AXIS_STYLE} />
            <VictoryBar
              data={MONTHLY_DATA}
              x="month"
              y={BAR_SERIES.key}
              barRatio={0.6}
              cornerRadius={{ top: 4 }}
              style={{ data: { fill: BAR_SERIES.color } }}
            />
            <ChartLegend items={[BAR_SERIES]} />
          </VictoryChart>
        </div>
      </GuideBox>

      <GuideBox
        title="Pie Chart"
        description={CHART_DESCRIPTIONS.pie}
        code={`
<VictoryPie
  width={600}
  height={280}
  data={PIE_DATA}
  x="name"
  y="value"
  colorScale={CHART_COLORS}
/>
        `}
      >
        <div className={CHART_FRAME}>
          <VictoryPie
            width={VIEW_WIDTH}
            height={CHART_HEIGHT}
            radius={100}
            data={PIE_DATA}
            x="name"
            y="value"
            colorScale={CHART_COLORS}
            labels={({ datum }) => `${datum.name} ${datum.value}%`}
            style={{ labels: { fill: CHART_AXIS_COLOR, fontSize: 12 } }}
          />
        </div>
      </GuideBox>

      <GuideBox
        title="Radar Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.radar}</p>
            <p>VictoryChart에 polar를 주고 VictoryPolarAxis와 VictoryArea를 넣으면 방사형 차트가 됩니다.</p>
          </>
        }
        code={`
<VictoryChart polar width={600} height={320} domain={{ y: [0, 100] }}>
  <VictoryPolarAxis />
  <VictoryPolarAxis dependentAxis tickFormat={() => ""} />
  <VictoryGroup>
    <VictoryArea data={RADAR_DATA} x="subject" y="current" style={{ data: { fill: "#00997a", fillOpacity: 0.2 } }} />
    <VictoryArea data={RADAR_DATA} x="subject" y="target" style={{ data: { fill: "#2b7bd6", fillOpacity: 0.2 } }} />
  </VictoryGroup>
</VictoryChart>
        `}
      >
        <div className={RADAR_FRAME}>
          <VictoryChart
            polar
            width={VIEW_WIDTH}
            height={CHART_RADAR_HEIGHT}
            domain={{ y: [0, 100] }}
            // 맨 위 축 라벨이 기울어져 그려져서 위쪽 여백을 넉넉히 둡니다.
            padding={{ top: 56, right: 32, bottom: 56, left: 32 }}
          >
            <VictoryPolarAxis
              style={{
                axis: { stroke: CHART_GRID_COLOR },
                grid: { stroke: CHART_GRID_COLOR },
                tickLabels: { fill: CHART_AXIS_COLOR, fontSize: 12 },
              }}
            />
            <VictoryPolarAxis
              dependentAxis
              tickFormat={() => ""}
              style={{ axis: { stroke: "none" }, grid: { stroke: CHART_GRID_COLOR } }}
            />
            <VictoryGroup>
              {RADAR_SERIES.map((series) => (
                <VictoryArea
                  key={series.key}
                  data={RADAR_DATA}
                  x="subject"
                  y={series.key}
                  style={{ data: { fill: series.color, fillOpacity: 0.2, stroke: series.color, strokeWidth: 2 } }}
                />
              ))}
            </VictoryGroup>
            <VictoryLegend
              x={VIEW_WIDTH / 2 - RADAR_SERIES.length * 48}
              y={CHART_RADAR_HEIGHT - 24}
              orientation="horizontal"
              gutter={24}
              style={LEGEND_STYLE}
              data={RADAR_SERIES.map((series) => ({ name: series.name, symbol: { fill: series.color } }))}
            />
          </VictoryChart>
        </div>
      </GuideBox>

      <GuideBox
        title="Box Plot"
        description={
          <>
            <p>{SPECIAL_CHART_DESCRIPTIONS.boxPlot}</p>
            <p>VictoryBoxPlot에 항목마다 원본 값 배열을 y로 넣으면 사분위·중앙값을 자동으로 계산합니다. 통계 차트를 기본 부품으로 주는 것이 Victory의 특징입니다.</p>
          </>
        }
        code={`
import { VictoryBoxPlot, VictoryChart } from "victory";

<VictoryChart domainPadding={40}>
  <VictoryBoxPlot
    boxWidth={28}
    data={[
      { x: "전화", y: [4, 6, 7, 8, 9, 10, 12, 13, 15, 22] },
      { x: "채팅", y: [2, 3, 3, 4, 5, 6, 7, 8, 9, 14] },
      ...
    ]}
    style={{ q1: { fill: "#00997a" }, q3: { fill: "#2b7bd6" }, median: { stroke: "#ffffff" } }}
  />
</VictoryChart>
        `}
      >
        <div className={CHART_FRAME}>
          <VictoryChart width={VIEW_WIDTH} height={CHART_HEIGHT} domainPadding={{ x: 60 }} padding={PADDING}>
            <VictoryAxis style={AXIS_STYLE} />
            <VictoryAxis dependentAxis style={AXIS_STYLE} tickFormat={(value: number) => `${value}분`} />
            <VictoryBoxPlot
              data={boxPlotData}
              boxWidth={28}
              style={{
                q1: { fill: CHART_COLORS[0] },
                q3: { fill: CHART_COLORS[1] },
                median: { stroke: "#ffffff", strokeWidth: 2 },
                min: { stroke: CHART_AXIS_COLOR },
                max: { stroke: CHART_AXIS_COLOR },
                minLabels: { fill: CHART_AXIS_COLOR },
                maxLabels: { fill: CHART_AXIS_COLOR },
              }}
            />
            <ChartLegend
              items={[
                { name: "하위 50% (Q1~중앙값)", color: CHART_COLORS[0] },
                { name: "상위 50% (중앙값~Q3)", color: CHART_COLORS[1] },
              ]}
            />
          </VictoryChart>
        </div>
      </GuideBox>

      <GuideBox
        title="Error Bar Chart"
        description={
          <>
            <p>{SPECIAL_CHART_DESCRIPTIONS.errorBar}</p>
            <p>VictoryBar 위에 VictoryErrorBar를 겹쳐 그립니다. errorY에 ± 범위를 넣으면 위아래로 오차 선이 그려집니다.</p>
          </>
        }
        code={`
import { VictoryBar, VictoryChart, VictoryErrorBar } from "victory";

<VictoryChart domainPadding={40}>
  <VictoryBar data={ERROR_DATA} x="month" y="sales" style={{ data: { fill: "#00997a" } }} />
  <VictoryErrorBar data={ERROR_DATA} x="month" y="sales" errorY={(d) => d.error} borderWidth={8} />
</VictoryChart>
        `}
      >
        <div className={CHART_FRAME}>
          <VictoryChart width={VIEW_WIDTH} height={CHART_HEIGHT} domainPadding={{ x: 40 }} padding={PADDING}>
            <VictoryAxis style={AXIS_STYLE} />
            <VictoryAxis dependentAxis style={AXIS_STYLE} />
            <VictoryBar
              data={ERROR_DATA}
              x="month"
              y="sales"
              barRatio={0.6}
              cornerRadius={{ top: 4 }}
              style={{ data: { fill: BAR_SERIES.color, fillOpacity: 0.8 } }}
            />
            <VictoryErrorBar
              data={ERROR_DATA}
              x="month"
              y="sales"
              errorY={(datum: (typeof ERROR_DATA)[number]) => datum.error}
              borderWidth={8}
              style={{ data: { stroke: CHART_AXIS_COLOR, strokeWidth: 2 } }}
            />
            <ChartLegend items={[{ name: "Sales (± 오차)", color: BAR_SERIES.color }]} />
          </VictoryChart>
        </div>
      </GuideBox>
    </GuideChartLibraryPage>
  );
}

export default SampleChartVictoryPage;
