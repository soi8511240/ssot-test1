import { useState } from "react";

import { CapsuleButton } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const ICON_OPTIONS = ["folder", "refresh", "add-work"] as const;
type SampleIcon = (typeof ICON_OPTIONS)[number];
const DEFAULT_LABEL = "다시 브리핑";

function CapsuleButtonPlayground() {
  const [icon, setIcon] = useState<SampleIcon>("refresh");
  const [disabled, setDisabled] = useState(false);
  const [label, setLabel] = useState(DEFAULT_LABEL);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      code={`<CapsuleButton icon="${icon}"${disabled ? " disabled" : ""}>${label}</CapsuleButton>`}
      controls={[
        {
          name: "icon",
          type: "IconName",
          description: "글자 앞 아이콘 16px (필수)",
          control: (
            <PlaygroundRadioControl
              label="icon"
              value={icon}
              options={[...ICON_OPTIONS]}
              onValueChange={(next) => setIcon(next as SampleIcon)}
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
      state={{ icon, disabled }}
      eventLogs={eventLogs}
      onReset={() => {
        setIcon("refresh");
        setDisabled(false);
        setLabel(DEFAULT_LABEL);
        clearEventLogs();
      }}
    >
      <CapsuleButton
        icon={icon}
        disabled={disabled}
        onClick={() => addEventLog("onClick")}
      >
        {label}
      </CapsuleButton>
    </GuidePlayground>
  );
}

function SampleCapsuleButtonPage() {
  return (
    <div>
      <h1 className="guide-title">CapsuleButton Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<CapsuleButtonPlayground />}>
          <GuideBox
            title="기본"
            description="알약형 버튼(앞 아이콘 + 글자). 헤더의 '다시 브리핑', '업무로 전환' 등에 씁니다. 높이 36, 흰 배경, 테두리와 그림자가 있습니다."
            code={`<CapsuleButton icon="refresh">다시 브리핑</CapsuleButton>
<CapsuleButton icon="add-work">업무로 전환</CapsuleButton>
<CapsuleButton icon="folder">레이블</CapsuleButton>`}
          >
            <div className="flex flex-wrap items-center gap-4">
              <CapsuleButton icon="refresh">다시 브리핑</CapsuleButton>
              <CapsuleButton icon="add-work">업무로 전환</CapsuleButton>
              <CapsuleButton icon="folder">레이블</CapsuleButton>
            </div>
          </GuideBox>

          <GuideBox
            title="disabled"
            description="사용할 수 없는 상태는 disabled 속성으로 표시합니다. (투명도 40%)"
            code={`<CapsuleButton icon="refresh" disabled>다시 브리핑</CapsuleButton>`}
          >
            <CapsuleButton icon="refresh" disabled>
              다시 브리핑
            </CapsuleButton>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleCapsuleButtonPage;
