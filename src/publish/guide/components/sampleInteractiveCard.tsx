import { useState } from "react";

import { InteractiveCard } from "@/components/patterns";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_LABEL = "설계안 A";
const DEFAULT_TEXT = "보장 강화형 · 182,000원";

const PLAN_OPTIONS = [
  { id: "a", label: "설계안 A", text: "보장 강화형 · 182,000원" },
  { id: "b", label: "설계안 B", text: "보험료 절감형 · 146,000원" },
];

function InteractiveCardPlayground() {
  const [label, setLabel] = useState(DEFAULT_LABEL);
  const [text, setText] = useState(DEFAULT_TEXT);
  const [selected, setSelected] = useState(false);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      code={`<InteractiveCard
  label="${label}"
  text="${text}"${selected ? "\n  selected" : ""}
  onClick={handleClickPlan}
/>`}
      controls={[
        {
          name: "label",
          type: "ReactNode",
          description: "위 작은 글자 (Figma label)",
          control: <PlaygroundTextControl label="label" value={label} onValueChange={setLabel} />,
        },
        {
          name: "text",
          type: "ReactNode",
          description: "아래 본문 글자 (Figma text)",
          control: <PlaygroundTextControl label="text" value={text} onValueChange={setText} />,
        },
        {
          name: "selected",
          type: "boolean",
          description: "선택됨 (Figma state=active) → aria-pressed",
          control: (
            <PlaygroundSwitchControl
              label="selected"
              checked={selected}
              onCheckedChange={setSelected}
            />
          ),
        },
      ]}
      controlsNote="actionLabel(기본 캔버스 보기) · selectedLabel(기본 선택됨) · icon은 기본값으로 둡니다."
      state={{ label, text, selected }}
      eventLogs={eventLogs}
      onReset={() => {
        setLabel(DEFAULT_LABEL);
        setText(DEFAULT_TEXT);
        setSelected(false);
        clearEventLogs();
      }}
    >
      <InteractiveCard
        label={label}
        text={text}
        selected={selected}
        onClick={() => {
          setSelected((prev) => !prev);
          addEventLog("onClick");
        }}
      />
    </GuidePlayground>
  );
}

function SampleInteractiveCardPage() {
  const [selectedId, setSelectedId] = useState("a");

  return (
    <div>
      <h1 className="guide-title">InteractiveCard Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<InteractiveCardPlayground />}>
          <GuideBox
            title="기본 · 선택됨"
            description="카드 전체가 버튼입니다. selected면 테두리 border/brand, 그림자 shadow/brand, 오른쪽 글자가 '선택됨'(text/brand)으로 바뀝니다."
            code={`<InteractiveCard label="설계안 A" text="보장 강화형 · 182,000원" />
<InteractiveCard label="설계안 A" text="보장 강화형 · 182,000원" selected />`}
          >
            <div className="flex flex-col gap-4">
              <InteractiveCard label={DEFAULT_LABEL} text={DEFAULT_TEXT} />
              <InteractiveCard label={DEFAULT_LABEL} text={DEFAULT_TEXT} selected />
            </div>
          </GuideBox>

          <GuideBox
            title="하나 고르기 (사용 예)"
            description="선택 상태는 부모가 관리합니다. 목록은 ul/li로 감쌉니다."
            code={`const [selectedId, setSelectedId] = useState("a");

<ul className="flex flex-col gap-3">
  {plans.map((plan) => (
    <li key={plan.id}>
      <InteractiveCard
        label={plan.label}
        text={plan.text}
        selected={selectedId === plan.id}
        onClick={() => setSelectedId(plan.id)}
      />
    </li>
  ))}
</ul>`}
          >
            <ul className="flex flex-col gap-3">
              {PLAN_OPTIONS.map((plan) => (
                <li key={plan.id}>
                  <InteractiveCard
                    label={plan.label}
                    text={plan.text}
                    selected={selectedId === plan.id}
                    onClick={() => setSelectedId(plan.id)}
                  />
                </li>
              ))}
            </ul>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleInteractiveCardPage;
