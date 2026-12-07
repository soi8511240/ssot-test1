import { useState } from "react";

import { RemoveButton } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_ARIA_LABEL = "상담 브리핑 탭 닫기";

function RemoveButtonPlayground() {
  const [disabled, setDisabled] = useState(false);
  const [ariaLabel, setAriaLabel] = useState(DEFAULT_ARIA_LABEL);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      code={`<RemoveButton aria-label="${ariaLabel}"${disabled ? " disabled" : ""} />`}
      controls={[
        {
          name: "aria-label",
          type: "string",
          description: "무엇을 지우는지 알려 주는 이름 (필수)",
          control: (
            <PlaygroundTextControl
              label="aria-label"
              value={ariaLabel}
              onValueChange={setAriaLabel}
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
      state={{ "aria-label": ariaLabel, disabled }}
      eventLogs={eventLogs}
      onReset={() => {
        setDisabled(false);
        setAriaLabel(DEFAULT_ARIA_LABEL);
        clearEventLogs();
      }}
    >
      <RemoveButton
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={() => addEventLog("onClick")}
      />
    </GuidePlayground>
  );
}

function SampleRemoveButtonPage() {
  return (
    <div>
      <h1 className="guide-title">RemoveButton Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<RemoveButtonPlayground />}>
          <GuideBox
            title="기본"
            description="20px 삭제(×) 버튼. 탭 닫기 등에 씁니다. 기본은 icon/faint, 마우스를 올리면 icon/subtle로 진해집니다. 아이콘만 있으므로 aria-label이 필수입니다."
            code={`<RemoveButton aria-label="상담 브리핑 탭 닫기" />`}
          >
            <RemoveButton aria-label={DEFAULT_ARIA_LABEL} />
          </GuideBox>

          <GuideBox
            title="탭 안에서"
            description="닫을 대상 옆에 둡니다. aria-label에 대상 이름을 함께 적습니다."
            code={`<div className="flex items-center gap-1">
  <span>상담 브리핑</span>
  <RemoveButton aria-label="상담 브리핑 탭 닫기" />
</div>`}
          >
            <div className="flex items-center gap-1">
              <span>상담 브리핑</span>
              <RemoveButton aria-label={DEFAULT_ARIA_LABEL} />
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleRemoveButtonPage;
