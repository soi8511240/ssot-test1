import { useState } from "react";

import { EvidenceCard } from "@/components/patterns";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_TEXT = "최근 3개월 이생명 FC 상담 42건 · 지점 상위 FC 패턴 비교";
const DETAIL_TEXT =
  "상담 42건 중 갱신 안내 후 7일 안에 재상담한 경우 계약 유지율이 18%p 높았습니다. 지점 상위 FC 5명은 첫 상담에서 보장 분석표를 함께 보여 주었습니다.";

function EvidenceCardPlayground() {
  const [text, setText] = useState(DEFAULT_TEXT);
  const [open, setOpen] = useState(false);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      code={`<EvidenceCard
  text="${text}"
  open={open}
  onOpenChange={setOpen}
>
  자세한 근거 …
</EvidenceCard>`}
      controls={[
        {
          name: "text",
          type: "ReactNode",
          description: "근거 문장 (Figma text)",
          control: <PlaygroundTextControl label="text" value={text} onValueChange={setText} />,
        },
        {
          name: "open",
          type: "boolean",
          description: "펼침 상태 (제어형). 비제어형은 defaultOpen",
          control: (
            <PlaygroundSwitchControl label="open" checked={open} onCheckedChange={setOpen} />
          ),
        },
      ]}
      state={{ text, open }}
      eventLogs={eventLogs}
      onReset={() => {
        setText(DEFAULT_TEXT);
        setOpen(false);
        clearEventLogs();
      }}
    >
      <EvidenceCard
        text={text}
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          addEventLog("onOpenChange", next);
        }}
      >
        {DETAIL_TEXT}
      </EvidenceCard>
    </GuidePlayground>
  );
}

function SampleEvidenceCardPage() {
  return (
    <div>
      <h1 className="guide-title">EvidenceCard Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<EvidenceCardPlayground />}>
          <GuideBox
            title="기본 (펼치기)"
            description="아이콘 + 근거 문장 + 펼치기 아이콘 버튼(Button iconOnly). children이 펼쳐지는 자세한 근거입니다. 접고 펴기는 공통 Accordion(항목 1개)이 처리합니다."
            code={`<EvidenceCard text="최근 3개월 이생명 FC 상담 42건 · 지점 상위 FC 패턴 비교">
  상담 42건 중 …
</EvidenceCard>`}
          >
            <EvidenceCard text={DEFAULT_TEXT}>{DETAIL_TEXT}</EvidenceCard>
          </GuideBox>

          <GuideBox
            title="처음부터 펼침 (defaultOpen)"
            description="꼭 읽어야 하는 근거는 처음부터 펼쳐 둡니다."
            code={`<EvidenceCard text="…" defaultOpen>
  상담 42건 중 …
</EvidenceCard>`}
          >
            <EvidenceCard text={DEFAULT_TEXT} defaultOpen>
              {DETAIL_TEXT}
            </EvidenceCard>
          </GuideBox>

          <GuideBox
            title="펼칠 내용 없음"
            description="children이 없으면 펼치기 버튼을 그리지 않습니다."
            code={`<EvidenceCard text="최근 3개월 이생명 FC 상담 42건" />`}
          >
            <EvidenceCard text="최근 3개월 이생명 FC 상담 42건" />
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleEvidenceCardPage;
