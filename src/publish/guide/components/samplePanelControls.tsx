import { PanelControls } from "@/components/patterns";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

function PanelControlsPlayground() {
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      code={`<PanelControls onMaximize={handleMaximize} onClose={handleClose} />`}
      controls={[
        {
          name: "onMaximize",
          type: "MouseEventHandler",
          description: "크게 보기 버튼 (aria-label 기본 '패널 크게 보기', maximizeLabel로 변경)",
          control: <span>버튼을 눌러 이벤트 로그 확인</span>,
        },
        {
          name: "onClose",
          type: "MouseEventHandler",
          description: "닫기 버튼 (aria-label 기본 '패널 닫기', closeLabel로 변경)",
          control: <span>버튼을 눌러 이벤트 로그 확인</span>,
        },
      ]}
      controlsNote="Figma PanelControls에는 바꿀 수 있는 속성이 없습니다."
      state={{}}
      eventLogs={eventLogs}
      onReset={clearEventLogs}
    >
      <PanelControls
        onMaximize={() => addEventLog("onMaximize")}
        onClose={() => addEventLog("onClose")}
      />
    </GuidePlayground>
  );
}

function SamplePanelControlsPage() {
  return (
    <div>
      <h1 className="guide-title">PanelControls Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<PanelControlsPlayground />}>
          <GuideBox
            title="기본"
            description="패널 크게 보기(maximize)·닫기(cross) 아이콘 버튼(Button iconOnly ghost sm round) 묶음. 흰 배경 + border/strong + shadow/composer 알약형(높이 36)입니다. role=group으로 묶여 있습니다."
            code={`<PanelControls onMaximize={handleMaximize} onClose={handleClose} />`}
          >
            <PanelControls />
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SamplePanelControlsPage;
