import { useState } from "react";

import { StatusDot } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";

type StatusDotStatus = "active" | "warning" | "success";

const STATUS_OPTIONS: StatusDotStatus[] = ["active", "warning", "success"];
const STATUS_LABEL: Record<StatusDotStatus, string> = {
  active: "진행 중",
  warning: "확인 필요",
  success: "완료",
};

function buildPlaygroundCode(status: StatusDotStatus, label: string) {
  const props = [
    status !== "active" ? `status="${status}"` : "",
    label ? `label="${label}"` : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `<StatusDot${props ? ` ${props}` : ""} />`;
}

function StatusDotPlayground() {
  const [status, setStatus] = useState<StatusDotStatus>("active");
  const [label, setLabel] = useState("");

  return (
    <GuidePlayground
      code={buildPlaygroundCode(status, label)}
      controls={[
        {
          name: "status",
          type: '"active" | "warning" | "success"',
          description: "업무 데이터 상태 (docs/component_token.md 7.2)",
          control: (
            <PlaygroundRadioControl
              label="status"
              value={status}
              options={STATUS_OPTIONS}
              onValueChange={(next) => setStatus(next as StatusDotStatus)}
            />
          ),
        },
        {
          name: "label",
          type: "string",
          description: "화면낭독기용 대체 텍스트 (화면에는 보이지 않음). 비우면 장식(aria-hidden)",
          control: (
            <PlaygroundTextControl
              label="label"
              value={label}
              onValueChange={setLabel}
            />
          ),
        },
      ]}
      controlsNote="StatusDot은 이벤트가 없는 표시용 컴포넌트라 이벤트 로그를 두지 않았습니다."
      state={{ status, label: label || undefined }}
      onReset={() => {
        setStatus("active");
        setLabel("");
      }}
    >
      <StatusDot status={status} label={label || undefined} />
    </GuidePlayground>
  );
}

function SampleStatusDotPage() {
  return (
    <div>
      <h1 className="guide-title">StatusDot Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<StatusDotPlayground />}>
          <GuideBox
            title="status"
            description="active(파랑, status-info) · warning(노랑) · success(초록). 8px 점입니다."
            code={`<StatusDot status="active" />
<StatusDot status="warning" />
<StatusDot status="success" />`}
          >
            <div className="flex flex-wrap items-center gap-6">
              {STATUS_OPTIONS.map((status) => (
                <StatusDot key={status} status={status} />
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="글자와 함께 (권장)"
            description="색만으로 상태를 알리지 않도록 상태 글자를 옆에 보여 줍니다. 글자가 보이면 점은 장식이라 label을 주지 않습니다."
            code={`<span className="flex items-center gap-2">
  <StatusDot status="warning" />
  확인 필요
</span>`}
          >
            <div className="flex flex-wrap items-center gap-6">
              {STATUS_OPTIONS.map((status) => (
                <span key={status} className="flex items-center gap-2">
                  <StatusDot status={status} />
                  {STATUS_LABEL[status]}
                </span>
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="점만 둘 때 (label)"
            description="옆에 상태 글자가 없으면 label로 대체 텍스트를 줍니다. 화면에는 보이지 않고 화면낭독기가 읽습니다."
            code={`<StatusDot status="success" label="완료" />`}
          >
            <div className="flex flex-wrap items-center gap-6">
              {STATUS_OPTIONS.map((status) => (
                <StatusDot
                  key={status}
                  status={status}
                  label={STATUS_LABEL[status]}
                />
              ))}
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleStatusDotPage;
