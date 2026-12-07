import { useState } from "react";

import { AiMessage } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";

type AiMessageVariant = "title-lg" | "title-md" | "title-sm" | "body" | "caption";
type AiMessageTag = "p" | "h2" | "h3" | "h4" | "div" | "span";

const VARIANT_OPTIONS: AiMessageVariant[] = [
  "title-lg",
  "title-md",
  "title-sm",
  "body",
  "caption",
];
const TAG_OPTIONS: AiMessageTag[] = ["p", "h2", "h3", "h4", "div", "span"];
const SAMPLE_TEXT: Record<AiMessageVariant, string> = {
  "title-lg": "타이틀로 사용합니다",
  "title-md": "타이틀로 사용합니다",
  "title-sm": "타이틀로 사용합니다",
  body: "본문 텍스트입니다",
  caption: "본문 텍스트입니다",
};
const VARIANT_DESC: Record<AiMessageVariant, string> = {
  "title-lg": "display/sm-strong 24·500",
  "title-md": "heading/md-strong 18·500",
  "title-sm": "label/md-strong 14·500, 브랜드 색 + 아이콘",
  body: "body/lg-light 16·350",
  caption: "body/md-regular 14·400",
};

function buildPlaygroundCode(
  variant: AiMessageVariant,
  tag: AiMessageTag,
  text: string,
) {
  const props = [
    variant !== "title-lg" ? `variant="${variant}"` : "",
    tag !== "p" ? `as="${tag}"` : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `<AiMessage${props ? ` ${props}` : ""}>${text}</AiMessage>`;
}

function AiMessagePlayground() {
  const [variant, setVariant] = useState<AiMessageVariant>("title-lg");
  const [tag, setTag] = useState<AiMessageTag>("p");
  const [text, setText] = useState(SAMPLE_TEXT["title-lg"]);

  return (
    <GuidePlayground
      code={buildPlaygroundCode(variant, tag, text)}
      controls={[
        {
          name: "variant",
          type: '"title-lg" | "title-md" | "title-sm" | "body" | "caption"',
          description: "글자 스타일 (docs/component_token.md 4장 AiMessage)",
          control: (
            <PlaygroundRadioControl
              label="variant"
              value={variant}
              options={VARIANT_OPTIONS}
              onValueChange={(next) => setVariant(next as AiMessageVariant)}
            />
          ),
        },
        {
          name: "as",
          type: '"p" | "h2" | "h3" | "h4" | "div" | "span"',
          description: "렌더링할 태그. 제목이면 문서 구조에 맞는 h2~h4",
          control: (
            <PlaygroundRadioControl
              label="as"
              value={tag}
              options={TAG_OPTIONS}
              onValueChange={(next) => setTag(next as AiMessageTag)}
            />
          ),
        },
        {
          name: "children",
          type: "ReactNode",
          description: "글자 (Figma title · text)",
          control: (
            <PlaygroundTextControl
              label="children"
              value={text}
              onValueChange={setText}
            />
          ),
        },
      ]}
      controlsNote="AiMessage는 이벤트가 없는 표시용 컴포넌트라 이벤트 로그를 두지 않았습니다."
      state={{ variant, as: tag }}
      onReset={() => {
        setVariant("title-lg");
        setTag("p");
        setText(SAMPLE_TEXT["title-lg"]);
      }}
    >
      <AiMessage variant={variant} as={tag}>
        {text}
      </AiMessage>
    </GuidePlayground>
  );
}

function SampleAiMessagePage() {
  return (
    <div>
      <h1 className="guide-title">AiMessage Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<AiMessagePlayground />}>
          <GuideBox
            title="variant"
            description="AI 응답 글자 스타일 5종입니다. title-sm만 브랜드 색이고 앞에 아이콘(plump-arrow-roadmap 16px)이 붙습니다."
            code={`<AiMessage variant="title-lg">타이틀로 사용합니다</AiMessage>
<AiMessage variant="title-md">타이틀로 사용합니다</AiMessage>
<AiMessage variant="title-sm">타이틀로 사용합니다</AiMessage>
<AiMessage variant="body">본문 텍스트입니다</AiMessage>
<AiMessage variant="caption">본문 텍스트입니다</AiMessage>`}
          >
            <div className="flex flex-col gap-6">
              {VARIANT_OPTIONS.map((variant) => (
                <div key={variant} className="flex flex-col gap-1">
                  <code className="text-sm text-text-tertiary">
                    {variant} · {VARIANT_DESC[variant]}
                  </code>
                  <AiMessage variant={variant}>{SAMPLE_TEXT[variant]}</AiMessage>
                </div>
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="응답 묶음 (as)"
            description="제목은 as로 문서 구조에 맞는 제목 태그를 줍니다. 글자 크기는 variant가 정하고 태그와 상관없습니다."
            code={`<div className="flex flex-col gap-3">
  <AiMessage variant="title-md" as="h3">오늘의 상담 요약</AiMessage>
  <AiMessage variant="body">김민지 고객의 종신보험 설계가 진행 중입니다.</AiMessage>
  <AiMessage variant="caption">마지막 업데이트 10분 전</AiMessage>
</div>`}
          >
            <div className="flex flex-col gap-3">
              <AiMessage variant="title-md" as="h3">
                오늘의 상담 요약
              </AiMessage>
              <AiMessage variant="body">
                김민지 고객의 종신보험 설계가 진행 중입니다.
              </AiMessage>
              <AiMessage variant="caption">마지막 업데이트 10분 전</AiMessage>
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleAiMessagePage;
