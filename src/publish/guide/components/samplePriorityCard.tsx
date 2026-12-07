import { useState } from "react";

import { PriorityCard } from "@/components/patterns";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_ORDER = "1";
const DEFAULT_TEXT = "김민지 고객 갱신 상담";
const DEFAULT_LINK_LABEL = "상담 브리핑 보기";

function PriorityCardPlayground() {
  const [order, setOrder] = useState(DEFAULT_ORDER);
  const [text, setText] = useState(DEFAULT_TEXT);
  const [linkLabel, setLinkLabel] = useState(DEFAULT_LINK_LABEL);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      code={`<PriorityCard
  order={${order}}
  text="${text}"
  linkLabel="${linkLabel}"
  onLinkClick={handleClickBriefing}
/>`}
      controls={[
        {
          name: "order",
          type: "number | string",
          description: "순번 (CountBadge count)",
          control: <PlaygroundTextControl label="order" value={order} onValueChange={setOrder} />,
        },
        {
          name: "text",
          type: "ReactNode",
          description: "할 일 (Figma text)",
          control: <PlaygroundTextControl label="text" value={text} onValueChange={setText} />,
        },
        {
          name: "linkLabel",
          type: "ReactNode",
          description: "바로가기 글자 (LinkButton). 비우면 그리지 않습니다.",
          control: (
            <PlaygroundTextControl
              label="linkLabel"
              value={linkLabel}
              onValueChange={setLinkLabel}
            />
          ),
        },
      ]}
      controlsNote="linkHref를 주면 LinkButton이 <a href>로 그려집니다 (Samples 탭 참고)."
      state={{ order, text, linkLabel }}
      eventLogs={eventLogs}
      onReset={() => {
        setOrder(DEFAULT_ORDER);
        setText(DEFAULT_TEXT);
        setLinkLabel(DEFAULT_LINK_LABEL);
        clearEventLogs();
      }}
    >
      <PriorityCard
        order={order}
        text={text}
        linkLabel={linkLabel}
        onLinkClick={() => addEventLog("onLinkClick")}
      />
    </GuidePlayground>
  );
}

function SamplePriorityCardPage() {
  return (
    <div>
      <h1 className="guide-title">PriorityCard Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<PriorityCardPlayground />}>
          <GuideBox
            title="기본"
            description="순번 CountBadge + 할 일 + 바로가기 LinkButton(neutral). 테두리 border/brand, 그림자 shadow/brand."
            code={`<PriorityCard
  order={1}
  text="김민지 고객 갱신 상담"
  linkLabel="상담 브리핑 보기"
  onLinkClick={handleClickBriefing}
/>`}
          >
            <PriorityCard order={1} text={DEFAULT_TEXT} linkLabel={DEFAULT_LINK_LABEL} />
          </GuideBox>

          <GuideBox
            title="우선순위 목록 (링크 이동)"
            description="순서가 있는 목록이므로 ol/li로 감쌉니다. 페이지 이동은 linkHref를 줍니다."
            code={`<ol className="flex flex-col gap-3">
  <li><PriorityCard order={1} text="김민지 고객 갱신 상담" linkLabel="상담 브리핑 보기" linkHref="#briefing-1" /></li>
  <li><PriorityCard order={2} text="정다영 고객 설계안 확정" linkLabel="설계안 보기" linkHref="#plan-2" /></li>
</ol>`}
          >
            <ol className="flex flex-col gap-3">
              <li>
                <PriorityCard
                  order={1}
                  text={DEFAULT_TEXT}
                  linkLabel={DEFAULT_LINK_LABEL}
                  linkHref="#briefing-1"
                />
              </li>
              <li>
                <PriorityCard
                  order={2}
                  text="정다영 고객 설계안 확정"
                  linkLabel="설계안 보기"
                  linkHref="#plan-2"
                />
              </li>
              <li>
                <PriorityCard order={3} text="이번 주 실적 보고서 제출" />
              </li>
            </ol>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SamplePriorityCardPage;
