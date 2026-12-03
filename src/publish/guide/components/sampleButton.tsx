import { useState, type ReactNode } from "react";

import { Button, Icon } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
  type GuidePlaygroundControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

type ButtonVariant = "default" | "outline" | "soft" | "text" | "ghost";
type ButtonSize = "default" | "md" | "sm";
type ButtonShape = "capsule" | "rounded" | "square";
type ButtonColor = "default" | "black" | "gray" | "grayBg";

const VARIANT_OPTIONS: ButtonVariant[] = [
  "default",
  "outline",
  "soft",
  "text",
  "ghost",
];
const SIZE_OPTIONS: ButtonSize[] = ["default", "md", "sm"];
const SHAPE_OPTIONS: ButtonShape[] = ["capsule", "rounded", "square"];
const NONE_VALUE = "__none__";
const DEFAULT_LABEL = "확인";
const ICON_LABEL = "검색";

/** variant별로 쓸 수 있는 color (docs/components/Button.md "쓸 수 있는 조합") */
const COLOR_OPTIONS_BY_VARIANT: Record<ButtonVariant, ButtonColor[]> = {
  default: ["default", "black"],
  outline: ["default", "gray", "grayBg"],
  soft: ["default"],
  text: ["default"],
  ghost: ["default"],
};

type ButtonPlaygroundValues = {
  variant: ButtonVariant;
  color: ButtonColor;
  size: ButtonSize;
  iconSize: ButtonSize | null;
  shape: ButtonShape;
  isUnderline: boolean;
  isDisabled: boolean;
  label: string;
};

/** 현재 컨트롤 값으로 사용 코드를 만듭니다. */
function buildPlaygroundCode({
  variant,
  color,
  size,
  iconSize,
  shape,
  isUnderline,
  isDisabled,
  label,
}: ButtonPlaygroundValues) {
  const props = [
    variant !== "default" ? `variant="${variant}"` : "",
    color !== "default" ? `color="${color}"` : "",
    !iconSize && size !== "default" ? `size="${size}"` : "",
    iconSize ? `iconSize="${iconSize}"` : "",
    shape !== "capsule" ? `shape="${shape}"` : "",
    variant === "text" && isUnderline ? "underline" : "",
    isDisabled ? "disabled" : "",
    iconSize ? `aria-label="${ICON_LABEL}"` : "",
    "onClick={handleClickButton}",
  ].filter(Boolean);

  let content = label;
  if (iconSize) {
    const iconPixel = iconSize === "sm" ? 16 : 20;
    content = `\n  <Icon name="search" size={${iconPixel}} aria-hidden />\n`;
  } else if (variant === "text") {
    content = `<span className="text">${label}</span>`;
  }

  return `<Button ${props.join(" ")}>${content}</Button>`;
}

/** Button Playground (이 페이지에서만 사용) */
function ButtonPlayground() {
  const [variant, setVariant] = useState<ButtonVariant>("default");
  const [color, setColor] = useState<ButtonColor>("default");
  const [size, setSize] = useState<ButtonSize>("default");
  const [iconSize, setIconSize] = useState<ButtonSize | null>(null);
  const [shape, setShape] = useState<ButtonShape>("capsule");
  const [isUnderline, setIsUnderline] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const [label, setLabel] = useState(DEFAULT_LABEL);
  const [clickCount, setClickCount] = useState(0);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  const colorOptions = COLOR_OPTIONS_BY_VARIANT[variant];
  const isIconOnly = iconSize !== null;
  // iconSize가 있으면 size는 무시됩니다. ghost는 글자가 있을 때만 size가 적용됩니다(Button.module.css).
  const isSizeApplied = !isIconOnly;
  // rounded는 size default·md에만 정의되어 있습니다(sm + rounded는 쓰지 않음).
  const isShapeRoundedUnsupported =
    shape === "rounded" && !isIconOnly && size === "sm";

  const handleChangeVariant = (nextValue: string) => {
    const nextVariant = nextValue as ButtonVariant;
    setVariant(nextVariant);
    // 이 variant에서 쓸 수 없는 color면 default로 되돌립니다.
    if (!COLOR_OPTIONS_BY_VARIANT[nextVariant].includes(color)) {
      setColor("default");
    }
  };

  const handleChangeIconSize = (nextValue: string) => {
    setIconSize(nextValue === NONE_VALUE ? null : (nextValue as ButtonSize));
  };

  const handleClickButton = () => {
    setClickCount((prev) => prev + 1);
    addEventLog("onClick");
  };

  const handleClickReset = () => {
    setVariant("default");
    setColor("default");
    setSize("default");
    setIconSize(null);
    setShape("capsule");
    setIsUnderline(false);
    setIsDisabled(false);
    setLabel(DEFAULT_LABEL);
    setClickCount(0);
    clearEventLogs();
  };

  const controls: GuidePlaygroundControl[] = [
    {
      name: "variant",
      type: '"default" | "outline" | "soft" | "text" | "ghost"',
      description:
        "모양. soft = 연한 채움 + 브랜드 글자, ghost = 배경·테두리 없음(글자 버튼에도 사용)",
      control: (
        <PlaygroundRadioControl
          label="variant"
          value={variant}
          options={VARIANT_OPTIONS}
          onValueChange={handleChangeVariant}
        />
      ),
    },
    {
      name: "color",
      type: '"default" | "black" | "gray" | "grayBg"',
      description:
        "색. 가이드에 있는 조합만 고를 수 있습니다 (default: black / outline: gray·grayBg / soft·text·ghost: default만)",
      control: (
        <PlaygroundRadioControl
          label="color"
          value={color}
          options={colorOptions}
          onValueChange={(nextValue) => setColor(nextValue as ButtonColor)}
          disabled={colorOptions.length < 2}
        />
      ),
    },
    {
      name: "size",
      type: '"default" | "md" | "sm"',
      description:
        "글자 버튼 크기 (높이 56 / 48 / 32). iconSize를 지정하면 적용되지 않습니다. ghost는 글자가 있을 때만 적용됩니다",
      control: (
        <PlaygroundRadioControl
          label="size"
          value={size}
          options={SIZE_OPTIONS}
          onValueChange={(nextValue) => setSize(nextValue as ButtonSize)}
          disabled={!isSizeApplied}
        />
      ),
    },
    {
      name: "iconSize",
      type: '"default" | "md" | "sm"',
      description:
        "아이콘 전용 버튼 크기 (40 / 36 / 28 정사각형). 지정하면 아이콘만 표시하고 aria-label을 붙입니다",
      control: (
        <PlaygroundRadioControl
          label="iconSize"
          value={iconSize ?? NONE_VALUE}
          options={[{ value: NONE_VALUE, label: "없음" }, ...SIZE_OPTIONS]}
          onValueChange={handleChangeIconSize}
        />
      ),
    },
    {
      name: "shape",
      type: '"capsule" | "rounded" | "square"',
      description:
        "capsule = 끝까지 둥긂(기본) / rounded = 둥근 사각(default 16 · md 12, sm에는 쓰지 않음) / square = 각진형(8)",
      control: (
        <PlaygroundRadioControl
          label="shape"
          value={shape}
          options={SHAPE_OPTIONS}
          onValueChange={(nextValue) => setShape(nextValue as ButtonShape)}
        />
      ),
    },
    {
      name: "underline",
      type: "boolean",
      description: "밑줄 항상 표시. variant가 text일 때만 적용됩니다",
      control: (
        <PlaygroundSwitchControl
          label="underline"
          checked={isUnderline}
          onCheckedChange={setIsUnderline}
          disabled={variant !== "text"}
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
          checked={isDisabled}
          onCheckedChange={setIsDisabled}
        />
      ),
    },
    {
      name: "children",
      type: "ReactNode",
      description: "버튼 글자 (iconSize를 지정하면 아이콘으로 바뀝니다)",
      control: (
        <PlaygroundTextControl
          label="children"
          value={label}
          onValueChange={setLabel}
          disabled={isIconOnly}
        />
      ),
    },
  ];

  let buttonContent: ReactNode = label;
  if (isIconOnly) {
    buttonContent = (
      <Icon name="search" size={iconSize === "sm" ? 16 : 20} aria-hidden />
    );
  } else if (variant === "text") {
    buttonContent = <span className="text">{label}</span>;
  }

  return (
    <GuidePlayground
      description="Controls에서 Props를 바꾸면 미리보기와 코드가 바로 바뀝니다. 미리보기 버튼을 누르면 onClick이 이벤트 로그에 남습니다."
      code={buildPlaygroundCode({
        variant,
        color,
        size,
        iconSize,
        shape,
        isUnderline,
        isDisabled,
        label,
      })}
      controls={controls}
      controlsNote="destructive·secondary·link variant는 코드에서 주석 처리되어 있어 넣지 않았습니다. type(기본 button)과 asChild는 모양이 아니라 폼 제출·링크 용도라 Controls에서 뺐습니다(docs/components/Button.md)."
      state={{
        variant,
        color,
        size: isSizeApplied ? size : "(적용 안 됨)",
        iconSize: iconSize ?? "(없음)",
        shape: isShapeRoundedUnsupported
          ? `${shape} (sm에는 정의 없음 → capsule 모양)`
          : shape,
        underline: variant === "text" ? isUnderline : "(적용 안 됨)",
        disabled: isDisabled,
        children: isIconOnly ? '<Icon name="search" />' : label,
        clickCount,
      }}
      eventLogs={eventLogs}
      onReset={handleClickReset}
    >
      <Button
        variant={variant}
        color={color}
        size={size}
        iconSize={iconSize}
        shape={shape}
        underline={variant === "text" && isUnderline}
        disabled={isDisabled}
        aria-label={isIconOnly ? ICON_LABEL : undefined}
        onClick={handleClickButton}
      >
        {buttonContent}
      </Button>
    </GuidePlayground>
  );
}

function SampleButtonPage() {
  return (
    <div className="guide-layout">
      <h1 className="guide-title">Button Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<ButtonPlayground />}>
          <GuideBox
            title="Variants : defalut"
            description="기본 버튼의 size와 square shape 조합을 확인합니다."
            code={`
<div className="flex flex-wrap gap-6">
  <div>
    <div className="mb-1.5 text-font-g">Sizes: default</div>
    <div className="gap-2 flex">
      <Button>Button</Button>
      <Button disabled>Button</Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: md</div>
    <div className="gap-2 flex">
      <Button size="md">Button</Button>
      <Button size="md" disabled>Button</Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: sm</div>
    <div className="gap-2 flex">
      <Button size="sm">Button</Button>
      <Button size="sm" disabled>Button</Button>
    </div>
  </div>
</div>
<div className="flex flex-wrap gap-6">
  <div>
    <div className="mb-1.5 text-font-g">Sizes: default + shape: square</div>
    <div className="gap-2 flex">
      <Button shape="square">Button</Button>
      <Button shape="square" disabled>Button</Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: md + shape: square</div>
    <div className="gap-2 flex">
      <Button size="md" shape="square">Button</Button>
      <Button size="md" shape="square" disabled>Button</Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: sm + shape: square</div>
    <div className="gap-2 flex">
      <Button size="sm" shape="square">Button</Button>
      <Button size="sm" shape="square" disabled>Button</Button>
    </div>
  </div>
</div>
        `}
          >
            <div className="flex flex-wrap gap-6">
              <div>
                <div className="mb-1.5 text-font-g">Sizes: default</div>
                <div className="gap-2 flex">
                  <Button>Button</Button>
                  <Button disabled>Button</Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">Sizes: md</div>
                <div className="gap-2 flex">
                  <Button size="md">Button</Button>
                  <Button size="md" disabled>
                    Button
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">Sizes: sm</div>
                <div className="gap-2 flex">
                  <Button size="sm">Button</Button>
                  <Button size="sm" disabled>
                    Button
                  </Button>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-6">
              <div>
                <div className="mb-1.5 text-font-g">
                  Sizes: default + shape: square
                </div>
                <div className="gap-2 flex">
                  <Button shape="square">Button</Button>
                  <Button shape="square" disabled>
                    Button
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">
                  Sizes: md + shape: square
                </div>
                <div className="gap-2 flex">
                  <Button size="md" shape="square">
                    Button
                  </Button>
                  <Button size="md" shape="square" disabled>
                    Button
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">
                  Sizes: sm + shape: square
                </div>
                <div className="gap-2 flex">
                  <Button size="sm" shape="square">
                    Button
                  </Button>
                  <Button size="sm" shape="square" disabled>
                    Button
                  </Button>
                </div>
              </div>
            </div>
          </GuideBox>

          <GuideBox
            title="Variants : defalut + color:black"
            description="기본 variant에 검정 색상 옵션을 적용한 케이스입니다."
            code={`
<div className="flex flex-wrap gap-6">
  <div>
    <div className="mb-1.5 text-font-g">Sizes: default</div>
    <div className="gap-2 flex">
      <Button color="black">Button</Button>
      <Button color="black" disabled>Button</Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: md</div>
    <div className="gap-2 flex">
      <Button color="black" size="md">Button</Button>
      <Button color="black" size="md" disabled>Button</Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: sm</div>
    <div className="gap-2 flex">
      <Button color="black" size="sm">Button</Button>
      <Button color="black" size="sm" disabled>Button</Button>
    </div>
  </div>
</div>
<div className="flex flex-wrap gap-6">
  <div>
    <div className="mb-1.5 text-font-g">Sizes: default + shape: square</div>
    <div className="gap-2 flex">
      <Button color="black" shape="square">
        <Icon name="arrow-left-right" />
        <span>Button</span>
      </Button>
      <Button color="black" shape="square" disabled>Button</Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: md + shape: square</div>
    <div className="gap-2 flex">
      <Button color="black" size="md" shape="square">
        <Icon name="arrow-left-right" />
        <span>Button</span>
      </Button>
      <Button color="black" size="md" shape="square" disabled>Button</Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: sm + shape: square</div>
    <div className="gap-2 flex">
      <Button color="black" size="sm" shape="square">
        <Icon name="arrow-left-right" />
        <span>Button</span>
      </Button>
      <Button color="black" size="sm" shape="square" disabled>Button</Button>
    </div>
  </div>
</div>
        `}
          >
            <div className="flex flex-wrap gap-6">
              <div>
                <div className="mb-1.5 text-font-g">Sizes: default</div>
                <div className="gap-2 flex">
                  <Button color="black">Button</Button>
                  <Button color="black" disabled>
                    Button
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">Sizes: md</div>
                <div className="gap-2 flex">
                  <Button color="black" size="md">
                    Button
                  </Button>
                  <Button color="black" size="md" disabled>
                    Button
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">Sizes: sm</div>
                <div className="gap-2 flex">
                  <Button color="black" size="sm">
                    Button
                  </Button>
                  <Button color="black" size="sm" disabled>
                    Button
                  </Button>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-6">
              <div>
                <div className="mb-1.5 text-font-g">
                  Sizes: default + shape: square
                </div>
                <div className="gap-2 flex">
                  <Button color="black" shape="square">
                    Button
                  </Button>
                  <Button color="black" shape="square" disabled>
                    Button
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">
                  Sizes: md + shape: square
                </div>
                <div className="gap-2 flex">
                  <Button color="black" size="md" shape="square">
                    Button
                  </Button>
                  <Button color="black" size="md" shape="square" disabled>
                    Button
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">
                  Sizes: sm + shape: square
                </div>
                <div className="gap-2 flex">
                  <Button color="black" size="sm" shape="square">
                    Button
                  </Button>
                  <Button color="black" size="sm" shape="square" disabled>
                    Button
                  </Button>
                </div>
              </div>
            </div>
          </GuideBox>

          <GuideBox
            title="Variants : outline"
            description="테두리형 outline 버튼의 size와 shape 조합입니다."
            code={`
<div className="flex flex-wrap gap-6">
  <div>
    <div className="mb-1.5 text-font-g">Sizes: default</div>
    <div className="gap-2 flex">
      <Button variant="outline">Button</Button>
      <Button variant="outline" disabled>Button</Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: md</div>
    <div className="gap-2 flex">
      <Button variant="outline" size="md">Button</Button>
      <Button variant="outline" size="md" disabled>Button</Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: sm</div>
    <div className="gap-2 flex">
      <Button variant="outline" size="sm">Button</Button>
      <Button variant="outline" size="sm" disabled>Button</Button>
    </div>
  </div>
</div>
<div className="flex flex-wrap gap-6">
  <div>
    <div className="mb-1.5 text-font-g">Sizes: default + shape: square</div>
    <div className="gap-2 flex">
      <Button variant="outline" shape="square">Button</Button>
      <Button variant="outline" shape="square" disabled>Button</Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: md + shape: square</div>
    <div className="gap-2 flex">
      <Button variant="outline" size="md" shape="square">Button</Button>
      <Button variant="outline" size="md" shape="square" disabled>Button</Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: sm + shape: square</div>
    <div className="gap-2 flex">
      <Button variant="outline" size="sm" shape="square">Button</Button>
      <Button variant="outline" size="sm" shape="square" disabled>Button</Button>
    </div>
  </div>
</div>
        `}
          >
            <div className="flex flex-wrap gap-6">
              <div>
                <div className="mb-1.5 text-font-g">Sizes: default</div>
                <div className="gap-2 flex">
                  <Button variant="outline">Button</Button>
                  <Button variant="outline" disabled>
                    Button
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">Sizes: md</div>
                <div className="gap-2 flex">
                  <Button variant="outline" size="md">
                    Button
                  </Button>
                  <Button variant="outline" size="md" disabled>
                    Button
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">Sizes: sm</div>
                <div className="gap-2 flex">
                  <Button variant="outline" size="sm">
                    Button
                  </Button>
                  <Button variant="outline" size="sm" disabled>
                    Button
                  </Button>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-6">
              <div>
                <div className="mb-1.5 text-font-g">
                  Sizes: default + shape: square
                </div>
                <div className="gap-2 flex">
                  <Button variant="outline" shape="square">
                    Button
                  </Button>
                  <Button variant="outline" shape="square" disabled>
                    Button
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">
                  Sizes: md + shape: square
                </div>
                <div className="gap-2 flex">
                  <Button variant="outline" size="md" shape="square">
                    Button
                  </Button>
                  <Button variant="outline" size="md" shape="square" disabled>
                    Button
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">
                  Sizes: sm + shape: square
                </div>
                <div className="gap-2 flex">
                  <Button variant="outline" size="sm" shape="square">
                    Button
                  </Button>
                  <Button variant="outline" size="sm" shape="square" disabled>
                    Button
                  </Button>
                </div>
              </div>
            </div>
          </GuideBox>

          <GuideBox
            title="Variants : outline + color:gray"
            description="outline variant에 gray, grayBg 컬러를 더한 확장형 케이스입니다."
            code={`
<div className="flex flex-wrap gap-6">
  <div>
    <div className="mb-1.5 text-font-g">Sizes: default</div>
    <div className="gap-2 flex">
      <Button variant="outline" color="gray">
        <Icon name="user-settings" />
        <span>Button</span>
      </Button>
      <Button variant="outline" color="gray" disabled>
        <Icon name="user-settings" />
        <span>Button</span>
      </Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: md</div>
    <div className="gap-2 flex">
      <Button variant="outline" color="gray" size="md">
        <Icon name="user-settings" />
        <span>Button</span>
      </Button>
      <Button variant="outline" color="gray" size="md" disabled>
        <Icon name="user-settings" />
        <span>Button</span>
      </Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: sm</div>
    <div className="gap-2 flex">
      <Button variant="outline" color="gray" size="sm">
        <Icon name="user-settings" />
        <span>Button</span>
      </Button>
      <Button variant="outline" color="gray" size="sm" disabled>
        <Icon name="user-settings" />
        <span>Button</span>
      </Button>
    </div>
  </div>
</div>
<div className="flex flex-wrap gap-6">
  <div>
    <div className="mb-1.5 text-font-g">Sizes: default + shape: square</div>
    <div className="gap-2 flex">
      <Button variant="outline" color="gray" shape="square">
        <Icon name="arrow-left-right" />
        <span>Button</span>
      </Button>
      <Button variant="outline" color="gray" shape="square" disabled>
        <Icon name="arrow-left-right" />
        <span>Button</span>
      </Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: md + shape: square</div>
    <div className="gap-2 flex">
      <Button variant="outline" color="gray" size="md" shape="square">
        <Icon name="arrow-left-right" />
        <span>Button</span>
      </Button>
      <Button variant="outline" color="gray" size="md" shape="square" disabled>
        <Icon name="arrow-left-right" />
        <span>Button</span>
      </Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: sm + shape: square</div>
    <div className="gap-2 flex">
      <Button variant="outline" color="gray" size="sm" shape="square">
        <Icon name="arrow-left-right" />
        <span>Button</span>
      </Button>
      <Button variant="outline" color="gray" size="sm" shape="square" disabled>
        <Icon name="arrow-left-right" />
        <span>Button</span>
      </Button>
    </div>
  </div>
</div>
<div className="flex flex-wrap gap-6">
  <div>
    <div className="mb-1.5 text-font-g">Sizes: default + shape: square + color:grayBg</div>
    <div className="gap-2 flex">
      <Button variant="outline" color="grayBg" shape="square">
        <Icon name="arrow-left-right" />
        <span>Button</span>
      </Button>
      <Button variant="outline" color="grayBg" shape="square" disabled>
        <Icon name="arrow-left-right" />
        <span>Button</span>
      </Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: md + shape: square + color:grayBg</div>
    <div className="gap-2 flex">
      <Button variant="outline" color="grayBg" size="md" shape="square">
        <Icon name="arrow-left-right" />
        <span>Button</span>
      </Button>
      <Button variant="outline" color="grayBg" size="md" shape="square" disabled>
        <Icon name="arrow-left-right" />
        <span>Button</span>
      </Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: sm + shape: square + color:grayBg</div>
    <div className="gap-2 flex">
      <Button variant="outline" color="grayBg" size="sm" shape="square">
        <Icon name="arrow-left-right" />
        <span>Button</span>
      </Button>
      <Button variant="outline" color="grayBg" size="sm" shape="square" disabled>
        <Icon name="arrow-left-right" />
        <span>Button</span>
      </Button>
    </div>
  </div>
</div>
        `}
          >
            <div className="flex flex-wrap gap-6">
              <div>
                <div className="mb-1.5 text-font-g">Sizes: default</div>
                <div className="gap-2 flex">
                  <Button variant="outline" color="gray">
                    <Icon name="user-settings" />
                    <span>Button</span>
                  </Button>
                  <Button variant="outline" color="gray" disabled>
                    <Icon name="user-settings" />
                    <span>Button</span>
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">Sizes: md</div>
                <div className="gap-2 flex">
                  <Button variant="outline" color="gray" size="md">
                    <Icon name="user-settings" />
                    <span>Button</span>
                  </Button>
                  <Button variant="outline" color="gray" size="md" disabled>
                    <Icon name="user-settings" />
                    <span>Button</span>
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">Sizes: sm</div>
                <div className="gap-2 flex">
                  <Button variant="outline" color="gray" size="sm">
                    <Icon name="user-settings" />
                    <span>Button</span>
                  </Button>
                  <Button variant="outline" color="gray" size="sm" disabled>
                    <Icon name="user-settings" />
                    <span>Button</span>
                  </Button>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-6">
              <div>
                <div className="mb-1.5 text-font-g">
                  Sizes: default + shape: square
                </div>
                <div className="gap-2 flex">
                  <Button variant="outline" color="gray" shape="square">
                    <Icon name="arrow-left-right" />
                    <span>Button</span>
                  </Button>
                  <Button variant="outline" color="gray" shape="square" disabled>
                    <Icon name="arrow-left-right" />
                    <span>Button</span>
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">
                  Sizes: md + shape: square
                </div>
                <div className="gap-2 flex">
                  <Button variant="outline" color="gray" size="md" shape="square">
                    <Icon name="arrow-left-right" />
                    <span>Button</span>
                  </Button>
                  <Button
                    variant="outline"
                    color="gray"
                    size="md"
                    shape="square"
                    disabled
                  >
                    <Icon name="arrow-left-right" />
                    <span>Button</span>
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">
                  Sizes: sm + shape: square
                </div>
                <div className="gap-2 flex">
                  <Button variant="outline" color="gray" size="sm" shape="square">
                    <Icon name="arrow-left-right" />
                    <span>Button</span>
                  </Button>
                  <Button
                    variant="outline"
                    color="gray"
                    size="sm"
                    shape="square"
                    disabled
                  >
                    <Icon name="arrow-left-right" />
                    <span>Button</span>
                  </Button>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-6">
              <div>
                <div className="mb-1.5 text-font-g">
                  Sizes: default + shape: square + color:grayBg
                </div>
                <div className="gap-2 flex">
                  <Button variant="outline" color="grayBg" shape="square">
                    <Icon name="arrow-left-right" />
                    <span>Button</span>
                  </Button>
                  <Button
                    variant="outline"
                    color="grayBg"
                    shape="square"
                    disabled
                  >
                    <Icon name="arrow-left-right" />
                    <span>Button</span>
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">
                  Sizes: md + shape: square + color:grayBg
                </div>
                <div className="gap-2 flex">
                  <Button
                    variant="outline"
                    color="grayBg"
                    size="md"
                    shape="square"
                  >
                    <Icon name="arrow-left-right" />
                    <span>Button</span>
                  </Button>
                  <Button
                    variant="outline"
                    color="grayBg"
                    size="md"
                    shape="square"
                    disabled
                  >
                    <Icon name="arrow-left-right" />
                    <span>Button</span>
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">
                  Sizes: sm + shape: square + color:grayBg
                </div>
                <div className="gap-2 flex">
                  <Button
                    variant="outline"
                    color="grayBg"
                    size="sm"
                    shape="square"
                  >
                    <Icon name="arrow-left-right" />
                    <span>Button</span>
                  </Button>
                  <Button
                    variant="outline"
                    color="grayBg"
                    size="sm"
                    shape="square"
                    disabled
                  >
                    <Icon name="arrow-left-right" />
                    <span>Button</span>
                  </Button>
                </div>
              </div>
            </div>
          </GuideBox>

          <GuideBox
            title="Variants : outline + color:gray + iconOnly"
            description="텍스트 없이 아이콘만 표시하는 사각 outline 버튼 예시입니다."
            code={`
<div className="flex flex-wrap gap-6">
  <div>
    <div className="mb-1.5 text-font-g">Sizes: default + shape: square + color:gray</div>
    <div className="gap-2 flex">
      <Button variant="outline" color="gray" shape="square" aria-label="전환">
        <Icon name="arrow-left-right" aria-hidden />
      </Button>
      <Button variant="outline" color="gray" shape="square" disabled aria-label="전환">
        <Icon name="arrow-left-right" aria-hidden />
      </Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: md + shape: square + color:gray</div>
    <div className="gap-2 flex">
      <Button variant="outline" color="gray" size="md" shape="square" aria-label="전환">
        <Icon name="arrow-left-right" aria-hidden />
      </Button>
      <Button variant="outline" color="gray" size="md" shape="square" disabled aria-label="전환">
        <Icon name="arrow-left-right" aria-hidden />
      </Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: sm + shape: square + color:gray</div>
    <div className="gap-2 flex">
      <Button variant="outline" color="gray" size="sm" shape="square" aria-label="전환">
        <Icon name="arrow-left-right" aria-hidden />
      </Button>
      <Button variant="outline" color="gray" size="sm" shape="square" disabled aria-label="전환">
        <Icon name="arrow-left-right" aria-hidden />
      </Button>
    </div>
  </div>
</div>
        `}
          >
            <div className="flex flex-wrap gap-6">
              <div>
                <div className="mb-1.5 text-font-g">
                  Sizes: default + shape: square + color:gray
                </div>
                <div className="gap-2 flex">
                  <Button variant="outline" color="gray" shape="square" aria-label="전환">
                    <Icon name="arrow-left-right" aria-hidden />
                  </Button>
                  <Button variant="outline" color="gray" shape="square" disabled aria-label="전환">
                    <Icon name="arrow-left-right" aria-hidden />
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">
                  Sizes: md + shape: square + color:gray
                </div>
                <div className="gap-2 flex">
                  <Button variant="outline" color="gray" size="md" shape="square" aria-label="전환">
                    <Icon name="arrow-left-right" aria-hidden />
                  </Button>
                  <Button
                    variant="outline"
                    color="gray"
                    size="md"
                    shape="square"
                    disabled

                    aria-label="전환"
                  >
                    <Icon name="arrow-left-right" aria-hidden />
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">
                  Sizes: sm + shape: square + color:gray
                </div>
                <div className="gap-2 flex">
                  <Button variant="outline" color="gray" size="sm" shape="square" aria-label="전환">
                    <Icon name="arrow-left-right" aria-hidden />
                  </Button>
                  <Button
                    variant="outline"
                    color="gray"
                    size="sm"
                    shape="square"
                    disabled

                    aria-label="전환"
                  >
                    <Icon name="arrow-left-right" aria-hidden />
                  </Button>
                </div>
              </div>
            </div>
          </GuideBox>

          <GuideBox
            title="Variants : text"
            description="배경 없이 텍스트 액션처럼 쓰는 버튼 스타일입니다."
            code={`
<div className="flex flex-wrap gap-6">
  <div>
    <div className="mb-1.5 text-font-g">Sizes: default</div>
    <div className="gap-2 flex">
      <Button variant="text">
        <Icon name="arrow-left-right" size={16} />
        <span className="text">button</span>
      </Button>
      <Button variant="text" disabled>
        <Icon name="arrow-left-right" />
        <span className="text">button</span>
      </Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: md</div>
    <div className="gap-2 flex">
      <Button variant="text" size="md">
        <Icon name="arrow-left-right" />
        <span className="text">button</span>
      </Button>
      <Button variant="text" size="md" disabled>
        <Icon name="arrow-left-right" />
        <span className="text">button</span>
      </Button>
    </div>
  </div>
  <div>
    <div className="mb-1.5 text-font-g">Sizes: sm</div>
    <div className="gap-2 flex">
      <Button variant="text" size="sm">
        <Icon name="arrow-left-right" />
        <span className="text">button</span>
      </Button>
      <Button variant="text" size="sm" disabled>
        <Icon name="arrow-left-right" />
        <span className="text">button</span>
      </Button>
    </div>
  </div>
</div>
        `}
          >
            <div className="flex flex-wrap gap-6">
              <div>
                <div className="mb-1.5 text-font-g">Sizes: default</div>
                <div className="gap-2 flex">
                  <Button variant="text">
                    <Icon name="arrow-left-right" size={16} />
                    <span className="text">button</span>
                  </Button>
                  <Button variant="text" disabled>
                    <Icon name="arrow-left-right" />
                    <span className="text">button</span>
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">Sizes: md</div>
                <div className="gap-2 flex">
                  <Button variant="text" size="md">
                    <Icon name="arrow-left-right" />
                    <span className="text">button</span>
                  </Button>
                  <Button variant="text" size="md" disabled>
                    <Icon name="arrow-left-right" />
                    <span className="text">button</span>
                  </Button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-font-g">Sizes: sm</div>
                <div className="gap-2 flex">
                  <Button variant="text" size="sm">
                    <Icon name="arrow-left-right" />
                    <span className="text">button</span>
                  </Button>
                  <Button variant="text" size="sm" disabled>
                    <Icon name="arrow-left-right" />
                    <span className="text">button</span>
                  </Button>
                </div>
              </div>
            </div>
          </GuideBox>

          <GuideBox
            title="Variants : ghost"
            description="아이콘 액션에 어울리는 원형 ghost 버튼 케이스입니다."
            code={`
<div className="flex flex-wrap gap-6">
  <div>
    <div className="mb-1.5 text-font-g">Sizes: default</div>
    <div className="gap-2 flex">
      <Button
        variant="ghost"
        className="size-12 rounded-full hover:bg-box"

        aria-label="전환"
      >
        <Icon name="arrow-left-right" size={24} aria-hidden />
      </Button>
    </div>
  </div>
</div>
        `}
          >
            <div className="flex flex-wrap gap-6">
              <div>
                <div className="mb-1.5 text-font-g">Sizes: default</div>
                <div className="gap-2 flex">
                  <Button
                    variant="ghost"
                    className="size-12 rounded-full hover:bg-box"

                    aria-label="전환"
                  >
                    <Icon name="arrow-left-right" size={24} aria-hidden />
                  </Button>
                </div>
              </div>
            </div>
          </GuideBox>

          <GuideBox
            title="Variants : ghost (글자 버튼)"
            description="배경·테두리 없는 글자 버튼입니다. 글자가 있으면 size가 적용됩니다. 아이콘만 있는 ghost는 위 예시처럼 지금 모양 그대로입니다."
            code={`
<div className="gap-2 flex items-center">
  <Button variant="ghost">Button</Button>
  <Button variant="ghost" size="md">Button</Button>
  <Button variant="ghost" size="sm">Button</Button>
  <Button variant="ghost" disabled>Button</Button>
</div>
        `}
          >
            <div className="gap-2 flex items-center">
              <Button variant="ghost">Button</Button>
              <Button variant="ghost" size="md">
                Button
              </Button>
              <Button variant="ghost" size="sm">
                Button
              </Button>
              <Button variant="ghost" disabled>
                Button
              </Button>
            </div>
          </GuideBox>

          <GuideBox
            title="Variants : soft"
            description="연한 채움 + 브랜드 글자 버튼입니다. color는 default만 씁니다."
            code={`
<div className="gap-2 flex items-center">
  <Button variant="soft">Button</Button>
  <Button variant="soft" size="md">Button</Button>
  <Button variant="soft" size="sm">Button</Button>
  <Button variant="soft" disabled>Button</Button>
</div>
        `}
          >
            <div className="gap-2 flex items-center">
              <Button variant="soft">Button</Button>
              <Button variant="soft" size="md">
                Button
              </Button>
              <Button variant="soft" size="sm">
                Button
              </Button>
              <Button variant="soft" disabled>
                Button
              </Button>
            </div>
          </GuideBox>

          <GuideBox
            title="shape : capsule · rounded · square"
            description="capsule(기본) = 끝까지 둥긂, rounded = 둥근 사각(default 16 · md 12), square = 각진형(8). rounded는 sm에 쓰지 않습니다."
            code={`
<div className="gap-2 flex flex-wrap items-center">
  <Button>capsule</Button>
  <Button shape="rounded">rounded</Button>
  <Button size="md" shape="rounded">rounded md</Button>
  <Button variant="soft" shape="rounded">rounded soft</Button>
  <Button shape="square">square</Button>
</div>
        `}
          >
            <div className="gap-2 flex flex-wrap items-center">
              <Button>capsule</Button>
              <Button shape="rounded">rounded</Button>
              <Button size="md" shape="rounded">
                rounded md
              </Button>
              <Button variant="soft" shape="rounded">
                rounded soft
              </Button>
              <Button shape="square">square</Button>
            </div>
          </GuideBox>

          <GuideBox
            title="Variants : text + underline"
            description="밑줄을 항상 표시하는 글자 링크입니다. underline은 variant가 text일 때만 씁니다."
            code={`
<div className="gap-4 flex items-center">
  <Button variant="text" underline>
    <span className="text">자세히 보기</span>
  </Button>
  <Button variant="text" underline disabled>
    <span className="text">자세히 보기</span>
  </Button>
</div>
        `}
          >
            <div className="gap-4 flex items-center">
              <Button variant="text" underline>
                <span className="text">자세히 보기</span>
              </Button>
              <Button variant="text" underline disabled>
                <span className="text">자세히 보기</span>
              </Button>
            </div>
          </GuideBox>

          <GuideBox
            title="iconSize : 아이콘 전용 버튼"
            description="아이콘만 있는 정사각형 버튼 크기입니다. 글자 버튼 크기(size)와 별도 Props이며, iconSize를 지정하면 size는 적용되지 않습니다. aria-label은 필수입니다."
            code={`
<div className="gap-2 flex items-center">
  <Button variant="outline" color="gray" iconSize="default" aria-label="검색">
    <Icon name="search" size={20} aria-hidden />
  </Button>
  <Button variant="outline" color="gray" iconSize="md" aria-label="검색">
    <Icon name="search" size={20} aria-hidden />
  </Button>
  <Button variant="outline" color="gray" iconSize="sm" aria-label="검색">
    <Icon name="search" size={16} aria-hidden />
  </Button>
</div>
        `}
          >
            <div className="gap-2 flex items-center">
              <Button variant="outline" color="gray" iconSize="default" aria-label="검색">
                <Icon name="search" size={20} aria-hidden />
              </Button>
              <Button variant="outline" color="gray" iconSize="md" aria-label="검색">
                <Icon name="search" size={20} aria-hidden />
              </Button>
              <Button variant="outline" color="gray" iconSize="sm" aria-label="검색">
                <Icon name="search" size={16} aria-hidden />
              </Button>
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export { SampleButtonPage };
export default SampleButtonPage;
