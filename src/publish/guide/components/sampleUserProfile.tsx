import { useState } from "react";

import avatarSample from "@/assets/images/avatar-sample.png";
import { UserProfile } from "@/components/patterns";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_NAME = "이생명 FC";

function UserProfilePlayground() {
  const [name, setName] = useState(DEFAULT_NAME);
  const [hasImage, setHasImage] = useState(true);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      code={
        hasImage
          ? `<UserProfile name="${name}" avatarSrc={avatarSrc} aria-haspopup="menu" />`
          : `<UserProfile name="${name}" avatarInitial="이" aria-haspopup="menu" />`
      }
      controls={[
        {
          name: "name",
          type: "string",
          description: "사용자 이름",
          control: (
            <PlaygroundTextControl
              label="name"
              value={name}
              onValueChange={setName}
            />
          ),
        },
        {
          name: "avatarSrc",
          type: "string",
          description: "켜면 사진, 끄면 avatarInitial(이니셜) 아바타",
          control: (
            <PlaygroundSwitchControl
              label="avatarSrc"
              checked={hasImage}
              onCheckedChange={setHasImage}
            />
          ),
        },
      ]}
      state={{ name, avatar: hasImage ? "image" : "initial" }}
      eventLogs={eventLogs}
      onReset={() => {
        setName(DEFAULT_NAME);
        setHasImage(true);
        clearEventLogs();
      }}
    >
      <UserProfile
        name={name}
        avatarSrc={hasImage ? avatarSample : undefined}
        avatarInitial="이"
        aria-haspopup="menu"
        onClick={() => addEventLog("onClick")}
      />
    </GuidePlayground>
  );
}

function SampleUserProfilePage() {
  return (
    <div>
      <h1 className="guide-title">UserProfile Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<UserProfilePlayground />}>
          <GuideBox
            title="기본"
            description="GNB 오른쪽 사용자 메뉴 버튼. Avatar 32 + 이름(label/md-strong) + chevron-down 16. 마우스를 올리면 bg/neutral입니다."
            code={`<UserProfile name="이생명 FC" avatarSrc={avatarSrc} aria-haspopup="menu" />
<UserProfile name="이생명 FC" avatarInitial="이" aria-haspopup="menu" />`}
          >
            <div className="flex items-center gap-4">
              <UserProfile
                name={DEFAULT_NAME}
                avatarSrc={avatarSample}
                aria-haspopup="menu"
              />
              <UserProfile
                name={DEFAULT_NAME}
                avatarInitial="이"
                aria-haspopup="menu"
              />
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleUserProfilePage;
