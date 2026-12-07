import { useState } from "react";

import avatarSample from "@/assets/images/avatar-sample.png";
import { GlobalNav, UserProfile } from "@/components/patterns";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_TITLE = "AI Native Sales";

function GlobalNavPlayground() {
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [hasActions, setHasActions] = useState(true);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      code={
        hasActions
          ? `<GlobalNav
  title="${title}"
  actions={<UserProfile name="이생명 FC" avatarSrc={avatarSrc} aria-haspopup="menu" />}
/>`
          : `<GlobalNav title="${title}" />`
      }
      controls={[
        {
          name: "title",
          type: "string",
          description: "로고 옆 서비스 이름",
          control: (
            <PlaygroundTextControl
              label="title"
              value={title}
              onValueChange={setTitle}
            />
          ),
        },
        {
          name: "actions",
          type: "ReactNode",
          description: "오른쪽 영역 (예시는 UserProfile)",
          control: (
            <PlaygroundSwitchControl
              label="actions"
              checked={hasActions}
              onCheckedChange={setHasActions}
            />
          ),
        },
      ]}
      state={{ title, actions: hasActions ? "UserProfile" : undefined }}
      eventLogs={eventLogs}
      onReset={() => {
        setTitle(DEFAULT_TITLE);
        setHasActions(true);
        clearEventLogs();
      }}
    >
      <GlobalNav
        title={title}
        actions={
          hasActions ? (
            <UserProfile
              name="이생명 FC"
              avatarSrc={avatarSample}
              aria-haspopup="menu"
              onClick={() => addEventLog("UserProfile onClick")}
            />
          ) : undefined
        }
      />
    </GuidePlayground>
  );
}

function SampleGlobalNavPage() {
  return (
    <div>
      <h1 className="guide-title">GlobalNav Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<GlobalNavPlayground />}>
          <GuideBox
            title="기본 (Figma)"
            description="상단 GNB (높이 60, 아래 테두리 border/default). 왼쪽 BrandMark + 서비스 이름, 오른쪽 UserProfile. 폭은 부모에 맞춰 늘어납니다."
            code={`<GlobalNav
  actions={<UserProfile name="이생명 FC" avatarSrc={avatarSrc} aria-haspopup="menu" />}
/>`}
          >
            <GlobalNav
              actions={
                <UserProfile
                  name="이생명 FC"
                  avatarSrc={avatarSample}
                  aria-haspopup="menu"
                />
              }
            />
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleGlobalNavPage;
