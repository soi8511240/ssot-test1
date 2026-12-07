import { useState } from "react";

import { MenuButton } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_LABEL = "고객 선택";

function MenuButtonPlayground() {
  const [expanded, setExpanded] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [label, setLabel] = useState(DEFAULT_LABEL);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  const props = [
    `aria-haspopup="menu"`,
    `aria-expanded={${expanded}}`,
    disabled ? "disabled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <GuidePlayground
      code={`<MenuButton ${props}>${label}</MenuButton>`}
      controls={[
        {
          name: "aria-expanded",
          type: "boolean",
          description: "메뉴가 열렸는지. 열리면 chevron이 뒤집힙니다.",
          control: (
            <PlaygroundSwitchControl
              label="aria-expanded"
              checked={expanded}
              onCheckedChange={setExpanded}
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
      state={{ "aria-expanded": expanded, disabled }}
      eventLogs={eventLogs}
      onReset={() => {
        setExpanded(false);
        setDisabled(false);
        setLabel(DEFAULT_LABEL);
        clearEventLogs();
      }}
    >
      <MenuButton
        aria-haspopup="menu"
        aria-expanded={expanded}
        disabled={disabled}
        onClick={() => {
          setExpanded((prev) => !prev);
          addEventLog("onClick");
        }}
      >
        {label}
      </MenuButton>
    </GuidePlayground>
  );
}

function SampleMenuButtonPage() {
  return (
    <div>
      <h1 className="guide-title">MenuButton Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<MenuButtonPlayground />}>
          <GuideBox
            title="기본"
            description="알약형 메뉴 열기 버튼(글자 + chevron-down). 펼쳐지는 메뉴는 포함하지 않으며, aria-haspopup·aria-expanded를 함께 넘깁니다."
            code={`<MenuButton aria-haspopup="menu" aria-expanded={false}>고객 선택</MenuButton>
<MenuButton aria-haspopup="menu" aria-expanded>고객 선택</MenuButton>`}
          >
            <div className="flex flex-wrap items-center gap-4">
              <MenuButton aria-haspopup="menu" aria-expanded={false}>
                {DEFAULT_LABEL}
              </MenuButton>
              <MenuButton aria-haspopup="menu" aria-expanded>
                {DEFAULT_LABEL}
              </MenuButton>
            </div>
          </GuideBox>

          <GuideBox
            title="disabled"
            description="사용할 수 없는 상태는 disabled 속성으로 표시합니다. (투명도 40%)"
            code={`<MenuButton aria-haspopup="menu" aria-expanded={false} disabled>고객 선택</MenuButton>`}
          >
            <MenuButton aria-haspopup="menu" aria-expanded={false} disabled>
              {DEFAULT_LABEL}
            </MenuButton>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleMenuButtonPage;
