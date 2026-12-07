import { useState } from "react";

import { CustomerAvatar } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";

type CustomerAvatarGender = "woman" | "man";
type CustomerAvatarOutfit = "suit" | "casual";

const GENDER_OPTIONS: CustomerAvatarGender[] = ["woman", "man"];
const OUTFIT_OPTIONS: CustomerAvatarOutfit[] = ["suit", "casual"];

function buildPlaygroundCode(
  gender: CustomerAvatarGender,
  outfit: CustomerAvatarOutfit,
  alt: string,
) {
  const props = [
    gender !== "woman" ? `gender="${gender}"` : "",
    outfit !== "suit" ? `outfit="${outfit}"` : "",
    alt ? `alt="${alt}"` : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `<CustomerAvatar${props ? ` ${props}` : ""} />`;
}

function CustomerAvatarPlayground() {
  const [gender, setGender] = useState<CustomerAvatarGender>("woman");
  const [outfit, setOutfit] = useState<CustomerAvatarOutfit>("suit");
  const [alt, setAlt] = useState("");

  return (
    <GuidePlayground
      code={buildPlaygroundCode(gender, outfit, alt)}
      controls={[
        {
          name: "gender",
          type: '"woman" | "man"',
          description: "성별 (Figma gender)",
          control: (
            <PlaygroundRadioControl
              label="gender"
              value={gender}
              options={GENDER_OPTIONS}
              onValueChange={(next) => setGender(next as CustomerAvatarGender)}
            />
          ),
        },
        {
          name: "outfit",
          type: '"suit" | "casual"',
          description: "옷차림 (Figma outfit). man + casual은 Figma에 없어 man + suit로 그립니다",
          control: (
            <PlaygroundRadioControl
              label="outfit"
              value={outfit}
              options={OUTFIT_OPTIONS}
              onValueChange={(next) => setOutfit(next as CustomerAvatarOutfit)}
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
      controlsNote="CustomerAvatar는 이벤트가 없는 표시용 컴포넌트라 이벤트 로그를 두지 않았습니다."
      state={{ gender, outfit, alt: alt || undefined }}
      onReset={() => {
        setGender("woman");
        setOutfit("suit");
        setAlt("");
      }}
    >
      <CustomerAvatar gender={gender} outfit={outfit} alt={alt} />
    </GuidePlayground>
  );
}

function SampleCustomerAvatarPage() {
  return (
    <div>
      <h1 className="guide-title">CustomerAvatar Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<CustomerAvatarPlayground />}>
          <GuideBox
            title="gender × outfit"
            description="Figma에 있는 3개 조합입니다 (woman + suit · woman + casual · man + suit). 44px 원 안 일러스트입니다."
            code={`<CustomerAvatar gender="woman" outfit="suit" />
<CustomerAvatar gender="woman" outfit="casual" />
<CustomerAvatar gender="man" outfit="suit" />`}
          >
            <div className="flex flex-wrap items-center gap-4">
              <CustomerAvatar gender="woman" outfit="suit" />
              <CustomerAvatar gender="woman" outfit="casual" />
              <CustomerAvatar gender="man" outfit="suit" />
            </div>
          </GuideBox>

          <GuideBox
            title="man + casual (대체)"
            description="Figma에 man + casual 일러스트가 없어 man + suit로 그립니다. data-outfit은 suit로 나옵니다."
            code={`<CustomerAvatar gender="man" outfit="casual" /> {/* man + suit로 표시 */}`}
          >
            <CustomerAvatar gender="man" outfit="casual" />
          </GuideBox>

          <GuideBox
            title="고객 이름과 함께"
            description="옆에 고객 이름이 보이면 alt를 비워 둡니다(기본값). 아바타만 있으면 alt에 고객 이름을 줍니다."
            code={`<span className="flex items-center gap-3">
  <CustomerAvatar gender="woman" outfit="casual" />
  김민지 고객
</span>`}
          >
            <span className="flex items-center gap-3">
              <CustomerAvatar gender="woman" outfit="casual" />
              김민지 고객
            </span>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleCustomerAvatarPage;
