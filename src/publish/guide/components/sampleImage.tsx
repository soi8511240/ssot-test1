import { useState } from "react";

import avatarSample from "@/assets/images/avatar-sample.png";
import customerSample from "@/assets/images/customer-woman-casual.png";
import { Image } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";

type ImageSize = "icon" | "avatar" | "sm" | "md" | "lg" | "header";
type ImageFit = "contain" | "cover" | "fill" | "none" | "scale-down";

const SIZE_OPTIONS: ImageSize[] = ["icon", "avatar", "sm", "md", "lg", "header"];
const FIT_OPTIONS: ImageFit[] = ["contain", "cover", "fill", "none", "scale-down"];
const SIZE_NOTE: Record<ImageSize, string> = {
  icon: "24px",
  avatar: "40px 원형",
  sm: "80px",
  md: "160px",
  lg: "240px",
  header: "폭 100%",
};

function buildCode(size: ImageSize, fit: ImageFit, alt: string) {
  const props = [
    `src={customerSample}`,
    `alt="${alt}"`,
    size !== "md" ? `size="${size}"` : "",
    fit !== "cover" ? `fit="${fit}"` : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `<Image ${props} />`;
}

function ImagePlayground() {
  const [size, setSize] = useState<ImageSize>("md");
  const [fit, setFit] = useState<ImageFit>("cover");
  const [alt, setAlt] = useState("고객 사진");

  return (
    <GuidePlayground
      code={buildCode(size, fit, alt)}
      controls={[
        {
          name: "size",
          type: SIZE_OPTIONS.map((v) => `"${v}"`).join(" | "),
          description: "크기 (a2ui variant → size, 수치는 디자인 전 임시값)",
          control: (
            <PlaygroundRadioControl
              label="size"
              value={size}
              options={SIZE_OPTIONS}
              onValueChange={(next) => setSize(next as ImageSize)}
            />
          ),
        },
        {
          name: "fit",
          type: FIT_OPTIONS.map((v) => `"${v}"`).join(" | "),
          description: "CSS object-fit (a2ui scaleDown → scale-down)",
          control: (
            <PlaygroundRadioControl
              label="fit"
              value={fit}
              options={FIT_OPTIONS}
              onValueChange={(next) => setFit(next as ImageFit)}
            />
          ),
        },
        {
          name: "alt",
          type: "string (필수)",
          description: "대체 텍스트. 장식 이미지는 빈 문자열",
          control: (
            <PlaygroundTextControl label="alt" value={alt} onValueChange={setAlt} />
          ),
        },
      ]}
      controlsNote="Image는 이벤트가 없는 표시용 컴포넌트라 이벤트 로그를 두지 않았습니다."
      state={{ size, fit, alt }}
      onReset={() => {
        setSize("md");
        setFit("cover");
        setAlt("고객 사진");
      }}
    >
      <div className="w-full max-w-[480px]">
        <Image src={customerSample} alt={alt} size={size} fit={fit} />
      </div>
    </GuidePlayground>
  );
}

function SampleImagePage() {
  return (
    <div>
      <h1 className="guide-title">Image Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<ImagePlayground />}>
          <GuideBox
            title="size"
            description="a2ui Image의 variant(icon·avatar·smallFeature·mediumFeature·largeFeature·header)를 size로 받습니다. 수치는 디자인이 오기 전 임시값입니다(docs/pending.md P21). 기본값 md."
            code={`<Image src={src} alt="고객 사진" size="avatar" />`}
          >
            <div className="flex flex-wrap items-end gap-6">
              {SIZE_OPTIONS.filter((size) => size !== "header").map((size) => (
                <div key={size} className="flex flex-col items-center gap-2">
                  <Image src={avatarSample} alt="" size={size} />
                  <code className="text-xs">
                    {size} ({SIZE_NOTE[size]})
                  </code>
                </div>
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="header"
            description="머리 이미지는 부모 폭을 채우고 높이는 비율대로 정해집니다."
            code={`<Image src={src} alt="고객 사진" size="header" />`}
          >
            <div className="w-full max-w-[480px]">
              <Image src={customerSample} alt="고객 사진" size="header" />
            </div>
          </GuideBox>

          <GuideBox
            title="fit"
            description="이미지를 상자에 맞추는 방법(CSS object-fit)입니다. 기본값 cover."
            code={`<Image src={src} alt="" size="md" fit="contain" />`}
          >
            <div className="flex flex-wrap items-end gap-6">
              {FIT_OPTIONS.map((fit) => (
                <div key={fit} className="flex flex-col items-center gap-2">
                  <Image src={customerSample} alt="" size="md" fit={fit} />
                  <code className="text-xs">fit="{fit}"</code>
                </div>
              ))}
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleImagePage;
