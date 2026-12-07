import { useState } from "react";

import { PromptCard } from "@/components/patterns";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_TAG = "상담 준비";
const DEFAULT_PROMPT = "김민지 고객 오늘 상담 준비해줘";
const DEFAULT_REASON = "오늘 14:00 상담 · 실손 갱신 대상";

function PromptCardPlayground() {
  const [tag, setTag] = useState(DEFAULT_TAG);
  const [prompt, setPrompt] = useState(DEFAULT_PROMPT);
  const [reason, setReason] = useState(DEFAULT_REASON);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      code={`<PromptCard
  tag="${tag}"
  prompt="${prompt}"
  reason="${reason}"
  onClick={handleClickPrompt}
/>`}
      controls={[
        {
          name: "tag",
          type: "ReactNode",
          description: "분류 태그 (Figma tag)",
          control: <PlaygroundTextControl label="tag" value={tag} onValueChange={setTag} />,
        },
        {
          name: "prompt",
          type: "ReactNode",
          description: "실행할 프롬프트 문구 (Figma prompt)",
          control: (
            <PlaygroundTextControl label="prompt" value={prompt} onValueChange={setPrompt} />
          ),
        },
        {
          name: "reason",
          type: "ReactNode",
          description: "추천 이유 (Figma reason). 비우면 그리지 않습니다.",
          control: (
            <PlaygroundTextControl label="reason" value={reason} onValueChange={setReason} />
          ),
        },
      ]}
      controlsNote="icon(IconName, 기본 calendar)은 Samples 탭에서 확인합니다."
      state={{ tag, prompt, reason }}
      eventLogs={eventLogs}
      onReset={() => {
        setTag(DEFAULT_TAG);
        setPrompt(DEFAULT_PROMPT);
        setReason(DEFAULT_REASON);
        clearEventLogs();
      }}
    >
      <div className="max-w-[376px]">
        <PromptCard
          tag={tag}
          prompt={prompt}
          reason={reason}
          onClick={() => addEventLog("onClick")}
        />
      </div>
    </GuidePlayground>
  );
}

function SamplePromptCardPage() {
  return (
    <div>
      <h1 className="guide-title">PromptCard Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<PromptCardPlayground />}>
          <GuideBox
            title="기본"
            description="아이콘·태그 / 프롬프트 / 이유. 카드 전체가 버튼이고, 누르면 prompt 문구를 입력창에 채워 실행합니다. 폭은 부모 칸을 따릅니다."
            code={`<PromptCard
  tag="상담 준비"
  prompt="김민지 고객 오늘 상담 준비해줘"
  reason="오늘 14:00 상담 · 실손 갱신 대상"
  onClick={handleClickPrompt}
/>`}
          >
            <div className="max-w-[376px]">
              <PromptCard tag={DEFAULT_TAG} prompt={DEFAULT_PROMPT} reason={DEFAULT_REASON} />
            </div>
          </GuideBox>

          <GuideBox
            title="2열 그리드 (사용 예)"
            description="새 업무 시작 화면에서는 2열 그리드, 카드 간격 12로 둡니다. 목록이므로 ul/li로 감쌉니다. 아이콘은 icon Prop으로 바꿉니다."
            code={`<ul className="grid grid-cols-2 gap-3">
  <li><PromptCard tag="상담 준비" prompt="…" reason="…" /></li>
  <li><PromptCard icon="refresh" tag="갱신 안내" prompt="…" reason="…" /></li>
  …
</ul>`}
          >
            <ul className="grid max-w-[760px] grid-cols-2 gap-3">
              <li>
                <PromptCard tag={DEFAULT_TAG} prompt={DEFAULT_PROMPT} reason={DEFAULT_REASON} />
              </li>
              <li>
                <PromptCard
                  icon="refresh"
                  tag="갱신 안내"
                  prompt="이번 달 갱신 대상 고객 정리해줘"
                  reason="갱신 대상 12명 · 안내 미발송 5명"
                />
              </li>
              <li>
                <PromptCard
                  icon="document"
                  tag="설계"
                  prompt="정다영 고객 종신보험 설계안 비교해줘"
                  reason="어제 설계안 2건 작성"
                />
              </li>
              <li>
                <PromptCard
                  icon="chart-histogram"
                  tag="실적"
                  prompt="이번 주 실적 요약해줘"
                  reason="목표 대비 72% 달성"
                />
              </li>
            </ul>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SamplePromptCardPage;
