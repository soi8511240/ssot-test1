import { useState } from "react";

import { Button } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

type ButtonVariant = "solid" | "outline" | "soft" | "ghost";
type ButtonSize = "lg" | "md" | "sm";

const VARIANT_OPTIONS: ButtonVariant[] = ["solid", "outline", "soft", "ghost"];
const SIZE_OPTIONS: ButtonSize[] = ["lg", "md", "sm"];
const DEFAULT_LABEL = "업무로 시작";

function buildPlaygroundCode({
  variant,
  size,
  hasIcon,
  disabled,
  label,
}: {
  variant: ButtonVariant;
  size: ButtonSize;
  hasIcon: boolean;
  disabled: boolean;
  label: string;
}) {
  const props = [
    variant !== "solid" ? `variant="${variant}"` : "",
    size !== "lg" ? `size="${size}"` : "",
    hasIcon ? `icon="refresh"` : "",
    disabled ? "disabled" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `<Button${props ? ` ${props}` : ""}>${label}</Button>`;
}

function ButtonPlayground() {
  const [variant, setVariant] = useState<ButtonVariant>("solid");
  const [size, setSize] = useState<ButtonSize>("lg");
  const [hasIcon, setHasIcon] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [label, setLabel] = useState(DEFAULT_LABEL);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      code={buildPlaygroundCode({ variant, size, hasIcon, disabled, label })}
      controls={[
        {
          name: "variant",
          type: '"solid" | "outline" | "soft" | "ghost"',
          description: "모양 (docs/component_token.md 4장)",
          control: (
            <PlaygroundRadioControl
              label="variant"
              value={variant}
              options={VARIANT_OPTIONS}
              onValueChange={(next) => setVariant(next as ButtonVariant)}
            />
          ),
        },
        {
          name: "size",
          type: '"lg" | "md" | "sm"',
          description: "높이 44 / 36 / 32",
          control: (
            <PlaygroundRadioControl
              label="size"
              value={size}
              options={SIZE_OPTIONS}
              onValueChange={(next) => setSize(next as ButtonSize)}
            />
          ),
        },
        {
          name: "icon",
          type: "IconName",
          description: "글자 앞 아이콘 (예시는 refresh)",
          control: (
            <PlaygroundSwitchControl
              label="icon"
              checked={hasIcon}
              onCheckedChange={setHasIcon}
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
        {
          name: "children",
          type: "ReactNode",
          description: "버튼 글자",
          control: (
            <PlaygroundTextControl
              label="children"
              value={label}
              onValueChange={setLabel}
            />
          ),
        },
      ]}
      state={{ variant, size, icon: hasIcon ? "refresh" : undefined, disabled }}
      eventLogs={eventLogs}
      onReset={() => {
        setVariant("solid");
        setSize("lg");
        setHasIcon(false);
        setDisabled(false);
        setLabel(DEFAULT_LABEL);
        clearEventLogs();
      }}
    >
      <Button
        variant={variant}
        size={size}
        icon={hasIcon ? "refresh" : undefined}
        disabled={disabled}
        onClick={() => addEventLog("onClick")}
      >
        {label}
      </Button>
    </GuidePlayground>
  );
}

function SampleButtonPage() {
  return (
    <div>
      <h1 className="guide-title">Button Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<ButtonPlayground />}>
          <GuideBox
            title="variant"
            description="solid(주요 동작) · outline(보조 동작) · soft(강조가 필요한 보조 동작) · ghost(가벼운 동작). 한 영역에 solid는 하나만 둡니다."
            code={`<Button>업무로 시작</Button>
<Button variant="outline">업무로 시작</Button>
<Button variant="soft">업무로 시작</Button>
<Button variant="ghost">업무로 시작</Button>`}
          >
            <div className="flex flex-wrap items-center gap-4">
              {VARIANT_OPTIONS.map((variant) => (
                <Button key={variant} variant={variant}>
                  {DEFAULT_LABEL}
                </Button>
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="size"
            description="lg 44 · md 36 · sm 32. 같은 줄에 놓이는 버튼·입력은 같은 size를 씁니다."
            code={`<Button size="lg">업무로 시작</Button>
<Button size="md">업무로 시작</Button>
<Button size="sm">업무로 시작</Button>`}
          >
            <div className="flex flex-col gap-4">
              {SIZE_OPTIONS.map((size) => (
                <div key={size} className="flex flex-wrap items-center gap-4">
                  {VARIANT_OPTIONS.map((variant) => (
                    <Button key={variant} variant={variant} size={size}>
                      {DEFAULT_LABEL}
                    </Button>
                  ))}
                </div>
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="icon"
            description="icon에 아이콘 이름을 주면 글자 앞에 붙습니다. 아이콘은 lg·md 20px, sm 16px이고 좌우 여백이 줄어듭니다."
            code={`<Button icon="refresh">업무로 시작</Button>
<Button variant="outline" size="md" icon="refresh">업무로 시작</Button>
<Button variant="soft" size="sm" icon="refresh">업무로 시작</Button>`}
          >
            <div className="flex flex-col gap-4">
              {SIZE_OPTIONS.map((size) => (
                <div key={size} className="flex flex-wrap items-center gap-4">
                  {VARIANT_OPTIONS.map((variant) => (
                    <Button
                      key={variant}
                      variant={variant}
                      size={size}
                      icon="refresh"
                    >
                      {DEFAULT_LABEL}
                    </Button>
                  ))}
                </div>
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="disabled"
            description="사용할 수 없는 상태는 disabled 속성으로 표시합니다."
            code={`<Button disabled>업무로 시작</Button>
<Button variant="outline" disabled>업무로 시작</Button>`}
          >
            <div className="flex flex-wrap items-center gap-4">
              {VARIANT_OPTIONS.map((variant) => (
                <Button key={variant} variant={variant} disabled>
                  {DEFAULT_LABEL}
                </Button>
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="짝 배치"
            description="취소·확인처럼 짝을 이루면 왼쪽 outline, 오른쪽 solid, 같은 size로 둡니다. (docs/component_token.md 9.4)"
            code={`<div className="flex gap-2">
  <Button variant="outline" size="md">취소</Button>
  <Button size="md">확인</Button>
</div>`}
          >
            <div className="flex gap-2">
              <Button variant="outline" size="md">
                취소
              </Button>
              <Button size="md">확인</Button>
            </div>
          </GuideBox>

          <GuideBox
            title="링크 (asChild)"
            description="페이지 이동은 링크 의미를 유지하도록 asChild로 링크에 버튼 모양을 입힙니다."
            code={`<Button asChild variant="outline" size="md">
  <a href="#button-link">목록으로</a>
</Button>`}
          >
            <Button asChild variant="outline" size="md">
              <a href="#button-link">목록으로</a>
            </Button>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleButtonPage;
