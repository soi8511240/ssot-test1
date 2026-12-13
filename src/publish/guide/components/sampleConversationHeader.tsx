import { useState } from "react";

import { ConversationHeader, HeaderSwitch } from "@/components/patterns";
import { Button, IconToggle } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_TITLE = "타이틀 노출";
const DEFAULT_BADGE = "AI 비서";

const FIGMA_CODE = `<ConversationHeader
  title="타이틀 노출"
  badge="AI 비서"
  leading={<Button iconOnly icon="sidebar-left" variant="ghost" size="md" shape="round" aria-label="사이드바 열기" />}
  actions={
    <>
      <IconToggle aria-label="음성 AI" defaultChecked />
      <Button icon="refresh" variant="outline" size="md" shape="round">다시 브리핑</Button>
      <HeaderSwitch label="업무맥락" defaultChecked />
    </>
  }
/>`;

function ConversationHeaderPlayground() {
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [badge, setBadge] = useState(DEFAULT_BADGE);
  const [hasLeading, setHasLeading] = useState(true);
  const [hasActions, setHasActions] = useState(true);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  const lines = [
    `  title="${title}"`,
    badge ? `  badge="${badge}"` : "",
    hasLeading
      ? `  leading={<Button iconOnly icon="sidebar-left" variant="ghost" size="md" shape="round" aria-label="사이드바 열기" />}`
      : "",
    hasActions ? `  actions={…}` : "",
  ].filter(Boolean);

  return (
    <GuidePlayground
      code={`<ConversationHeader\n${lines.join("\n")}\n/>`}
      controls={[
        {
          name: "title",
          type: "string",
          description: "대화 제목 (넘치면 말줄임)",
          control: (
            <PlaygroundTextControl
              label="title"
              value={title}
              onValueChange={setTitle}
            />
          ),
        },
        {
          name: "badge",
          type: "string",
          description: "제목 옆 유형 배지 (비우면 없음)",
          control: (
            <PlaygroundTextControl
              label="badge"
              value={badge}
              onValueChange={setBadge}
            />
          ),
        },
        {
          name: "leading",
          type: "ReactNode",
          description: "제목 앞 요소 (예시는 사이드바 아이콘 버튼: Button iconOnly)",
          control: (
            <PlaygroundSwitchControl
              label="leading"
              checked={hasLeading}
              onCheckedChange={setHasLeading}
            />
          ),
        },
        {
          name: "actions",
          type: "ReactNode",
          description: "오른쪽 액션 (예시는 IconToggle + Button(outline md round) + HeaderSwitch)",
          control: (
            <PlaygroundSwitchControl
              label="actions"
              checked={hasActions}
              onCheckedChange={setHasActions}
            />
          ),
        },
      ]}
      state={{ title, badge, leading: hasLeading, actions: hasActions }}
      eventLogs={eventLogs}
      onReset={() => {
        setTitle(DEFAULT_TITLE);
        setBadge(DEFAULT_BADGE);
        setHasLeading(true);
        setHasActions(true);
        clearEventLogs();
      }}
    >
      <ConversationHeader
        title={title}
        badge={badge || undefined}
        leading={
          hasLeading ? (
            <Button
              iconOnly
              icon="sidebar-left"
              variant="ghost"
              size="md"
              shape="round"
              aria-label="사이드바 열기"
              onClick={() => addEventLog("사이드바 onClick")}
            />
          ) : undefined
        }
        actions={
          hasActions ? (
            <>
              <IconToggle
                aria-label="음성 AI"
                defaultChecked
                onCheckedChange={(next) =>
                  addEventLog(`IconToggle onCheckedChange: ${next}`)
                }
              />
              <Button
                icon="refresh"
                variant="outline"
                size="md"
                shape="round"
                onClick={() => addEventLog("다시 브리핑 onClick")}
              >
                다시 브리핑
              </Button>
              <HeaderSwitch
                label="업무맥락"
                defaultChecked
                onCheckedChange={(next) =>
                  addEventLog(`HeaderSwitch onCheckedChange: ${next}`)
                }
              />
            </>
          ) : undefined
        }
      />
    </GuidePlayground>
  );
}

function SampleConversationHeaderPage() {
  return (
    <div>
      <h1 className="guide-title">ConversationHeader Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<ConversationHeaderPlayground />}>
          <GuideBox
            title="기본 (Figma)"
            description="대화 화면 상단 헤더 (높이 68). 왼쪽 사이드바 아이콘 버튼(Button iconOnly) + 제목 + Badge(brand, box), 오른쪽 IconToggle · Button(outline md round) · HeaderSwitch. 폭은 부모에 맞춰 늘어납니다."
            code={FIGMA_CODE}
          >
            <ConversationHeader
              title={DEFAULT_TITLE}
              badge={DEFAULT_BADGE}
              leading={
                <Button
                  iconOnly
                  icon="sidebar-left"
                  variant="ghost"
                  size="md"
                  shape="round"
                  aria-label="사이드바 열기"
                />
              }
              actions={
                <>
                  <IconToggle aria-label="음성 AI" defaultChecked />
                  <Button icon="refresh" variant="outline" size="md" shape="round">다시 브리핑</Button>
                  <HeaderSwitch label="업무맥락" defaultChecked />
                </>
              }
            />
          </GuideBox>

          <GuideBox
            title="HeaderSwitch"
            description="헤더 액션용 글자 + Switch 묶음 (높이 36, label/md-strong, text/secondary). 글자는 <label>로 스위치와 연결되어 글자를 눌러도 켜고 끌 수 있습니다. ConversationHeader 파일에서 함께 내보냅니다."
            code={`import { HeaderSwitch } from "@/components/patterns";

<HeaderSwitch label="업무맥락" defaultChecked />`}
          >
            <HeaderSwitch label="업무맥락" defaultChecked />
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleConversationHeaderPage;
