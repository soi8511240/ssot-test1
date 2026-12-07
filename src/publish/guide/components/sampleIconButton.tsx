import { useState } from "react";

import { IconButton } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
  PlaygroundSwitchControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

type IconButtonVariant = "ghost" | "solid";
type IconButtonSize = "sm" | "md";

const VARIANT_OPTIONS: IconButtonVariant[] = ["ghost", "solid"];
const SIZE_OPTIONS: IconButtonSize[] = ["sm", "md"];
const ICON_OPTIONS = ["add", "mic", "arrow-up", "refresh"] as const;
type SampleIcon = (typeof ICON_OPTIONS)[number];

function buildPlaygroundCode({
  variant,
  size,
  icon,
  disabled,
}: {
  variant: IconButtonVariant;
  size: IconButtonSize;
  icon: SampleIcon;
  disabled: boolean;
}) {
  const props = [
    variant !== "ghost" ? `variant="${variant}"` : "",
    size !== "sm" ? `size="${size}"` : "",
    `icon="${icon}"`,
    `aria-label="추가"`,
    disabled ? "disabled" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `<IconButton ${props} />`;
}

function IconButtonPlayground() {
  const [variant, setVariant] = useState<IconButtonVariant>("ghost");
  const [size, setSize] = useState<IconButtonSize>("sm");
  const [icon, setIcon] = useState<SampleIcon>("add");
  const [disabled, setDisabled] = useState(false);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      code={buildPlaygroundCode({ variant, size, icon, disabled })}
      controls={[
        {
          name: "variant",
          type: '"ghost" | "solid"',
          description: "ghost(가벼운 동작) · solid(전송 등 주요 동작)",
          control: (
            <PlaygroundRadioControl
              label="variant"
              value={variant}
              options={VARIANT_OPTIONS}
              onValueChange={(next) => setVariant(next as IconButtonVariant)}
            />
          ),
        },
        {
          name: "size",
          type: '"sm" | "md"',
          description: "32(아이콘 16) / 36(아이콘 24)",
          control: (
            <PlaygroundRadioControl
              label="size"
              value={size}
              options={SIZE_OPTIONS}
              onValueChange={(next) => setSize(next as IconButtonSize)}
            />
          ),
        },
        {
          name: "icon",
          type: "IconName",
          description: "버튼 안 아이콘 (필수)",
          control: (
            <PlaygroundRadioControl
              label="icon"
              value={icon}
              options={[...ICON_OPTIONS]}
              onValueChange={(next) => setIcon(next as SampleIcon)}
            />
          ),
        },
        {
          name: "disabled",
          type: "boolean",
          description: "사용할 수 없는 상태",
          control: (
            <PlaygroundSwitchControl
              label="disabled"
              checked={disabled}
              onCheckedChange={setDisabled}
            />
          ),
        },
      ]}
      state={{ variant, size, icon, disabled }}
      eventLogs={eventLogs}
      onReset={() => {
        setVariant("ghost");
        setSize("sm");
        setIcon("add");
        setDisabled(false);
        clearEventLogs();
      }}
    >
      <IconButton
        variant={variant}
        size={size}
        icon={icon}
        aria-label="추가"
        disabled={disabled}
        onClick={() => addEventLog("onClick")}
      />
    </GuidePlayground>
  );
}

function SampleIconButtonPage() {
  return (
    <div>
      <h1 className="guide-title">IconButton Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<IconButtonPlayground />}>
          <GuideBox
            title="variant · size"
            description="ghost는 sm(32)·md(36), solid는 md(36)로 씁니다. 아이콘만 있으므로 aria-label이 필수입니다."
            code={`<IconButton icon="add" aria-label="추가" />
<IconButton size="md" icon="add" aria-label="추가" />
<IconButton variant="solid" size="md" icon="arrow-up" aria-label="전송" />`}
          >
            <div className="flex flex-wrap items-center gap-4">
              <IconButton icon="add" aria-label="추가" />
              <IconButton size="md" icon="add" aria-label="추가" />
              <IconButton
                variant="solid"
                size="md"
                icon="arrow-up"
                aria-label="전송"
              />
            </div>
          </GuideBox>

          <GuideBox
            title="disabled"
            description="사용할 수 없는 상태는 disabled 속성으로 표시합니다. solid는 bg/disabled 배경이 됩니다."
            code={`<IconButton variant="solid" size="md" icon="arrow-up" aria-label="전송" disabled />
<IconButton size="md" icon="add" aria-label="추가" disabled />`}
          >
            <div className="flex flex-wrap items-center gap-4">
              <IconButton
                variant="solid"
                size="md"
                icon="arrow-up"
                aria-label="전송"
                disabled
              />
              <IconButton size="md" icon="add" aria-label="추가" disabled />
            </div>
          </GuideBox>

          <GuideBox
            title="아이콘"
            description="icon에 아이콘 이름(Icon의 name)을 줍니다."
            code={`<IconButton size="md" icon="mic" aria-label="음성 입력" />
<IconButton size="md" icon="refresh" aria-label="새로고침" />`}
          >
            <div className="flex flex-wrap items-center gap-4">
              <IconButton size="md" icon="mic" aria-label="음성 입력" />
              <IconButton size="md" icon="refresh" aria-label="새로고침" />
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleIconButtonPage;
