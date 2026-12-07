import { useState } from "react";

import { QuickPrompt } from "@/components/patterns";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_LABEL = "업무 브리핑해줘";

function QuickPromptPlayground() {
  const [label, setLabel] = useState(DEFAULT_LABEL);
  const [disabled, setDisabled] = useState(false);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      code={`<QuickPrompt${disabled ? " disabled" : ""}>${label}</QuickPrompt>`}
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
      <QuickPrompt disabled={disabled} onClick={() => addEventLog("onClick")}>
        {label}
      </QuickPrompt>
    </GuidePlayground>
  );
}

function SampleQuickPromptPage() {
  return (
    <div>
      <h1 className="guide-title">QuickPrompt Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<QuickPromptPlayground />}>
          <GuideBox
            title="기본"
            description="새 업무 화면의 빠른 프롬프트 버튼. AI 아이콘(ai-filled 16) + 글자. 마우스를 올리면 배경이 bg/neutral로 바뀝니다 (Figma state=hover)."
            code={`<QuickPrompt onClick={handleClickPrompt}>업무 브리핑해줘</QuickPrompt>`}
          >
            <QuickPrompt>{DEFAULT_LABEL}</QuickPrompt>
          </GuideBox>

          <GuideBox
            title="여러 개 나열"
            description="입력창 아래 등에 줄바꿈되는 가로 목록으로 둡니다."
            code={`<div className="flex flex-wrap gap-2">
  <QuickPrompt>업무 브리핑해줘</QuickPrompt>
  <QuickPrompt>오늘 상담 일정</QuickPrompt>
  <QuickPrompt>갱신 대상 고객</QuickPrompt>
</div>`}
          >
            <div className="flex flex-wrap gap-2">
              <QuickPrompt>업무 브리핑해줘</QuickPrompt>
              <QuickPrompt>오늘 상담 일정</QuickPrompt>
              <QuickPrompt>갱신 대상 고객</QuickPrompt>
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleQuickPromptPage;
