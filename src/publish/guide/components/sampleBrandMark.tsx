import { useState } from "react";

import { AiMessage, BrandMark } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";

type BrandMarkVariant = "ai" | "work";

const VARIANT_OPTIONS: BrandMarkVariant[] = ["ai", "work"];

function buildPlaygroundCode(variant: BrandMarkVariant, alt: string) {
  const props = [
    variant !== "ai" ? `variant="${variant}"` : "",
    alt ? `alt="${alt}"` : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `<BrandMark${props ? ` ${props}` : ""} />`;
}

function BrandMarkPlayground() {
  const [variant, setVariant] = useState<BrandMarkVariant>("ai");
  const [alt, setAlt] = useState("");

  return (
    <GuidePlayground
      code={buildPlaygroundCode(variant, alt)}
      controls={[
        {
          name: "variant",
          type: '"ai" | "work"',
          description: "마크 종류 (Figma type → 코드 variant)",
          control: (
            <PlaygroundRadioControl
              label="variant"
              value={variant}
              options={VARIANT_OPTIONS}
              onValueChange={(next) => setVariant(next as BrandMarkVariant)}
            />
          ),
        },
        {
          name: "alt",
          type: "string",
          description: "대체 텍스트. 기본은 장식(빈 값)",
          control: (
            <PlaygroundTextControl label="alt" value={alt} onValueChange={setAlt} />
          ),
        },
      ]}
      controlsNote="BrandMark는 이벤트가 없는 표시용 컴포넌트라 이벤트 로그를 두지 않았습니다."
      state={{ variant, alt: alt || undefined }}
      onReset={() => {
        setVariant("ai");
        setAlt("");
      }}
    >
      <BrandMark variant={variant} alt={alt} />
    </GuidePlayground>
  );
}

function SampleBrandMarkPage() {
  return (
    <div>
      <h1 className="guide-title">BrandMark Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<BrandMarkPlayground />}>
          <GuideBox
            title="variant"
            description="ai: Brand 그라데이션 육각형 + AI 아이콘 · work: 회색 원 + W. 36px입니다."
            code={`<BrandMark variant="ai" />
<BrandMark variant="work" />`}
          >
            <div className="flex flex-wrap items-center gap-4">
              {VARIANT_OPTIONS.map((variant) => (
                <BrandMark key={variant} variant={variant} />
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="AI 메시지 앞"
            description="AI 응답 앞에 둘 때는 장식이라 alt를 비워 둡니다(기본값)."
            code={`<div className="flex items-start gap-3">
  <BrandMark variant="ai" />
  <AiMessage variant="body">오늘 상담할 고객은 3명입니다.</AiMessage>
</div>`}
          >
            <div className="flex items-start gap-3">
              <BrandMark variant="ai" />
              <AiMessage variant="body">오늘 상담할 고객은 3명입니다.</AiMessage>
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleBrandMarkPage;
