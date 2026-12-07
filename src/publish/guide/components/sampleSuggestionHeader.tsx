import { useState } from "react";

import { InfoRow, SuggestionHeader } from "@/components/patterns";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";

const DEFAULT_TITLE = "업무로 시작할까요?";
const DEFAULT_BADGE_LABEL = "AI 제안";

function SuggestionHeaderPlayground() {
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [badgeLabel, setBadgeLabel] = useState(DEFAULT_BADGE_LABEL);

  return (
    <GuidePlayground
      code={`<SuggestionHeader title="${title}"${badgeLabel !== DEFAULT_BADGE_LABEL ? ` badgeLabel="${badgeLabel}"` : ""} />`}
      controls={[
        {
          name: "title",
          type: "ReactNode",
          description: "질문 (Figma title)",
          control: <PlaygroundTextControl label="title" value={title} onValueChange={setTitle} />,
        },
        {
          name: "badgeLabel",
          type: "ReactNode",
          description: "배지 글자. 기본 \"AI 제안\"",
          control: (
            <PlaygroundTextControl
              label="badgeLabel"
              value={badgeLabel}
              onValueChange={setBadgeLabel}
            />
          ),
        },
      ]}
      state={{ title, badgeLabel }}
      onReset={() => {
        setTitle(DEFAULT_TITLE);
        setBadgeLabel(DEFAULT_BADGE_LABEL);
      }}
    >
      <div className="max-w-[440px]">
        <SuggestionHeader title={title} badgeLabel={badgeLabel} />
      </div>
    </GuidePlayground>
  );
}

function SampleSuggestionHeaderPage() {
  return (
    <div>
      <h1 className="guide-title">SuggestionHeader Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<SuggestionHeaderPlayground />}>
          <GuideBox
            title="기본"
            description="AI 브랜드 아이콘(ai-filled 24) + 질문(text/brand) + Badge(tone brand). 폭은 부모를 따릅니다."
            code={`<SuggestionHeader title="업무로 시작할까요?" />`}
          >
            <div className="max-w-[440px]">
              <SuggestionHeader title={DEFAULT_TITLE} />
            </div>
          </GuideBox>

          <GuideBox
            title="제안 카드 머리 (InfoRow와 함께)"
            description="AI 제안 카드에서 머리 아래에 InfoRow 목록을 둡니다."
            code={`<div className="flex flex-col gap-4">
  <SuggestionHeader title="업무로 시작할까요?" />
  <dl className="flex flex-col gap-2">
    <InfoRow label="대상 고객" value="홍길동 (39세·남성·계약 2건)" />
    <InfoRow label="업무 유형" value="보장 분석" />
  </dl>
</div>`}
          >
            <div className="flex max-w-[440px] flex-col gap-4">
              <SuggestionHeader title={DEFAULT_TITLE} />
              <dl className="flex flex-col gap-2">
                <InfoRow label="대상 고객" value="홍길동 (39세·남성·계약 2건)" />
                <InfoRow label="업무 유형" value="보장 분석" />
              </dl>
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleSuggestionHeaderPage;
