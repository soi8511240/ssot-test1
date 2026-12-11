import { useState } from "react";

import { Row } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
} from "@/publish/guide/GuidePlayground";

type RowJustify = "start" | "center" | "end" | "between" | "around" | "evenly" | "stretch";
type RowAlign = "start" | "center" | "end" | "stretch";

const JUSTIFY_OPTIONS: RowJustify[] = ["start", "center", "end", "between", "around", "evenly", "stretch"];
const ALIGN_OPTIONS: RowAlign[] = ["start", "center", "end", "stretch"];

/** 배치를 눈으로 보기 위한 샘플 항목 (높이를 다르게 둠) */
function SampleItem({ label, tall }: { label: string; tall?: boolean }) {
  return (
    <span
      className={`rounded-sm border border-border-default bg-bg-subtle px-4 py-2 text-sm ${tall ? "min-h-16" : ""}`}
    >
      {label}
    </span>
  );
}

function SampleItems() {
  return (
    <>
      <SampleItem label="항목 1" />
      <SampleItem label="항목 2 (높음)" tall />
      <SampleItem label="항목 3" />
    </>
  );
}

function buildCode(justify: RowJustify, align: RowAlign) {
  const props = [
    justify !== "start" ? `justify="${justify}"` : "",
    align !== "stretch" ? `align="${align}"` : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `<Row${props ? ` ${props}` : ""}>
  <span>항목 1</span>
  <span>항목 2</span>
  <span>항목 3</span>
</Row>`;
}

function RowPlayground() {
  const [justify, setJustify] = useState<RowJustify>("start");
  const [align, setAlign] = useState<RowAlign>("stretch");

  return (
    <GuidePlayground
      code={buildCode(justify, align)}
      controls={[
        {
          name: "justify",
          type: JUSTIFY_OPTIONS.map((v) => `"${v}"`).join(" | "),
          description: "가로 방향 배치 (a2ui justify의 spaceBetween → between 등으로 변환)",
          control: (
            <PlaygroundRadioControl
              label="justify"
              value={justify}
              options={JUSTIFY_OPTIONS}
              onValueChange={(next) => setJustify(next as RowJustify)}
            />
          ),
        },
        {
          name: "align",
          type: ALIGN_OPTIONS.map((v) => `"${v}"`).join(" | "),
          description: "세로 방향 정렬",
          control: (
            <PlaygroundRadioControl
              label="align"
              value={align}
              options={ALIGN_OPTIONS}
              onValueChange={(next) => setAlign(next as RowAlign)}
            />
          ),
        },
      ]}
      controlsNote="Row는 이벤트가 없는 배치 틀이라 이벤트 로그를 두지 않았습니다. 간격은 고정(12px)이라 Controls에 없습니다."
      state={{ justify, align }}
      onReset={() => {
        setJustify("start");
        setAlign("stretch");
      }}
    >
      <Row justify={justify} align={align} className="w-full">
        <SampleItems />
      </Row>
    </GuidePlayground>
  );
}

function SampleRowPage() {
  return (
    <div>
      <h1 className="guide-title">Row Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<RowPlayground />}>
          <GuideBox
            title="justify"
            description="가로 방향 배치입니다. 기본값은 start, stretch는 항목이 남는 폭을 나눠 가집니다. a2ui 데모 전용 배치 틀이며 간격은 12px 고정입니다."
            code={`<Row justify="between">...</Row>`}
          >
            <div className="flex w-full flex-col gap-4">
              {JUSTIFY_OPTIONS.map((justify) => (
                <div key={justify} className="flex flex-col gap-2">
                  <code className="text-xs">justify="{justify}"</code>
                  <Row justify={justify} align="center">
                    <SampleItems />
                  </Row>
                </div>
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="align"
            description="세로 방향 정렬입니다. 기본값은 stretch(항목 높이를 가장 높은 항목에 맞춤)입니다."
            code={`<Row align="center">...</Row>`}
          >
            <div className="flex w-full flex-col gap-4">
              {ALIGN_OPTIONS.map((align) => (
                <div key={align} className="flex flex-col gap-2">
                  <code className="text-xs">align="{align}"</code>
                  <Row align={align}>
                    <SampleItems />
                  </Row>
                </div>
              ))}
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleRowPage;
