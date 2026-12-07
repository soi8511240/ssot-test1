import { useState } from "react";

import { InfoRow } from "@/components/patterns";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";

const DEFAULT_LABEL = "대상 고객";
const DEFAULT_VALUE = "홍길동 (39세·남성·계약 2건)";

function InfoRowPlayground() {
  const [label, setLabel] = useState(DEFAULT_LABEL);
  const [value, setValue] = useState(DEFAULT_VALUE);

  return (
    <GuidePlayground
      code={`<dl>
  <InfoRow label="${label}" value="${value}" />
</dl>`}
      controls={[
        {
          name: "label",
          type: "ReactNode",
          description: "키 (Figma label). 폭 84 고정",
          control: <PlaygroundTextControl label="label" value={label} onValueChange={setLabel} />,
        },
        {
          name: "value",
          type: "ReactNode",
          description: "값 (Figma value). 길면 줄바꿈",
          control: <PlaygroundTextControl label="value" value={value} onValueChange={setValue} />,
        },
      ]}
      state={{ label, value }}
      onReset={() => {
        setLabel(DEFAULT_LABEL);
        setValue(DEFAULT_VALUE);
      }}
    >
      <dl className="max-w-[440px]">
        <InfoRow label={label} value={value} />
      </dl>
    </GuidePlayground>
  );
}

function SampleInfoRowPage() {
  return (
    <div>
      <h1 className="guide-title">InfoRow Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<InfoRowPlayground />}>
          <GuideBox
            title="기본"
            description="키(text/tertiary, 폭 84) + 값(text/primary), 간격 12. dt·dd로 그리므로 반드시 dl로 감쌉니다."
            code={`<dl>
  <InfoRow label="대상 고객" value="홍길동 (39세·남성·계약 2건)" />
</dl>`}
          >
            <dl className="max-w-[440px]">
              <InfoRow label={DEFAULT_LABEL} value={DEFAULT_VALUE} />
            </dl>
          </GuideBox>

          <GuideBox
            title="여러 행"
            description="행 사이 간격은 감싼 dl에서 정합니다."
            code={`<dl className="flex flex-col gap-2">
  <InfoRow label="대상 고객" value="홍길동 (39세·남성·계약 2건)" />
  <InfoRow label="업무 유형" value="보장 분석" />
  <InfoRow label="기한" value="2026-12-10" />
</dl>`}
          >
            <dl className="flex max-w-[440px] flex-col gap-2">
              <InfoRow label={DEFAULT_LABEL} value={DEFAULT_VALUE} />
              <InfoRow label="업무 유형" value="보장 분석" />
              <InfoRow label="기한" value="2026-12-10" />
            </dl>
          </GuideBox>

          <GuideBox
            title="긴 값"
            description="값이 길면 키 폭은 그대로 두고 값 칸 안에서 줄바꿈됩니다."
            code={`<InfoRow label="메모" value="지난 상담에서 …" />`}
          >
            <dl className="max-w-[440px]">
              <InfoRow
                label="메모"
                value="지난 상담에서 자녀 교육비 마련을 위한 저축성 상품에 관심을 보였고, 실손보험 갱신 시 보험료 인상을 걱정했습니다."
              />
            </dl>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleInfoRowPage;
