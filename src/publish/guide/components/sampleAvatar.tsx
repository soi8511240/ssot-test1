import { useState } from "react";

import avatarSample from "@/assets/images/avatar-sample.png";
import { Avatar } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";

type AvatarType = "initial" | "image";

const TYPE_OPTIONS: AvatarType[] = ["initial", "image"];
const DEFAULT_INITIAL = "이";

function buildPlaygroundCode(type: AvatarType, initial: string, alt: string) {
  const altProp = alt ? ` alt="${alt}"` : "";
  return type === "image"
    ? `<Avatar src={photoUrl}${altProp} />`
    : `<Avatar initial="${initial}"${altProp} />`;
}

function AvatarPlayground() {
  const [type, setType] = useState<AvatarType>("initial");
  const [initial, setInitial] = useState(DEFAULT_INITIAL);
  const [alt, setAlt] = useState("");

  return (
    <GuidePlayground
      code={buildPlaygroundCode(type, initial, alt)}
      controls={[
        {
          name: "src / initial",
          type: "string",
          description:
            "Figma type은 Prop이 아닙니다. src가 있으면 image, 없으면 initial로 그립니다. (예시는 가이드 샘플 사진)",
          control: (
            <PlaygroundRadioControl
              label="type"
              value={type}
              options={TYPE_OPTIONS}
              onValueChange={(next) => setType(next as AvatarType)}
            />
          ),
        },
        {
          name: "initial",
          type: "string",
          description: "이니셜 글자 (Figma initial). src가 없을 때 표시",
          control: (
            <PlaygroundTextControl
              label="initial"
              value={initial}
              onValueChange={setInitial}
            />
          ),
        },
        {
          name: "alt",
          type: "string",
          description: "대체 텍스트. 옆에 이름이 보이면 비워 둡니다(장식)",
          control: (
            <PlaygroundTextControl label="alt" value={alt} onValueChange={setAlt} />
          ),
        },
      ]}
      controlsNote="Avatar는 이벤트가 없는 표시용 컴포넌트라 이벤트 로그를 두지 않았습니다."
      state={{
        src: type === "image" ? "photoUrl" : undefined,
        initial: type === "initial" ? initial : undefined,
        alt: alt || undefined,
      }}
      onReset={() => {
        setType("initial");
        setInitial(DEFAULT_INITIAL);
        setAlt("");
      }}
    >
      {type === "image" ? (
        <Avatar src={avatarSample} alt={alt || undefined} />
      ) : (
        <Avatar initial={initial} alt={alt || undefined} />
      )}
    </GuidePlayground>
  );
}

function SampleAvatarPage() {
  return (
    <div>
      <h1 className="guide-title">Avatar Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<AvatarPlayground />}>
          <GuideBox
            title="initial · image"
            description="Figma type=initial은 initial, type=image는 src로 그립니다. 32px 원형입니다."
            code={`<Avatar initial="이" />
<Avatar src={photoUrl} alt="" />`}
          >
            <div className="flex flex-wrap items-center gap-4">
              <Avatar initial={DEFAULT_INITIAL} />
              <Avatar src={avatarSample} />
            </div>
          </GuideBox>

          <GuideBox
            title="이름과 함께"
            description="옆에 이름이 보이면 아바타는 장식이라 alt를 비워 둡니다. 아바타만 있으면 alt에 이름을 줍니다."
            code={`<span className="flex items-center gap-2">
  <Avatar initial="이" />
  이영희
</span>
<Avatar src={photoUrl} alt="이영희" />`}
          >
            <div className="flex flex-wrap items-center gap-6">
              <span className="flex items-center gap-2">
                <Avatar initial={DEFAULT_INITIAL} />
                이영희
              </span>
              <Avatar src={avatarSample} alt="이영희" />
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleAvatarPage;
