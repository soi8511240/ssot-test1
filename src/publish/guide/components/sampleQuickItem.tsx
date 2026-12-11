import { useState } from "react";

import { QuickItem } from "@/components/patterns";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_LABEL = "실손보험 면책기간 문의";

function QuickItemPlayground() {
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState(DEFAULT_LABEL);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      code={`<QuickItem${active ? " selected" : ""}>${label}</QuickItem>`}
      controls={[
        {
          name: "selected",
          type: "boolean",
          description: "현재 열린 대화 (Figma state=active) → aria-current=\"page\"",
          control: (
            <PlaygroundSwitchControl
              label="selected"
              checked={active}
              onCheckedChange={setActive}
            />
          ),
        },
        {
          name: "children",
          type: "ReactNode",
          description: "대화 제목. 넘치면 말줄임",
          control: (
            <PlaygroundTextControl
              label="children"
              value={label}
              onValueChange={setLabel}
            />
          ),
        },
      ]}
      state={{ active }}
      eventLogs={eventLogs}
      onReset={() => {
        setActive(false);
        setLabel(DEFAULT_LABEL);
        clearEventLogs();
      }}
    >
      <div className="w-[264px]">
        <QuickItem selected={active} onClick={() => addEventLog("onClick")}>
          {label}
        </QuickItem>
      </div>
    </GuidePlayground>
  );
}

function SampleQuickItemPage() {
  return (
    <div>
      <h1 className="guide-title">QuickItem Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<QuickItemPlayground />}>
          <GuideBox
            title="기본 · selected"
            description="사이드바 '최근 빠른 대화' 항목 (높이 40). 마우스를 올리면 bg/subtle, 현재 대화(active)는 bg/brand-subtle입니다."
            code={`<QuickItem selected>실손보험 면책기간 문의</QuickItem>
<QuickItem>암보험 갱신 조건 비교</QuickItem>`}
          >
            <div className="flex w-[264px] flex-col">
              <QuickItem selected>{DEFAULT_LABEL}</QuickItem>
              <QuickItem>암보험 갱신 조건 비교</QuickItem>
            </div>
          </GuideBox>

          <GuideBox
            title="긴 제목"
            description="폭을 넘는 제목은 한 줄 말줄임(…)으로 줄입니다."
            code={`<QuickItem>실손보험 면책기간과 보장 개시일, 갱신 시 보험료 변동 문의</QuickItem>`}
          >
            <div className="w-[264px]">
              <QuickItem>
                실손보험 면책기간과 보장 개시일, 갱신 시 보험료 변동 문의
              </QuickItem>
            </div>
          </GuideBox>

          <GuideBox
            title="링크 (asChild)"
            description="페이지 이동은 asChild로 링크에 모양을 입힙니다."
            code={`<QuickItem asChild>
  <a href="#quick-item-link">실손보험 면책기간 문의</a>
</QuickItem>`}
          >
            <div className="w-[264px]">
              <QuickItem asChild>
                <a href="#quick-item-link">{DEFAULT_LABEL}</a>
              </QuickItem>
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleQuickItemPage;
