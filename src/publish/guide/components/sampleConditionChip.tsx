import { useState } from "react";

import { ConditionChip } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";

type ConditionChipStatus = "default" | "attention";

const STATUS_OPTIONS: ConditionChipStatus[] = ["default", "attention"];
const DEFAULT_LABEL = "상품";
const DEFAULT_VALUE = "종신보험";

function buildPlaygroundCode(
  status: ConditionChipStatus,
  label: string,
  value: string,
) {
  const statusProp = status !== "default" ? ` status="${status}"` : "";
  return `<ConditionChip${statusProp} label="${label}" value="${value}" />`;
}

function ConditionChipPlayground() {
  const [status, setStatus] = useState<ConditionChipStatus>("default");
  const [label, setLabel] = useState(DEFAULT_LABEL);
  const [value, setValue] = useState(DEFAULT_VALUE);

  return (
    <GuidePlayground
      code={buildPlaygroundCode(status, label, value)}
      controls={[
        {
          name: "status",
          type: '"default" | "attention"',
          description: "attention: 확인이 필요한 조건 (warning 테두리 + 점)",
          control: (
            <PlaygroundRadioControl
              label="status"
              value={status}
              options={STATUS_OPTIONS}
              onValueChange={(next) => setStatus(next as ConditionChipStatus)}
            />
          ),
        },
        {
          name: "label",
          type: "ReactNode",
          description: "조건 이름 (Figma label)",
          control: (
            <PlaygroundTextControl
              label="label"
              value={label}
              onValueChange={setLabel}
            />
          ),
        },
        {
          name: "value",
          type: "ReactNode",
          description: "조건 값 (Figma value)",
          control: (
            <PlaygroundTextControl
              label="value"
              value={value}
              onValueChange={setValue}
            />
          ),
        },
      ]}
      controlsNote="ConditionChip은 누를 수 없는 표시용 컴포넌트라 이벤트 로그를 두지 않았습니다. attentionLabel(점의 화면낭독기 글자, 기본 '확인 필요')은 Controls에서 뺐습니다."
      state={{ status, label, value }}
      onReset={() => {
        setStatus("default");
        setLabel(DEFAULT_LABEL);
        setValue(DEFAULT_VALUE);
      }}
    >
      <ConditionChip status={status} label={label} value={value} />
    </GuidePlayground>
  );
}

function SampleConditionChipPage() {
  return (
    <div>
      <h1 className="guide-title">ConditionChip Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<ConditionChipPlayground />}>
          <GuideBox
            title="status"
            description="default · attention. attention은 warning 테두리와 앞에 6px 점이 붙고, 점은 화면낭독기에 '확인 필요'로 읽힙니다."
            code={`<ConditionChip label="상품" value="종신보험" />
<ConditionChip status="attention" label="상품" value="종신보험" />`}
          >
            <div className="flex flex-wrap items-center gap-4">
              {STATUS_OPTIONS.map((status) => (
                <ConditionChip
                  key={status}
                  status={status}
                  label={DEFAULT_LABEL}
                  value={DEFAULT_VALUE}
                />
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="조건 목록"
            description="여러 조건을 한 줄에 나열할 때는 감싼 부모에 flex-wrap과 gap을 줍니다."
            code={`<div className="flex flex-wrap gap-2">
  <ConditionChip label="상품" value="종신보험" />
  <ConditionChip label="납입 기간" value="20년" />
  <ConditionChip status="attention" label="고지 사항" value="미확인" />
</div>`}
          >
            <div className="flex flex-wrap gap-2">
              <ConditionChip label="상품" value="종신보험" />
              <ConditionChip label="납입 기간" value="20년" />
              <ConditionChip status="attention" label="고지 사항" value="미확인" />
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleConditionChipPage;
