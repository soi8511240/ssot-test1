import { useState } from "react";

import { ChatMessage } from "@/components/patterns";
import { AiMessage } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";

const DEFAULT_TEXT = "홍길동 고객 보험료 얼마야?";

function ChatMessagePlayground() {
  const [text, setText] = useState(DEFAULT_TEXT);

  return (
    <GuidePlayground
      code={`<ChatMessage text="${text}" />`}
      controls={[
        {
          name: "text",
          type: "ReactNode",
          description: "말풍선 글자 (Figma text)",
          control: (
            <PlaygroundTextControl label="text" value={text} onValueChange={setText} />
          ),
        },
      ]}
      controlsNote="Figma role은 user 하나뿐이라 Prop이 없습니다. AI 응답은 AiMessage를 씁니다."
      state={{ text }}
      onReset={() => setText(DEFAULT_TEXT)}
    >
      <ChatMessage text={text} />
    </GuidePlayground>
  );
}

function SampleChatMessagePage() {
  return (
    <div>
      <h1 className="guide-title">ChatMessage Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<ChatMessagePlayground />}>
          <GuideBox
            title="사용자 말풍선"
            description="사용자(FC) 메시지. 오른쪽 정렬이고 최대 폭은 --size-content(760) 기준입니다."
            code={`<ChatMessage text="홍길동 고객 보험료 얼마야?" />`}
          >
            <ChatMessage text={DEFAULT_TEXT} />
          </GuideBox>

          <GuideBox
            title="긴 글"
            description="길면 말풍선 안에서 줄바꿈됩니다."
            code={`<ChatMessage text="다음 주 갱신 대상 고객 중 …" />`}
          >
            <ChatMessage text="다음 주 갱신 대상 고객 중 실손보험 보장이 부족한 고객을 찾아서, 상담 우선순위와 추천 상품을 함께 정리해 줘." />
          </GuideBox>

          <GuideBox
            title="대화 흐름 (AiMessage와 함께)"
            description="AI 응답은 말풍선 없이 AiMessage(body)로 둡니다."
            code={`<div className="flex flex-col gap-4">
  <ChatMessage text="홍길동 고객 보험료 얼마야?" />
  <AiMessage variant="body">홍길동 고객의 월 보험료는 …</AiMessage>
</div>`}
          >
            <div className="flex flex-col gap-4">
              <ChatMessage text={DEFAULT_TEXT} />
              <AiMessage variant="body">
                홍길동 고객의 월 보험료는 계약 2건 합계 182,000원입니다.
              </AiMessage>
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleChatMessagePage;
