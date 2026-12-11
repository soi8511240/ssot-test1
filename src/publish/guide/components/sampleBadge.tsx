import { useState } from "react";

import { Badge } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";

type BadgeTone = "ai" | "neutral" | "brand" | "danger" | "warning" | "success";
type BadgeShape = "round" | "square";

const TONE_OPTIONS: BadgeTone[] = [
  "ai",
  "neutral",
  "brand",
  "danger",
  "warning",
  "success",
];
const SHAPE_OPTIONS: BadgeShape[] = ["round", "square"];
const DEFAULT_LABEL = "빠른 대화";

/** tone별 예시 글자 */
const TONE_LABEL: Record<BadgeTone, string> = {
  ai: "AI 요약",
  neutral: "빠른 대화",
  brand: "AI 제안",
  danger: "실패",
  warning: "대기",
  success: "완료",
};

function buildPlaygroundCode(tone: BadgeTone, shape: BadgeShape, label: string) {
  const props = [
    tone !== "neutral" ? `tone="${tone}"` : "",
    shape !== "round" ? `shape="${shape}"` : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `<Badge${props ? ` ${props}` : ""}>${label}</Badge>`;
}

/** Badge Playground (이 페이지에서만 사용) */
function BadgePlayground() {
  const [tone, setTone] = useState<BadgeTone>("neutral");
  const [shape, setShape] = useState<BadgeShape>("round");
  const [label, setLabel] = useState(DEFAULT_LABEL);

  return (
    <GuidePlayground
      description="Controls에서 Props를 바꾸면 미리보기와 코드가 바로 바뀝니다. Badge는 누를 수 있는 기능이 없어 이벤트 로그가 없습니다."
      code={buildPlaygroundCode(tone, shape, label)}
      controls={[
        {
          name: "tone",
          type: '"ai" | "neutral" | "brand" | "danger" | "warning" | "success"',
          description: "의미 색 (docs/component_token.md 3장)",
          control: (
            <PlaygroundRadioControl
              label="tone"
              value={tone}
              options={TONE_OPTIONS}
              onValueChange={(next) => setTone(next as BadgeTone)}
            />
          ),
        },
        {
          name: "shape",
          type: '"round" | "square"',
          description: "round 높이 24 / square 높이 20 (docs/component_token.md 6장)",
          control: (
            <PlaygroundRadioControl
              label="shape"
              value={shape}
              options={SHAPE_OPTIONS}
              onValueChange={(next) => setShape(next as BadgeShape)}
            />
          ),
        },
        {
          name: "children",
          type: "ReactNode",
          description: "배지 글자 (Figma label)",
          control: (
            <PlaygroundTextControl
              label="children"
              value={label}
              onValueChange={setLabel}
            />
          ),
        },
      ]}
      state={{ tone, shape }}
      onReset={() => {
        setTone("neutral");
        setShape("round");
        setLabel(DEFAULT_LABEL);
      }}
    >
      <Badge tone={tone} shape={shape}>
        {label}
      </Badge>
    </GuidePlayground>
  );
}

function SampleBadgePage() {
  return (
    <div>
      <h1 className="guide-title">Badge Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<BadgePlayground />}>
          <GuideBox
            title="tone (shape=round)"
            description="ai(AI에서 온 것) · neutral(대화 유형 등 중립 분류) · brand(AI 제안 강조) · danger · warning · success(데이터 상태). 기본 외형은 round(높이 24)입니다."
            code={`<Badge tone="ai">AI 요약</Badge>
<Badge>빠른 대화</Badge>
<Badge tone="brand">AI 제안</Badge>
<Badge tone="danger">실패</Badge>
<Badge tone="warning">대기</Badge>
<Badge tone="success">완료</Badge>`}
          >
            <div className="flex flex-wrap items-center gap-2">
              {TONE_OPTIONS.map((tone) => (
                <Badge key={tone} tone={tone}>
                  {TONE_LABEL[tone]}
                </Badge>
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="tone (shape=square)"
            description="표 셀 안처럼 촘촘한 곳은 square(높이 20, 모서리 4)를 씁니다."
            code={`<Badge tone="ai" shape="square">AI 요약</Badge>
<Badge shape="square">빠른 대화</Badge>
<Badge tone="brand" shape="square">AI 제안</Badge>
<Badge tone="danger" shape="square">실패</Badge>
<Badge tone="warning" shape="square">대기</Badge>
<Badge tone="success" shape="square">완료</Badge>`}
          >
            <div className="flex flex-wrap items-center gap-2">
              {TONE_OPTIONS.map((tone) => (
                <Badge key={tone} tone={tone} shape="square">
                  {TONE_LABEL[tone]}
                </Badge>
              ))}
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export { SampleBadgePage };
export default SampleBadgePage;
