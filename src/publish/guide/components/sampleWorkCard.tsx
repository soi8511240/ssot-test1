import { useState } from "react";

import { WorkCard } from "@/components/patterns";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_TITLE = "정다영 · 종신보험 가입설계";
const DEFAULT_CAPTION = "설계안 비교 중 · 어제";
const DEFAULT_ACTION_LABEL = "이어서 진행";

function WorkCardPlayground() {
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [caption, setCaption] = useState(DEFAULT_CAPTION);
  const [actionLabel, setActionLabel] = useState(DEFAULT_ACTION_LABEL);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      code={`<WorkCard
  title="${title}"
  caption="${caption}"${actionLabel !== DEFAULT_ACTION_LABEL ? `\n  actionLabel="${actionLabel}"` : ""}
  actionAriaLabel="${title} ${actionLabel}"
  onAction={handleActionWork}
/>`}
      controls={[
        {
          name: "title",
          type: "ReactNode",
          description: "고객 · 업무명 (Figma title)",
          control: <PlaygroundTextControl label="title" value={title} onValueChange={setTitle} />,
        },
        {
          name: "caption",
          type: "ReactNode",
          description: "상태 · 날짜 (Figma caption). 비우면 그리지 않습니다.",
          control: (
            <PlaygroundTextControl label="caption" value={caption} onValueChange={setCaption} />
          ),
        },
        {
          name: "actionLabel",
          type: "string",
          description: "버튼 글자. 기본 \"이어서 진행\"",
          control: (
            <PlaygroundTextControl
              label="actionLabel"
              value={actionLabel}
              onValueChange={setActionLabel}
            />
          ),
        },
      ]}
      controlsNote="icon(IconName, 기본 plump-multiple-file 44px)은 고정 예시로 둡니다."
      state={{ title, caption, actionLabel }}
      eventLogs={eventLogs}
      onReset={() => {
        setTitle(DEFAULT_TITLE);
        setCaption(DEFAULT_CAPTION);
        setActionLabel(DEFAULT_ACTION_LABEL);
        clearEventLogs();
      }}
    >
      <WorkCard
        title={title}
        caption={caption}
        actionLabel={actionLabel}
        actionAriaLabel={`${title} ${actionLabel}`}
        onAction={() => addEventLog("onAction")}
      />
    </GuidePlayground>
  );
}

function SampleWorkCardPage() {
  return (
    <div>
      <h1 className="guide-title">WorkCard Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<WorkCardPlayground />}>
          <GuideBox
            title="기본"
            description="아이콘 + 제목·캡션 + [이어서 진행] Button(solid md). 바깥 상자는 공통 Card입니다. 최대 폭 --size-content(760)."
            code={`<WorkCard
  title="정다영 · 종신보험 가입설계"
  caption="설계안 비교 중 · 어제"
  actionAriaLabel="정다영 종신보험 가입설계 이어서 진행"
  onAction={handleActionWork}
/>`}
          >
            <WorkCard
              title={DEFAULT_TITLE}
              caption={DEFAULT_CAPTION}
              actionAriaLabel="정다영 종신보험 가입설계 이어서 진행"
            />
          </GuideBox>

          <GuideBox
            title="목록"
            description="여러 업무는 ul/li로 감싸고 카드마다 actionAriaLabel로 어느 업무인지 알려 줍니다."
            code={`<ul className="flex flex-col gap-3">
  <li><WorkCard title="…" caption="…" actionAriaLabel="… 이어서 진행" /></li>
</ul>`}
          >
            <ul className="flex flex-col gap-3">
              <li>
                <WorkCard
                  title={DEFAULT_TITLE}
                  caption={DEFAULT_CAPTION}
                  actionAriaLabel="정다영 종신보험 가입설계 이어서 진행"
                />
              </li>
              <li>
                <WorkCard
                  title="김민지 · 실손보험 갱신 상담"
                  caption="상담 준비 중 · 오늘"
                  actionAriaLabel="김민지 실손보험 갱신 상담 이어서 진행"
                />
              </li>
            </ul>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleWorkCardPage;
