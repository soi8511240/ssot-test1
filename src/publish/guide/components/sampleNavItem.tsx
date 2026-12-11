import { useState } from "react";

import { NavItem } from "@/components/patterns";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_LABEL = "업무 브리핑";

function NavItemPlayground() {
  const [active, setActive] = useState(false);
  const [label, setLabel] = useState(DEFAULT_LABEL);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      code={`<NavItem icon="comment"${active ? " selected" : ""}>${label}</NavItem>`}
      controls={[
        {
          name: "selected",
          type: "boolean",
          description: "현재 메뉴 (Figma state=active) → aria-current=\"page\"",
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
          description: "메뉴 글자",
          control: (
            <PlaygroundTextControl
              label="children"
              value={label}
              onValueChange={setLabel}
            />
          ),
        },
      ]}
      controlsNote="icon은 IconName이라 Controls에서 뺐습니다 (예시는 comment)."
      state={{ icon: "comment", active }}
      eventLogs={eventLogs}
      onReset={() => {
        setActive(false);
        setLabel(DEFAULT_LABEL);
        clearEventLogs();
      }}
    >
      <div className="w-[264px]">
        <NavItem
          icon="comment"
          selected={active}
          onClick={() => addEventLog("onClick")}
        >
          {label}
        </NavItem>
      </div>
    </GuidePlayground>
  );
}

function SampleNavItemPage() {
  return (
    <div>
      <h1 className="guide-title">NavItem Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<NavItemPlayground />}>
          <GuideBox
            title="기본 · selected"
            description="사이드바 1차 메뉴. 아이콘 22 + 글자. 마우스를 올리면 bg/subtle, 현재 메뉴(active)는 bg/brand-subtle입니다. 폭은 부모(사이드바)에 맞춰 늘어납니다."
            code={`<nav aria-label="주 메뉴">
  <NavItem icon="comment" selected>업무 브리핑</NavItem>
  <NavItem icon="dashboard">대시보드</NavItem>
</nav>`}
          >
            <nav aria-label="주 메뉴 예시" className="flex w-[264px] flex-col">
              <NavItem icon="comment" selected>
                업무 브리핑
              </NavItem>
              <NavItem icon="dashboard">대시보드</NavItem>
            </nav>
          </GuideBox>

          <GuideBox
            title="링크 (asChild)"
            description="페이지 이동은 asChild로 링크에 모양을 입힙니다. 아이콘은 링크 안 글자 앞에 붙습니다."
            code={`<NavItem asChild icon="comment" selected>
  <a href="#nav-item-link">업무 브리핑</a>
</NavItem>`}
          >
            <div className="w-[264px]">
              <NavItem asChild icon="comment" selected>
                <a href="#nav-item-link">업무 브리핑</a>
              </NavItem>
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleNavItemPage;
