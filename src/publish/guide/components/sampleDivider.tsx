import { useState } from "react";

import { Divider, Row } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
  PlaygroundSwitchControl,
} from "@/publish/guide/GuidePlayground";

type DividerOrientation = "horizontal" | "vertical";

const ORIENTATION_OPTIONS: DividerOrientation[] = ["horizontal", "vertical"];

function buildCode(orientation: DividerOrientation, decorative: boolean) {
  const props = [
    orientation !== "horizontal" ? `orientation="${orientation}"` : "",
    !decorative ? "decorative={false}" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `<Divider${props ? ` ${props}` : ""} />`;
}

function DividerPlayground() {
  const [orientation, setOrientation] = useState<DividerOrientation>("horizontal");
  const [decorative, setDecorative] = useState(true);

  return (
    <GuidePlayground
      code={buildCode(orientation, decorative)}
      controls={[
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          description: "선 방향 (a2ui axis → orientation)",
          control: (
            <PlaygroundRadioControl
              label="orientation"
              value={orientation}
              options={ORIENTATION_OPTIONS}
              onValueChange={(next) => setOrientation(next as DividerOrientation)}
            />
          ),
        },
        {
          name: "decorative",
          type: "boolean",
          description: "true(기본)면 장식이라 화면낭독기가 읽지 않음. false면 role=\"separator\"",
          control: (
            <PlaygroundSwitchControl
              label="decorative"
              checked={decorative}
              onCheckedChange={setDecorative}
            />
          ),
        },
      ]}
      controlsNote="Divider는 이벤트가 없는 표시용 컴포넌트라 이벤트 로그를 두지 않았습니다."
      state={{ orientation, decorative }}
      onReset={() => {
        setOrientation("horizontal");
        setDecorative(true);
      }}
    >
      {orientation === "horizontal" ? (
        <div className="flex w-full flex-col gap-2 text-sm">
          <span>위 내용</span>
          <Divider orientation={orientation} decorative={decorative} />
          <span>아래 내용</span>
        </div>
      ) : (
        <Row align="center" className="text-sm">
          <span>왼쪽</span>
          <Divider orientation={orientation} decorative={decorative} />
          <span>오른쪽</span>
        </Row>
      )}
    </GuidePlayground>
  );
}

function SampleDividerPage() {
  return (
    <div>
      <h1 className="guide-title">Divider Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<DividerPlayground />}>
          <GuideBox
            title="horizontal"
            description="가로 구분선(기본)입니다. 부모 폭을 채우는 1px 선입니다."
            code={`<Divider />`}
          >
            <div className="flex w-full flex-col gap-2 text-sm">
              <span>상담 요약</span>
              <Divider />
              <span>다음 할 일</span>
            </div>
          </GuideBox>

          <GuideBox
            title="vertical"
            description="세로 구분선입니다. 부모(Row 등)의 높이를 따라갑니다."
            code={`<Row align="center">
  <span>계약 3건</span>
  <Divider orientation="vertical" />
  <span>상담 5건</span>
</Row>`}
          >
            <Row align="center" className="text-sm">
              <span>계약 3건</span>
              <Divider orientation="vertical" />
              <span>상담 5건</span>
            </Row>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleDividerPage;
