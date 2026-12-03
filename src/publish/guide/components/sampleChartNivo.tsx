import { ResponsiveBar } from "@nivo/bar";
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
  LINE_SERIES,
  MONTHLY_DATA,
  PIE_DATA,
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
    </GuideChartLibraryPage>
  );
}

export default SampleChartNivoPage;
