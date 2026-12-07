import { useState } from "react";

import { IconToggle } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundSwitchControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

function buildPlaygroundCode(checked: boolean, disabled: boolean) {
  const props = [
    "checked={checked}",
    "onCheckedChange={setChecked}",
    disabled ? "disabled" : "",
    'aria-label="음성 AI"',
  ]
    .filter(Boolean)
    .map((prop) => `  ${prop}`)
    .join("\n");
  return `const [checked, setChecked] = useState(${checked});

<IconToggle
${props}
/>`;
}

/** IconToggle Playground (이 페이지에서만 사용) */
function IconTogglePlayground() {
  const [checked, setChecked] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      description="Controls에서 Props를 바꾸면 미리보기와 코드가 바로 바뀝니다. 미리보기 버튼을 눌러도 Controls의 checked가 함께 바뀝니다(제어형)."
      code={buildPlaygroundCode(checked, disabled)}
      controls={[
        {
          name: "checked",
          type: "boolean",
          description: "켜짐 여부 (Figma checked, onCheckedChange와 함께 제어형)",
          control: (
            <PlaygroundSwitchControl
              label="checked"
              checked={checked}
              onCheckedChange={setChecked}
            />
          ),
        },
        {
          name: "disabled",
          type: "boolean",
          description: "사용할 수 없는 상태 (Figma에 없음. 투명도 40%)",
          control: (
            <PlaygroundSwitchControl
              label="disabled"
              checked={disabled}
              onCheckedChange={setDisabled}
            />
          ),
        },
      ]}
      controlsNote="icon 기본값은 Figma와 같은 speak-ai입니다. aria-label은 필수입니다(무엇을 켜고 끄는지)."
      state={{ checked, disabled, icon: "speak-ai", "aria-label": "음성 AI" }}
      eventLogs={eventLogs}
      onReset={() => {
        setChecked(false);
        setDisabled(false);
        clearEventLogs();
      }}
    >
      <IconToggle
        checked={checked}
        disabled={disabled}
        onCheckedChange={(next) => {
          setChecked(next);
          addEventLog("onCheckedChange", next);
        }}
        aria-label="음성 AI"
      />
    </GuidePlayground>
  );
}

function SampleIconTogglePage() {
  return (
    <div>
      <h1 className="guide-title">IconToggle Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<IconTogglePlayground />}>
          <GuideBox
            title="checked"
            description="Figma IconToggle 36px의 checked true / false 모양입니다. 켜지면 흰 배경 + 브랜드 그라데이션 테두리, 꺼지면 회색 배경 + 흰 아이콘입니다."
            code={`<IconToggle defaultChecked aria-label="음성 AI" />
<IconToggle aria-label="음성 AI" />`}
          >
            <div className="flex items-center gap-6">
              <IconToggle defaultChecked aria-label="음성 AI" />
              <IconToggle aria-label="음성 AI" />
            </div>
          </GuideBox>

          <GuideBox
            title="disabled"
            description="사용할 수 없는 상태입니다. Figma에 disabled 모양이 없어 투명도 40%로 표시합니다."
            code={`<IconToggle defaultChecked disabled aria-label="음성 AI" />
<IconToggle disabled aria-label="음성 AI" />`}
          >
            <div className="flex items-center gap-6">
              <IconToggle defaultChecked disabled aria-label="음성 AI" />
              <IconToggle disabled aria-label="음성 AI" />
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export { SampleIconTogglePage };
export default SampleIconTogglePage;
