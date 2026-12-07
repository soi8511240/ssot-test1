import { useState } from "react";

import { LinkButton } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

type LinkButtonTone = "neutral" | "brand";

const TONE_OPTIONS: LinkButtonTone[] = ["neutral", "brand"];
const DEFAULT_LABEL = "상담 브리핑 보기";

function LinkButtonPlayground() {
  const [tone, setTone] = useState<LinkButtonTone>("neutral");
  const [disabled, setDisabled] = useState(false);
  const [label, setLabel] = useState(DEFAULT_LABEL);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  const props = [
    tone !== "neutral" ? `tone="${tone}"` : "",
    disabled ? "disabled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <GuidePlayground
      code={`<LinkButton${props ? ` ${props}` : ""}>${label}</LinkButton>`}
      controls={[
        {
          name: "tone",
          type: '"neutral" | "brand"',
          description: "글자 색 (docs/component_token.md 3장)",
          control: (
            <PlaygroundRadioControl
              label="tone"
              value={tone}
              options={TONE_OPTIONS}
              onValueChange={(next) => setTone(next as LinkButtonTone)}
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
      state={{ tone, disabled }}
      eventLogs={eventLogs}
      onReset={() => {
        setTone("neutral");
        setDisabled(false);
        setLabel(DEFAULT_LABEL);
        clearEventLogs();
      }}
    >
      <LinkButton
        tone={tone}
        disabled={disabled}
        onClick={() => addEventLog("onClick")}
      >
        {label}
      </LinkButton>
    </GuidePlayground>
  );
}

function SampleLinkButtonPage() {
  return (
    <div>
      <h1 className="guide-title">LinkButton Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<LinkButtonPlayground />}>
          <GuideBox
            title="tone"
            description="neutral(기본, text/tertiary) · brand(강조, text/brand). 글자 뒤에 chevron-right 16px이 붙습니다."
            code={`<LinkButton>상담 브리핑 보기</LinkButton>
<LinkButton tone="brand">상담 브리핑 보기</LinkButton>`}
          >
            <div className="flex flex-col items-start gap-4">
              {TONE_OPTIONS.map((tone) => (
                <LinkButton key={tone} tone={tone}>
                  {DEFAULT_LABEL}
                </LinkButton>
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="링크 (asChild)"
            description="페이지 이동은 asChild로 링크(a, 라우터 Link)에 모양을 입힙니다. chevron은 링크 안 글자 뒤에 붙습니다."
            code={`<LinkButton asChild tone="brand">
  <a href="#link-button">상담 브리핑 보기</a>
</LinkButton>`}
          >
            <LinkButton asChild tone="brand">
              <a href="#link-button">{DEFAULT_LABEL}</a>
            </LinkButton>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleLinkButtonPage;
