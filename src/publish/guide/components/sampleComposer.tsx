import { useState } from "react";

import { Composer } from "@/components/patterns";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_PLACEHOLDER = "어떤 도움을 드릴까요?";

function buildPlaygroundCode({
  placeholder,
  disabled,
}: {
  placeholder: string;
  disabled: boolean;
}) {
  const props = [
    "value={value}",
    "onValueChange={setValue}",
    "onSubmit={handleSubmitComposer}",
    placeholder !== DEFAULT_PLACEHOLDER ? `placeholder="${placeholder}"` : "",
    disabled ? "disabled" : "",
  ]
    .filter(Boolean)
    .join("\n  ");
  return `<Composer\n  ${props}\n/>`;
}

function ComposerPlayground() {
  const [value, setValue] = useState("");
  const [placeholder, setPlaceholder] = useState(DEFAULT_PLACEHOLDER);
  const [disabled, setDisabled] = useState(false);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      code={buildPlaygroundCode({ placeholder, disabled })}
      controls={[
        {
          name: "value",
          type: "string",
          description: "입력값 (제어형). 값이 있으면 전송 버튼이 켜집니다 (Figma state=active).",
          control: (
            <PlaygroundTextControl label="value" value={value} onValueChange={setValue} />
          ),
        },
        {
          name: "placeholder",
          type: "string",
          description: "입력 안내 문구",
          control: (
            <PlaygroundTextControl
              label="placeholder"
              value={placeholder}
              onValueChange={setPlaceholder}
            />
          ),
        },
        {
          name: "disabled",
          type: "boolean",
          description: "입력·버튼 전체 비활성",
          control: (
            <PlaygroundSwitchControl
              label="disabled"
              checked={disabled}
              onCheckedChange={setDisabled}
            />
          ),
        },
      ]}
      controlsNote="onSubmit · onAttach · onVoice · onValueChange는 State의 이벤트 로그에서 확인합니다."
      state={{ value, placeholder, disabled }}
      eventLogs={eventLogs}
      onReset={() => {
        setValue("");
        setPlaceholder(DEFAULT_PLACEHOLDER);
        setDisabled(false);
        clearEventLogs();
      }}
    >
      <Composer
        value={value}
        onValueChange={(next) => {
          setValue(next);
          addEventLog("onValueChange", next);
        }}
        onSubmit={(next) => {
          addEventLog("onSubmit", next);
          setValue("");
        }}
        onAttach={() => addEventLog("onAttach")}
        onVoice={() => addEventLog("onVoice")}
        placeholder={placeholder}
        disabled={disabled}
      />
    </GuidePlayground>
  );
}

function SampleComposerPage() {
  return (
    <div>
      <h1 className="guide-title">Composer Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<ComposerPlayground />}>
          <GuideBox
            title="기본 (비어 있음)"
            description="첨부(+) · 입력 · 음성 · 전송. 값이 비어 있으면 전송 버튼은 disabled(bg/disabled)입니다. 최대 폭은 --size-content(760)이고 그 안에서는 부모 폭을 따릅니다."
            code={`<Composer onSubmit={handleSubmitComposer} />`}
          >
            <Composer />
          </GuideBox>

          <GuideBox
            title="입력 중 (Figma state=active)"
            description="값이 있으면 전송 버튼이 자동으로 켜집니다. state Prop은 없습니다. Enter로도 전송되고, 비제어형이면 전송 후 입력이 비워집니다."
            code={`<Composer defaultValue="어떤 도움을 드릴까요?" onSubmit={handleSubmitComposer} />`}
          >
            <Composer defaultValue="어떤 도움을 드릴까요?" />
          </GuideBox>

          <GuideBox
            title="disabled"
            description="응답을 기다리는 동안 등 입력을 막을 때 씁니다."
            code={`<Composer disabled />`}
          >
            <Composer disabled />
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleComposerPage;
