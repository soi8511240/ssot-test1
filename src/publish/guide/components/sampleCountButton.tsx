import { useState } from "react";

import { CountButton } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_LABEL = "설계이력";
const DEFAULT_COUNT = "2";

function CountButtonPlayground() {
  const [count, setCount] = useState(DEFAULT_COUNT);
  const [disabled, setDisabled] = useState(false);
  const [label, setLabel] = useState(DEFAULT_LABEL);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      code={`<CountButton count={${count}}${disabled ? " disabled" : ""}>${label}</CountButton>`}
      controls={[
        {
          name: "count",
          type: "number | string",
          description: "글자 뒤 배지에 보일 숫자 (필수)",
          control: (
            <PlaygroundTextControl
              label="count"
              value={count}
              onValueChange={setCount}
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
        {
          name: "children",
          type: "ReactNode",
          description: "글자",
          control: (
            <PlaygroundTextControl
              label="children"
              value={label}
              onValueChange={setLabel}
            />
          ),
        },
      ]}
      state={{ count, disabled }}
      eventLogs={eventLogs}
      onReset={() => {
        setCount(DEFAULT_COUNT);
        setDisabled(false);
        setLabel(DEFAULT_LABEL);
        clearEventLogs();
      }}
    >
      <CountButton
        count={count}
        disabled={disabled}
        onClick={() => addEventLog("onClick")}
      >
        {label}
      </CountButton>
    </GuidePlayground>
  );
}

function SampleCountButtonPage() {
  return (
    <div>
      <h1 className="guide-title">CountButton Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<CountButtonPlayground />}>
          <GuideBox
            title="기본"
            description="글자 + 숫자 배지 버튼. 높이 32. 배지는 높이 16, 최소 너비 20이며 숫자가 길어지면 넓어집니다."
            code={`<CountButton count={2}>설계이력</CountButton>
<CountButton count={12}>설계이력</CountButton>
<CountButton count={128}>설계이력</CountButton>`}
          >
            <div className="flex flex-wrap items-center gap-4">
              <CountButton count={2}>{DEFAULT_LABEL}</CountButton>
              <CountButton count={12}>{DEFAULT_LABEL}</CountButton>
              <CountButton count={128}>{DEFAULT_LABEL}</CountButton>
            </div>
          </GuideBox>

          <GuideBox
            title="disabled"
            description="사용할 수 없는 상태는 disabled 속성으로 표시합니다. (투명도 40%)"
            code={`<CountButton count={2} disabled>설계이력</CountButton>`}
          >
            <CountButton count={2} disabled>
              {DEFAULT_LABEL}
            </CountButton>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleCountButtonPage;
