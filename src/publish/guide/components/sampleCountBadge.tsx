import { useState } from "react";

import { CountBadge } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";

type CountBadgeTone = "brand" | "brand-strong" | "brand-subtle";

const TONE_OPTIONS: CountBadgeTone[] = ["brand", "brand-strong", "brand-subtle"];
const DEFAULT_COUNT = "1";

function buildPlaygroundCode(tone: CountBadgeTone, count: string) {
  const toneProp = tone !== "brand" ? ` tone="${tone}"` : "";
  return `<CountBadge${toneProp} count={${JSON.stringify(count)}} />`;
}

function CountBadgePlayground() {
  const [tone, setTone] = useState<CountBadgeTone>("brand");
  const [count, setCount] = useState(DEFAULT_COUNT);

  return (
    <GuidePlayground
      code={buildPlaygroundCode(tone, count)}
      controls={[
        {
          name: "tone",
          type: '"brand" | "brand-strong" | "brand-subtle"',
          description: "의미 색의 진하기 (docs/component_token.md 3장)",
          control: (
            <PlaygroundRadioControl
              label="tone"
              value={tone}
              options={TONE_OPTIONS}
              onValueChange={(next) => setTone(next as CountBadgeTone)}
            />
          ),
        },
        {
          name: "count",
          type: "number | string",
          description: "표시할 숫자 (Figma count)",
          control: (
            <PlaygroundTextControl
              label="count"
              value={count}
              onValueChange={setCount}
            />
          ),
        },
      ]}
      controlsNote="CountBadge는 이벤트가 없는 표시용 컴포넌트라 이벤트 로그를 두지 않았습니다."
      state={{ tone, count }}
      onReset={() => {
        setTone("brand");
        setCount(DEFAULT_COUNT);
      }}
    >
      <CountBadge tone={tone} count={count} />
    </GuidePlayground>
  );
}

function SampleCountBadgePage() {
  return (
    <div>
      <h1 className="guide-title">CountBadge Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<CountBadgePlayground />}>
          <GuideBox
            title="tone"
            description="brand(기본) · brand-strong(진하게) · brand-subtle(연하게). 높이 20px 원형 숫자 배지입니다."
            code={`<CountBadge count={1} />
<CountBadge tone="brand-strong" count={1} />
<CountBadge tone="brand-subtle" count={1} />`}
          >
            <div className="flex flex-wrap items-center gap-4">
              {TONE_OPTIONS.map((tone) => (
                <CountBadge key={tone} tone={tone} count={1} />
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="여러 자리 숫자"
            description="두 자리 이상이면 좌우로 늘어납니다. 높이는 20px 그대로입니다."
            code={`<CountBadge count={12} />
<CountBadge count="99+" />`}
          >
            <div className="flex flex-wrap items-center gap-4">
              {TONE_OPTIONS.map((tone) => (
                <div key={tone} className="flex items-center gap-2">
                  <CountBadge tone={tone} count={12} />
                  <CountBadge tone={tone} count="99+" />
                </div>
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="글자와 함께"
            description="무엇의 개수인지 알 수 있게 글자 옆에 둡니다."
            code={`<span className="flex items-center gap-2">
  오늘 할 일 <CountBadge count={3} />
</span>`}
          >
            <span className="flex items-center gap-2">
              오늘 할 일 <CountBadge count={3} />
            </span>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleCountBadgePage;
