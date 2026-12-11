import { useState } from "react";

import { CanvasHeader, HeaderSwitch, PanelControls } from "@/components/patterns";
import { IconToggle } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_TITLE = "타이틀 노출";

function CanvasHeaderPlayground() {
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [badge, setBadge] = useState("");
  const [hasActions, setHasActions] = useState(true);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  const lines = [
    `  title="${title}"`,
    badge ? `  badge="${badge}"` : "",
    hasActions
      ? `  actions={<PanelControls onMaximize={handleMaximize} onClose={handleClose} />}`
      : "",
  ].filter(Boolean);

  return (
    <GuidePlayground
      code={`<CanvasHeader\n${lines.join("\n")}\n/>`}
      controls={[
        {
          name: "title",
          type: "string",
          description: "캔버스 제목 (넘치면 말줄임)",
          control: (
            <PlaygroundTextControl
              label="title"
              value={title}
              onValueChange={setTitle}
            />
          ),
        },
        {
          name: "badge",
          type: "string",
          description: "제목 옆 유형 배지 (비우면 없음)",
          control: (
            <PlaygroundTextControl
              label="badge"
              value={badge}
              onValueChange={setBadge}
            />
          ),
        },
        {
          name: "actions",
          type: "ReactNode",
          description: "오른쪽 액션 (예시는 PanelControls)",
          control: (
            <PlaygroundSwitchControl
              label="actions"
              checked={hasActions}
              onCheckedChange={setHasActions}
            />
          ),
        },
      ]}
      state={{ title, badge, actions: hasActions }}
      eventLogs={eventLogs}
      onReset={() => {
        setTitle(DEFAULT_TITLE);
        setBadge("");
        setHasActions(true);
        clearEventLogs();
      }}
    >
      <CanvasHeader
        title={title}
        badge={badge || undefined}
        actions={
          hasActions ? (
            <PanelControls
              onMaximize={() => addEventLog("onMaximize")}
              onClose={() => addEventLog("onClose")}
            />
          ) : undefined
        }
      />
    </GuidePlayground>
  );
}

function SampleCanvasHeaderPage() {
  return (
    <div>
      <h1 className="guide-title">CanvasHeader Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<CanvasHeaderPlayground />}>
          <GuideBox
            title="기본 (Figma)"
            description="캔버스(오른쪽 패널) 상단 헤더 (높이 68, 흰 배경). 제목 + 오른쪽 PanelControls. 폭은 부모(패널)에 맞춰 늘어납니다."
            code={`<CanvasHeader
  title="타이틀 노출"
  actions={<PanelControls onMaximize={handleMaximize} onClose={handleClose} />}
/>`}
          >
            <CanvasHeader title={DEFAULT_TITLE} actions={<PanelControls />} />
          </GuideBox>

          <GuideBox
            title="badge · 추가 액션"
            description="유형 배지(Badge brand, square)를 붙이거나, PanelControls 앞에 IconToggle·HeaderSwitch 등을 둘 수 있습니다."
            code={`<CanvasHeader
  title="홍길동 설계 A"
  badge="AI 제안"
  actions={
    <>
      <IconToggle aria-label="음성 AI" />
      <HeaderSwitch label="업무맥락" />
      <PanelControls />
    </>
  }
/>`}
          >
            <CanvasHeader
              title="홍길동 설계 A"
              badge="AI 제안"
              actions={
                <>
                  <IconToggle aria-label="음성 AI" />
                  <HeaderSwitch label="업무맥락" />
                  <PanelControls />
                </>
              }
            />
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleCanvasHeaderPage;
