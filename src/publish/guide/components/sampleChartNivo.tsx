import { ResponsiveBar } from "@nivo/bar";
import { patternDotsDef, patternLinesDef } from "@nivo/core";
import { ResponsiveLine } from "@nivo/line";
import { ResponsivePie } from "@nivo/pie";

import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuideChartLibraryPage,
  GuideChartNotSupported,
} from "@/publish/guide/GuideChartLibraryPage";
import {
  AREA_SERIES,
  BAR_SERIES,
  CHART_AXIS_COLOR,
  CHART_COLORS,
  CHART_DESCRIPTIONS,
  CHART_GRID_COLOR,
  DIVERGING_DATA,
  LINE_SERIES,
  MONTHLY_DATA,
  PIE_DATA,
  SPECIAL_CHART_DESCRIPTIONS,
} from "@/publish/guide/chartLibraryData";

/** 글자·선 색을 한 곳에서 정합니다 (라이트·다크 모두에서 읽히는 회색) */
const NIVO_THEME = {
  text: { fill: CHART_AXIS_COLOR },
  grid: { line: { stroke: CHART_GRID_COLOR } },
  axis: { domain: { line: { stroke: CHART_GRID_COLOR } } },
  tooltip: { container: { color: "#1f2533" } },
};

const MARGIN = { top: 16, right: 16, bottom: 56, left: 48 };

const LEGENDS = [
  {
    anchor: "bottom" as const,
    direction: "row" as const,
    translateY: 52,
    itemWidth: 88,
    itemHeight: 16,
    symbolSize: 12,
  },
];

const lineData = LINE_SERIES.map((series) => ({
  id: series.name,
  data: MONTHLY_DATA.map((item) => ({ x: item.month, y: item[series.key] })),
}));

const areaData = [
  {
    id: AREA_SERIES.name,
    data: MONTHLY_DATA.map((item) => ({ x: item.month, y: item[AREA_SERIES.key] })),
  },
];

const pieData = PIE_DATA.map((item) => ({
  id: item.name,
  label: item.name,
  value: item.value,
}));

/*
 * 무늬 채우기: defs에 무늬를 정의하고 fill에서 어떤 막대에 쓸지 고릅니다.
 * 색을 구분하기 어려운 사용자도 무늬로 Sales(빗금)·Revenue(점)를 구분할 수 있습니다.
 */
const PATTERN_DEFS = [
  patternLinesDef("lines", {
    background: LINE_SERIES[0].color,
    color: "rgba(255, 255, 255, 0.5)",
    rotation: -45,
    lineWidth: 4,
    spacing: 8,
  }),
  patternDotsDef("dots", {
    background: LINE_SERIES[1].color,
    color: "rgba(255, 255, 255, 0.5)",
    size: 4,
    padding: 2,
    stagger: true,
  }),
];

const PATTERN_FILL = [
  { match: { id: LINE_SERIES[0].key }, id: "lines" },
  { match: { id: LINE_SERIES[1].key }, id: "dots" },
];

const DIVERGING_SERIES = [
  { key: "join", name: "신규 가입", color: CHART_COLORS[0] },
  { key: "leave", name: "해지", color: CHART_COLORS[3] },
] as const;

function SampleChartNivoPage() {
  return (
    <GuideChartLibraryPage id="nivo">
      <GuideBox
        title="Line Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.line}</p>
            <p>Responsive* 컴포넌트는 부모 크기를 따라가므로 부모에 높이를 줍니다. theme 객체 하나로 글자·격자 색을 바꿉니다.</p>
          </>
        }
        code={`
import { ResponsiveLine } from "@nivo/line";

<div className="h-70">
  <ResponsiveLine
    data={[
      { id: "Sales", data: [{ x: "Jan", y: 120 }, { x: "Feb", y: 98 } /* ... */] },
      { id: "Revenue", data: [{ x: "Jan", y: 180 }, { x: "Feb", y: 150 } /* ... */] },
    ]}
    colors={["#00997a", "#2b7bd6"]}
    curve="monotoneX"
    useMesh
    theme={NIVO_THEME}
  />
</div>
        `}
      >
        <div className="h-70 w-full">
          <ResponsiveLine
            data={lineData}
            colors={LINE_SERIES.map((series) => series.color)}
            curve="monotoneX"
            margin={MARGIN}
            pointSize={8}
            useMesh
            theme={NIVO_THEME}
            legends={LEGENDS}
          />
        </div>
      </GuideBox>

      <GuideBox
        title="Area Chart"
        description={
          <>
            <p>{CHART_DESCRIPTIONS.area}</p>
            <p>ResponsiveLine에 enableArea를 주면 면적 차트가 됩니다.</p>
          </>
        }
        code={`
<ResponsiveLine
  data={[{ id: "Revenue", data: [{ x: "Jan", y: 180 } /* ... */] }]}
  colors={["#a63ac0"]}
  enableArea
  areaOpacity={0.2}
/>
        `}
      >
        <div className="h-70 w-full">
          <ResponsiveLine
            data={areaData}
            colors={[AREA_SERIES.color]}
            curve="monotoneX"
            enableArea
            areaOpacity={0.2}
            margin={MARGIN}
            pointSize={8}
            useMesh
            theme={NIVO_THEME}
            legends={LEGENDS}
          />
        </div>
      </GuideBox>

      <GuideBox
        title="Bar Chart"
        description={CHART_DESCRIPTIONS.bar}
        code={`
import { ResponsiveBar } from "@nivo/bar";

<ResponsiveBar
  data={MONTHLY_DATA}
  keys={["sales"]}
  indexBy="month"
  colors={["#00997a"]}
  borderRadius={4}
/>
        `}
      >
        <div className="h-70 w-full">
          <ResponsiveBar
            data={MONTHLY_DATA}
            keys={[BAR_SERIES.key]}
            indexBy="month"
            colors={[BAR_SERIES.color]}
            borderRadius={4}
            padding={0.4}
            margin={MARGIN}
            enableLabel={false}
            theme={NIVO_THEME}
            legends={[
              {
                dataFrom: "keys",
                data: [{ id: BAR_SERIES.key, label: BAR_SERIES.name, color: BAR_SERIES.color }],
                anchor: "bottom",
                direction: "row",
                translateY: 52,
                itemWidth: 88,
                itemHeight: 16,
                symbolSize: 12,
              },
            ]}
          />
        </div>
      </GuideBox>

      <GuideBox
        title="Pie Chart"
        description={CHART_DESCRIPTIONS.pie}
        code={`
import { ResponsivePie } from "@nivo/pie";

<ResponsivePie
  data={[{ id: "검색", label: "검색", value: 36 } /* ... */]}
  colors={CHART_COLORS}
/>
        `}
      >
        <div className="h-70 w-full">
          <ResponsivePie
            data={pieData}
            colors={CHART_COLORS}
            padAngle={1}
            cornerRadius={2}
            margin={{ top: 24, right: 80, bottom: 24, left: 80 }}
            arcLinkLabelsColor={{ from: "color" }}
            arcLinkLabelsTextColor={CHART_AXIS_COLOR}
            arcLabelsTextColor="#ffffff"
            theme={NIVO_THEME}
          />
        </div>
      </GuideBox>

      <GuideBox
        title="Radar Chart"
        description={CHART_DESCRIPTIONS.radar}
      >
        <GuideChartNotSupported reason="Radar는 @nivo/radar 패키지를 따로 설치해야 해서 이 샘플에서는 뺌." />
      </GuideBox>

      <GuideBox
        title="Pattern Bar Chart"
        description={
          <>
            <p>{SPECIAL_CHART_DESCRIPTIONS.patternBar}</p>
            <p>@nivo/core의 patternLinesDef·patternDotsDef로 무늬를 정의해 defs에 넣고, fill에서 시리즈별로 고릅니다. 색만으로 정보를 구분하지 않아 접근성에 유리합니다.</p>
          </>
        }
        code={`
import { ResponsiveBar } from "@nivo/bar";
import { patternDotsDef, patternLinesDef } from "@nivo/core";

<ResponsiveBar
  data={MONTHLY_DATA}
  keys={["sales", "revenue"]}
  indexBy="month"
  groupMode="grouped"
  colors={["#00997a", "#2b7bd6"]}
  defs={[
    patternLinesDef("lines", { background: "#00997a", color: "rgba(255, 255, 255, 0.5)", rotation: -45 }),
    patternDotsDef("dots", { background: "#2b7bd6", color: "rgba(255, 255, 255, 0.5)" }),
  ]}
  fill={[
    { match: { id: "sales" }, id: "lines" },
    { match: { id: "revenue" }, id: "dots" },
  ]}
/>
        `}
      >
        <div className="h-70 w-full">
          <ResponsiveBar
            data={MONTHLY_DATA}
            keys={LINE_SERIES.map((series) => series.key)}
            indexBy="month"
            groupMode="grouped"
            colors={LINE_SERIES.map((series) => series.color)}
            defs={PATTERN_DEFS}
            fill={PATTERN_FILL}
            borderRadius={4}
            padding={0.3}
            innerPadding={2}
            margin={MARGIN}
            enableLabel={false}
            theme={NIVO_THEME}
            legends={[
              {
                dataFrom: "keys",
                data: LINE_SERIES.map((series, index) => ({
                  id: series.key,
                  label: series.name,
                  color: series.color,
                  fill: `url(#${PATTERN_FILL[index].id})`,
                })),
                anchor: "bottom",
                direction: "row",
                translateY: 52,
                itemWidth: 88,
                itemHeight: 16,
                symbolSize: 12,
              },
            ]}
          />
        </div>
      </GuideBox>

      <GuideBox
        title="Diverging Bar Chart"
        description={
          <>
            <p>{SPECIAL_CHART_DESCRIPTIONS.divergingBar}</p>
            <p>음수 값을 넣으면 0 아래로 막대가 그려집니다. markers로 0 기준선을 강조하고, valueFormat으로 툴팁에서는 부호 없이 보여 줍니다.</p>
          </>
        }
        code={`
<ResponsiveBar
  data={[{ month: "Jan", join: 42, leave: -18 }, ...]}
  keys={["join", "leave"]}
  indexBy="month"
  colors={["#00997a", "#e73434"]}
  valueFormat={(value) => \`\${Math.abs(value)}건\`}
  valueScale={{ type: "linear", min: -30, max: 60 }}
  markers={[
    { axis: "y", value: 0, lineStyle: { stroke: "#7a8599", strokeWidth: 1 } },
  ]}
/>
        `}
      >
        <div className="h-70 w-full">
          <ResponsiveBar
            data={DIVERGING_DATA}
            keys={DIVERGING_SERIES.map((series) => series.key)}
            indexBy="month"
            colors={DIVERGING_SERIES.map((series) => series.color)}
            valueFormat={(value) => `${Math.abs(value)}건`}
            // 쌓기(stacked) 모드는 음수 쪽 범위를 자동으로 잡지 않아 위·아래 범위를 직접 정합니다.
            valueScale={{ type: "linear", min: -30, max: 60 }}
            axisLeft={{ format: (value: number) => Math.abs(value) }}
            markers={[{ axis: "y", value: 0, lineStyle: { stroke: CHART_AXIS_COLOR, strokeWidth: 1 } }]}
            borderRadius={4}
            padding={0.4}
            margin={MARGIN}
            labelTextColor="#ffffff"
            theme={NIVO_THEME}
            legends={[
              {
                dataFrom: "keys",
                data: DIVERGING_SERIES.map((series) => ({ id: series.key, label: series.name, color: series.color })),
                anchor: "bottom",
                direction: "row",
                translateY: 52,
                itemWidth: 88,
                itemHeight: 16,
                symbolSize: 12,
              },
            ]}
          />
        </div>
      </GuideBox>
    </GuideChartLibraryPage>
  );
}

export default SampleChartNivoPage;
