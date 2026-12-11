import { useState } from "react";

import { WorkItem } from "@/components/patterns";
import type { WorkItemStatus } from "@/components/patterns/WorkItem/WorkItem";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const STATUS_OPTIONS: WorkItemStatus[] = ["active", "warning", "success"];
const DEFAULT_TITLE = "김민지 · 갱신 상담 준비";
const DEFAULT_CAPTION = "상담 브리핑 완료 · 어제";

function WorkItemPlayground() {
  const [status, setStatus] = useState<WorkItemStatus>("active");
  const [active, setActive] = useState(false);
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [caption, setCaption] = useState(DEFAULT_CAPTION);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  const props = [
    `title="${title}"`,
    `caption="${caption}"`,
    status !== "active" ? `status="${status}"` : "",
    active ? "selected" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <GuidePlayground
      code={`<WorkItem ${props} />`}
      controls={[
        {
          name: "status",
          type: '"active" | "warning" | "success"',
          description: "캡션 앞 StatusDot 색",
          control: (
            <PlaygroundRadioControl
              label="status"
              value={status}
              options={STATUS_OPTIONS}
              onValueChange={(next) => setStatus(next as WorkItemStatus)}
            />
          ),
        },
        {
          name: "selected",
          type: "boolean",
          description: "현재 열린 업무 (Figma state=active) → aria-current=\"page\"",
          control: (
            <PlaygroundSwitchControl
              label="selected"
              checked={active}
              onCheckedChange={setActive}
            />
          ),
        },
        {
          name: "title",
          type: "string",
          description: "1줄 제목 (고객 · 목적)",
          control: (
            <PlaygroundTextControl
              label="title"
              value={title}
              onValueChange={setTitle}
            />
          ),
        },
        {
          name: "caption",
          type: "string",
          description: "2줄 캡션 (상태 · 날짜)",
          control: (
            <PlaygroundTextControl
              label="caption"
              value={caption}
              onValueChange={setCaption}
            />
          ),
        },
      ]}
      state={{ status, active }}
      eventLogs={eventLogs}
      onReset={() => {
        setStatus("active");
        setActive(false);
        setTitle(DEFAULT_TITLE);
        setCaption(DEFAULT_CAPTION);
        clearEventLogs();
      }}
    >
      <div className="w-[264px]">
        <WorkItem
          title={title}
          caption={caption}
          status={status}
          selected={active}
          onClick={() => addEventLog("onClick")}
        />
      </div>
    </GuidePlayground>
  );
}

function SampleWorkItemPage() {
  return (
    <div>
      <h1 className="guide-title">WorkItem Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<WorkItemPlayground />}>
          <GuideBox
            title="기본 · selected"
            description="사이드바 '진행 중인 업무' 항목 (높이 64). 1줄 제목, 2줄 StatusDot + 캡션. 마우스를 올리면 bg/subtle, 현재 업무(active)는 bg/brand-subtle입니다."
            code={`<WorkItem title="김민지 · 갱신 상담 준비" caption="상담 브리핑 완료 · 어제" selected />
<WorkItem title="박준호 · 신규 설계" caption="설계안 검토 필요 · 오늘" status="warning" />`}
          >
            <div className="flex w-[264px] flex-col">
              <WorkItem title={DEFAULT_TITLE} caption={DEFAULT_CAPTION} selected />
              <WorkItem
                title="박준호 · 신규 설계"
                caption="설계안 검토 필요 · 오늘"
                status="warning"
              />
            </div>
          </GuideBox>

          <GuideBox
            title="status"
            description="StatusDot 색: active(info) · warning · success. 캡션에 상태가 글자로 없으면 statusLabel로 대체 텍스트를 줍니다."
            code={`<WorkItem title="…" caption="…" status="active" />
<WorkItem title="…" caption="…" status="warning" />
<WorkItem title="…" caption="…" status="success" />`}
          >
            <div className="flex w-[264px] flex-col">
              {STATUS_OPTIONS.map((status) => (
                <WorkItem
                  key={status}
                  title={DEFAULT_TITLE}
                  caption={DEFAULT_CAPTION}
                  status={status}
                />
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="링크 (asChild)"
            description="페이지 이동은 asChild로 내용 없는 링크에 모양과 내용을 입힙니다."
            code={`<WorkItem asChild title="김민지 · 갱신 상담 준비" caption="상담 브리핑 완료 · 어제">
  <a href="#work-item-link" />
</WorkItem>`}
          >
            <div className="w-[264px]">
              <WorkItem asChild title={DEFAULT_TITLE} caption={DEFAULT_CAPTION}>
                <a href="#work-item-link" />
              </WorkItem>
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleWorkItemPage;
