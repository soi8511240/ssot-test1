import { Switch } from "@/components/ui";
import { useId, useState } from "react";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundSwitchControl,
  type GuidePlaygroundControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

/** 현재 컨트롤 값으로 사용 코드를 만듭니다. */
function buildPlaygroundCode(isChecked: boolean, isDisabled: boolean) {
  const props = [
    "checked={checked}",
    "onCheckedChange={setChecked}",
    isDisabled ? "disabled" : "",
    'aria-label="알림 받기"',
  ]
    .filter(Boolean)
    .map((prop) => `  ${prop}`)
    .join("\n");

  return `const [checked, setChecked] = useState(${isChecked});

<Switch
${props}
/>`;
}

/** Switch Playground (이 페이지에서만 사용) */
function SwitchPlayground() {
  const [isChecked, setIsChecked] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  const handleChangeSwitchChecked = (nextChecked: boolean) => {
    setIsChecked(nextChecked);
    addEventLog("onCheckedChange", nextChecked);
  };

  const handleClickReset = () => {
    setIsChecked(false);
    setIsDisabled(false);
    clearEventLogs();
  };

  const controls: GuidePlaygroundControl[] = [
    {
      name: "checked",
      type: "boolean",
      description: "켜짐 상태 (Figma checked, onCheckedChange와 함께 제어형)",
      control: (
        <PlaygroundSwitchControl
          label="checked"
          checked={isChecked}
          onCheckedChange={setIsChecked}
        />
      ),
    },
    {
      name: "disabled",
      type: "boolean",
      description: "비활성 (Figma에 없음. 투명도 40%)",
      control: (
        <PlaygroundSwitchControl
          label="disabled"
          checked={isDisabled}
          onCheckedChange={setIsDisabled}
        />
      ),
    },
  ];

  return (
    <GuidePlayground
      description="Controls에서 Props를 바꾸면 미리보기와 코드가 바로 바뀝니다. 미리보기 스위치를 눌러도 Controls의 checked가 함께 바뀝니다(제어형)."
      code={buildPlaygroundCode(isChecked, isDisabled)}
      controls={controls}
      controlsNote="Switch는 Figma 36 × 20 한 가지 크기만 있습니다. 이름은 aria-label 또는 <label htmlFor>로 붙입니다."
      state={{ checked: isChecked, disabled: isDisabled }}
      eventLogs={eventLogs}
      onReset={handleClickReset}
    >
      <Switch
        checked={isChecked}
        onCheckedChange={handleChangeSwitchChecked}
        disabled={isDisabled}
        aria-label="알림 받기"
      />
    </GuidePlayground>
  );
}

function SampleSwitchPage() {
  const alarmId = useId();
  const [alarm, setAlarm] = useState(true);

  return (
    <div className="guide-layout">
      <h1 className="guide-title">Switch Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<SwitchPlayground />}>
          <GuideBox
            title="checked"
            description="Figma Switch의 checked true / false 모양입니다."
            code={`<Switch defaultChecked aria-label="켜짐 예시" />
<Switch aria-label="꺼짐 예시" />`}
          >
            <div className="flex items-center gap-6">
              <Switch defaultChecked aria-label="켜짐 예시" />
              <Switch aria-label="꺼짐 예시" />
            </div>
          </GuideBox>

          <GuideBox
            title="label 연결 (제어형)"
            description="보이는 글자가 있으면 <label htmlFor>로 연결합니다. id는 useId()로 만듭니다."
            code={`const alarmId = useId();
const [alarm, setAlarm] = useState(true);

<div className="flex items-center gap-2">
  <Switch id={alarmId} checked={alarm} onCheckedChange={setAlarm} />
  <label htmlFor={alarmId}>알림 받기</label>
</div>`}
          >
            <div className="flex items-center gap-2">
              <Switch id={alarmId} checked={alarm} onCheckedChange={setAlarm} />
              <label htmlFor={alarmId} className="text-sm text-text-primary">
                알림 받기
              </label>
            </div>
          </GuideBox>

          <GuideBox
            title="disabled"
            description="바꿀 수 없는 설정입니다. Figma에 disabled 모양이 없어 투명도 40%로 표시합니다."
            code={`<Switch defaultChecked disabled aria-label="켜짐 비활성" />
<Switch disabled aria-label="꺼짐 비활성" />`}
          >
            <div className="flex items-center gap-6">
              <Switch defaultChecked disabled aria-label="켜짐 비활성" />
              <Switch disabled aria-label="꺼짐 비활성" />
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export { SampleSwitchPage };
export default SampleSwitchPage;
