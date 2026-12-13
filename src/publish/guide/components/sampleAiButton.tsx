import { useState } from "react";

import { AiButton } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
  PlaygroundSwitchControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

type AiButtonVariant = "ai" | "brief";

const VARIANT_OPTIONS: AiButtonVariant[] = ["ai", "brief"];

function AiButtonPlayground() {
  const [variant, setVariant] = useState<AiButtonVariant>("ai");
  const [selected, setSelected] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  const props = [
    variant !== "ai" ? `variant="${variant}"` : "",
    `selected={${selected}}`,
    disabled ? "disabled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <GuidePlayground
      code={`<AiButton ${props} />`}
      controls={[
        {
          name: "variant",
          type: '"ai" | "brief"',
          description: "ai(AI 비서) · brief(브리핑). Figma 속성 type",
          control: (
            <PlaygroundRadioControl
              label="variant"
              value={variant}
              options={VARIANT_OPTIONS}
              onValueChange={(next) => setVariant(next as AiButtonVariant)}
            />
          ),
        },
        {
          name: "selected",
          type: "boolean",
          description: "켜진 상태 (Figma state=active, aria-pressed). 버튼을 누르면 바뀝니다.",
          control: (
            <PlaygroundSwitchControl
              label="selected"
              checked={selected}
              onCheckedChange={setSelected}
            />
          ),
        },
        {
          name: "disabled",
          type: "boolean",
          description: "사용할 수 없는 상태",
          control: (
            <PlaygroundSwitchControl
              label="disabled"
              checked={disabled}
              onCheckedChange={setDisabled}
            />
          ),
        },
      ]}
      state={{ variant, selected, disabled }}
      eventLogs={eventLogs}
      onReset={() => {
        setVariant("ai");
        setSelected(false);
        setDisabled(false);
        clearEventLogs();
      }}
    >
      <AiButton
        variant={variant}
        selected={selected}
        disabled={disabled}
        onClick={() => {
          setSelected((prev) => !prev);
          addEventLog("onClick");
        }}
      />
    </GuidePlayground>
  );
}

function SampleAiButtonPage() {
  return (
    <div>
      <h1 className="guide-title">AiButton Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<AiButtonPlayground />}>
          <GuideBox
            title="variant"
            description="ai(AI 비서 호출, 브랜드 마크) · brief(브리핑 호출, ai-filled 아이콘). 마우스를 올리면 흰 배경 + 브랜드 그라데이션 테두리·글자가 됩니다."
            code={`<AiButton />
<AiButton variant="brief" />`}
          >
            <div className="flex flex-wrap items-center gap-4">
              <AiButton />
              <AiButton variant="brief" />
            </div>
          </GuideBox>

          <GuideBox
            title="selected (켜짐)"
            description="패널이 열려 있는 등 켜진 상태는 selected로 표시합니다(aria-pressed). ai는 배경이 사라지고 글자가 그라데이션, brief는 bg/brand-subtle 배경이 됩니다."
            code={`<AiButton selected />
<AiButton variant="brief" selected />`}
          >
            <div className="flex flex-wrap items-center gap-4">
              <AiButton selected />
              <AiButton variant="brief" selected />
            </div>
          </GuideBox>

          <GuideBox
            title="disabled"
            description="사용할 수 없는 상태는 disabled 속성으로 표시합니다. (투명도 40%)"
            code={`<AiButton disabled />
<AiButton variant="brief" disabled />`}
          >
            <div className="flex flex-wrap items-center gap-4">
              <AiButton disabled />
              <AiButton variant="brief" disabled />
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleAiButtonPage;
