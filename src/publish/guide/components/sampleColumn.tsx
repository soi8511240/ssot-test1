import { useState } from "react";

import { Column } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
} from "@/publish/guide/GuidePlayground";

type ColumnJustify = "start" | "center" | "end" | "between" | "around" | "evenly" | "stretch";
type ColumnAlign = "start" | "center" | "end" | "stretch";

const JUSTIFY_OPTIONS: ColumnJustify[] = ["start", "center", "end", "between", "around", "evenly", "stretch"];
const ALIGN_OPTIONS: ColumnAlign[] = ["start", "center", "end", "stretch"];

/** 배치를 눈으로 보기 위한 샘플 항목 (폭을 다르게 둠) */
function SampleItems() {
  const itemClass = "rounded-sm border border-border-default bg-bg-subtle px-4 py-2 text-sm";
  return (
    <>
      <span className={itemClass}>항목 1</span>
      <span className={itemClass}>항목 2 (글자가 긴 항목)</span>
      <span className={itemClass}>항목 3</span>
    </>
  );
}

function buildCode(justify: ColumnJustify, align: ColumnAlign) {
  const props = [
    justify !== "start" ? `justify="${justify}"` : "",
    align !== "stretch" ? `align="${align}"` : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `<Column${props ? ` ${props}` : ""}>
  <span>항목 1</span>
  <span>항목 2</span>
  <span>항목 3</span>
</Column>`;
}

function ColumnPlayground() {
  const [justify, setJustify] = useState<ColumnJustify>("start");
  const [align, setAlign] = useState<ColumnAlign>("stretch");

  return (
    <GuidePlayground
      code={buildCode(justify, align)}
      controls={[
        {
          name: "justify",
          type: JUSTIFY_OPTIONS.map((v) => `"${v}"`).join(" | "),
          description: "세로 방향 배치 (Column 높이가 정해졌을 때만 차이가 보임)",
          control: (
            <PlaygroundRadioControl
              label="justify"
              value={justify}
              options={JUSTIFY_OPTIONS}
              onValueChange={(next) => setJustify(next as ColumnJustify)}
            />
          ),
        },
        {
          name: "align",
          type: ALIGN_OPTIONS.map((v) => `"${v}"`).join(" | "),
          description: "가로 방향 정렬",
          control: (
            <PlaygroundRadioControl
              label="align"
              value={align}
              options={ALIGN_OPTIONS}
              onValueChange={(next) => setAlign(next as ColumnAlign)}
            />
          ),
        },
      ]}
      controlsNote="Column은 이벤트가 없는 배치 틀이라 이벤트 로그를 두지 않았습니다. 미리보기는 justify 차이가 보이도록 높이 240px 상자 안에 둡니다."
      state={{ justify, align }}
      onReset={() => {
        setJustify("start");
        setAlign("stretch");
      }}
    >
      <Column justify={justify} align={align} className="h-60 w-full">
        <SampleItems />
      </Column>
    </GuidePlayground>
  );
}

function SampleColumnPage() {
  return (
    <div>
      <h1 className="guide-title">Column Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<ColumnPlayground />}>
          <GuideBox
            title="align"
            description="가로 방향 정렬입니다. 기본값은 stretch(부모 폭을 채움)입니다. a2ui 데모 전용 배치 틀이며 간격은 12px 고정입니다."
            code={`<Column align="start">...</Column>`}
          >
            <div className="grid w-full grid-cols-2 gap-4">
              {ALIGN_OPTIONS.map((align) => (
                <div key={align} className="flex flex-col gap-2">
                  <code className="text-xs">align="{align}"</code>
                  <Column align={align}>
                    <SampleItems />
                  </Column>
                </div>
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="justify"
            description="세로 방향 배치입니다. Column에 높이가 있을 때만 차이가 보입니다 (예시는 높이 240px)."
            code={`<Column justify="between" className="h-60">...</Column>`}
          >
            <div className="grid w-full grid-cols-4 gap-4">
              {JUSTIFY_OPTIONS.map((justify) => (
                <div key={justify} className="flex flex-col gap-2">
                  <code className="text-xs">justify="{justify}"</code>
                  <Column justify={justify} className="h-60">
                    <SampleItems />
                  </Column>
                </div>
              ))}
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleColumnPage;
