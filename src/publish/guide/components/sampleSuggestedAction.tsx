import { useState } from "react";

import { SuggestedAction } from "@/components/patterns";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_LABEL = "추천다음행동";

function SuggestedActionPlayground() {
  const [label, setLabel] = useState(DEFAULT_LABEL);
  const [disabled, setDisabled] = useState(false);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      code={`<SuggestedAction${disabled ? " disabled" : ""}>${label}</SuggestedAction>`}
      controls={[
        {
          name: "children",
          type: "ReactNode",
          description: "버튼 글자 (Figma label)",
          control: (
            <PlaygroundTextControl label="children" value={label} onValueChange={setLabel} />
          ),
        },
        {
          name: "disabled",
          type: "boolean",
          description: "사용할 수 없는 상태 (Figma에 없음, 투명도 40%)",
          control: (
            <PlaygroundSwitchControl
              label="disabled"
              checked={disabled}
              onCheckedChange={setDisabled}
            />
          ),
        },
      ]}
      state={{ children: label, disabled }}
      eventLogs={eventLogs}
      onReset={() => {
        setLabel(DEFAULT_LABEL);
        setDisabled(false);
        clearEventLogs();
      }}
    >
      <SuggestedAction disabled={disabled} onClick={() => addEventLog("onClick")}>
        {label}
      </SuggestedAction>
    </GuidePlayground>
  );
}

function SampleSuggestedActionPage() {
  return (
    <div>
      <h1 className="guide-title">SuggestedAction Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<SuggestedActionPlayground />}>
          <GuideBox
            title="기본"
            description="AI가 추천하는 다음 행동 버튼. 글자 뒤에 ↵(enter) 아이콘이 붙습니다. 마우스를 올리면 배경이 bg/neutral로 바뀝니다 (Figma state=hover)."
            code={`<SuggestedAction onClick={handleClickAction}>추천다음행동</SuggestedAction>`}
          >
            <SuggestedAction>{DEFAULT_LABEL}</SuggestedAction>
          </GuideBox>

          <GuideBox
            title="여러 개 나열"
            description="추천 행동이 여러 개면 줄바꿈되는 가로 목록으로 둡니다."
            code={`<div className="flex flex-wrap gap-2">
  <SuggestedAction>보장 분석 보기</SuggestedAction>
  <SuggestedAction>설계안 비교하기</SuggestedAction>
  <SuggestedAction>상담 일정 잡기</SuggestedAction>
</div>`}
          >
            <div className="flex flex-wrap gap-2">
              <SuggestedAction>보장 분석 보기</SuggestedAction>
              <SuggestedAction>설계안 비교하기</SuggestedAction>
              <SuggestedAction>상담 일정 잡기</SuggestedAction>
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleSuggestedActionPage;
