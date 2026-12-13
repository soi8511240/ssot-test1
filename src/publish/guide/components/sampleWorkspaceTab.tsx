import { useState } from "react";

import { WorkspaceTab, WorkspaceTabList } from "@/components/patterns";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_LABEL = "홍길동 설계 A";
const INITIAL_TABS = ["홍길동 설계 A", "홍길동 설계 B", "김민지 비교표"];

function WorkspaceTabPlayground() {
  const [active, setActive] = useState(false);
  const [removable, setRemovable] = useState(true);
  const [label, setLabel] = useState(DEFAULT_LABEL);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  const props = [
    active ? "selected" : "",
    removable ? `onRemove={handleRemove} removeLabel="${label} 탭 닫기"` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <GuidePlayground
      code={`<WorkspaceTabList aria-label="워크스페이스 문서">
  <WorkspaceTab${props ? ` ${props}` : ""}>${label}</WorkspaceTab>
</WorkspaceTabList>`}
      controls={[
        {
          name: "selected",
          type: "boolean",
          description: "선택된 탭 (Figma state=active) → aria-selected",
          control: (
            <PlaygroundSwitchControl
              label="selected"
              checked={active}
              onCheckedChange={setActive}
            />
          ),
        },
        {
          name: "onRemove",
          type: "MouseEventHandler",
          description: "있으면 닫기 버튼(Button iconOnly xs)을 그립니다",
          control: (
            <PlaygroundSwitchControl
              label="onRemove"
              checked={removable}
              onCheckedChange={setRemovable}
            />
          ),
        },
        {
          name: "children",
          type: "ReactNode",
          description: "탭 글자",
          control: (
            <PlaygroundTextControl
              label="children"
              value={label}
              onValueChange={setLabel}
            />
          ),
        },
      ]}
      state={{ variant: "tab", active, removable }}
      eventLogs={eventLogs}
      onReset={() => {
        setActive(false);
        setRemovable(true);
        setLabel(DEFAULT_LABEL);
        clearEventLogs();
      }}
    >
      <WorkspaceTabList aria-label="워크스페이스 문서">
        <WorkspaceTab
          selected={active}
          onClick={() => addEventLog("onClick")}
          onRemove={removable ? () => addEventLog("onRemove") : undefined}
          removeLabel={`${label} 탭 닫기`}
        >
          {label}
        </WorkspaceTab>
      </WorkspaceTabList>
    </GuidePlayground>
  );
}

function WorkspaceTabDemo() {
  const [tabs, setTabs] = useState(INITIAL_TABS);
  const [selected, setSelected] = useState(INITIAL_TABS[0]);

  return (
    <div className="flex items-center gap-2">
      <WorkspaceTabList aria-label="워크스페이스 문서">
        {tabs.map((tab) => (
          <WorkspaceTab
            key={tab}
            selected={tab === selected}
            onClick={() => setSelected(tab)}
            onRemove={() => setTabs((prev) => prev.filter((t) => t !== tab))}
            removeLabel={`${tab} 탭 닫기`}
          >
            {tab}
          </WorkspaceTab>
        ))}
      </WorkspaceTabList>
      <WorkspaceTab
        variant="add"
        onClick={() =>
          setTabs((prev) => [...prev, `새 문서 ${prev.length + 1}`])
        }
      />
    </div>
  );
}

function SampleWorkspaceTabPage() {
  return (
    <div>
      <h1 className="guide-title">WorkspaceTab Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<WorkspaceTabPlayground />}>
          <GuideBox
            title="variant=tab"
            description="문서 아이콘 20 + 글자 + 닫기 버튼(Button iconOnly xs). 기본 bg/subtle, 마우스를 올리면 bg/neutral, 선택(active)은 흰 배경 + border/brand + shadow/brand입니다. 탭은 WorkspaceTabList(role=tablist) 안에 둡니다."
            code={`<WorkspaceTabList aria-label="워크스페이스 문서">
  <WorkspaceTab onRemove={handleRemove} removeLabel="홍길동 설계 A 탭 닫기">홍길동 설계 A</WorkspaceTab>
  <WorkspaceTab selected onRemove={handleRemove} removeLabel="홍길동 설계 B 탭 닫기">홍길동 설계 B</WorkspaceTab>
</WorkspaceTabList>`}
          >
            <WorkspaceTabList aria-label="워크스페이스 문서 예시">
              <WorkspaceTab
                onRemove={() => undefined}
                removeLabel="홍길동 설계 A 탭 닫기"
              >
                홍길동 설계 A
              </WorkspaceTab>
              <WorkspaceTab
                selected
                onRemove={() => undefined}
                removeLabel="홍길동 설계 B 탭 닫기"
              >
                홍길동 설계 B
              </WorkspaceTab>
            </WorkspaceTabList>
          </GuideBox>

          <GuideBox
            title="variant=add"
            description="36 원형 + 버튼. 탭이 아니므로 WorkspaceTabList 바깥 옆에 둡니다. aria-label 기본값은 '새 탭 추가'입니다."
            code={`<WorkspaceTab variant="add" onClick={handleAdd} />`}
          >
            <WorkspaceTab variant="add" />
          </GuideBox>

          <GuideBox
            title="동작 예시"
            description="탭을 누르면 선택, 닫기를 누르면 제거, + 를 누르면 추가됩니다."
            code={`<div className="flex items-center gap-2">
  <WorkspaceTabList aria-label="워크스페이스 문서">
    {tabs.map((tab) => (
      <WorkspaceTab
        key={tab}
        selected={tab === selected}
        onClick={() => setSelected(tab)}
        onRemove={() => removeTab(tab)}
        removeLabel={\`\${tab} 탭 닫기\`}
      >
        {tab}
      </WorkspaceTab>
    ))}
  </WorkspaceTabList>
  <WorkspaceTab variant="add" onClick={addTab} />
</div>`}
          >
            <WorkspaceTabDemo />
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleWorkspaceTabPage;
