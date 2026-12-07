import { useState } from "react";

import { QuickItem, SectionLabel } from "@/components/patterns";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";

const DEFAULT_LABEL = "진행 중인 업무";

function SectionLabelPlayground() {
  const [label, setLabel] = useState(DEFAULT_LABEL);

  return (
    <GuidePlayground
      code={`<SectionLabel label="${label}" />`}
      controls={[
        {
          name: "label",
          type: "string",
          description: "그룹 제목 글자",
          control: (
            <PlaygroundTextControl
              label="label"
              value={label}
              onValueChange={setLabel}
            />
          ),
        },
      ]}
      state={{ label }}
      onReset={() => setLabel(DEFAULT_LABEL)}
    >
      <div className="w-[264px]">
        <SectionLabel label={label} />
      </div>
    </GuidePlayground>
  );
}

function SampleSectionLabelPage() {
  return (
    <div>
      <h1 className="guide-title">SectionLabel Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<SectionLabelPlayground />}>
          <GuideBox
            title="기본"
            description="사이드바 그룹 제목 (높이 36, label/md-regular, text/tertiary). 누를 수 없는 표시 전용입니다."
            code={`<SectionLabel label="진행 중인 업무" />`}
          >
            <div className="w-[264px]">
              <SectionLabel label={DEFAULT_LABEL} />
            </div>
          </GuideBox>

          <GuideBox
            title="그룹과 연결"
            description="id를 주고 목록의 aria-labelledby로 연결하면 화면낭독기가 그룹 이름을 읽습니다."
            code={`<SectionLabel id="quick-title" label="최근 빠른 대화" />
<ul aria-labelledby="quick-title">
  <li><QuickItem>실손보험 면책기간 문의</QuickItem></li>
</ul>`}
          >
            <div className="w-[264px]">
              <SectionLabel id="sample-quick-title" label="최근 빠른 대화" />
              <ul aria-labelledby="sample-quick-title">
                <li>
                  <QuickItem>실손보험 면책기간 문의</QuickItem>
                </li>
              </ul>
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleSectionLabelPage;
