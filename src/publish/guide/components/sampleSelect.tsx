import * as React from "react";
import {
  SelectMultiple,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectSimple,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundCheckboxControl,
  PlaygroundRadioControl,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
  type GuidePlaygroundControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const statusOptions = [
  { value: "pending", label: "대기" },
  { value: "reviewing", label: "심사중" },
  { value: "approved", label: "승인" },
  { value: "rejected", label: "반려" },
];

const channelOptions = [
  { value: "email", label: "이메일" },
  { value: "sms", label: "문자" },
  { value: "push", label: "앱 알림" },
  { value: "call", label: "전화" },
];

const STATUS_VALUES = statusOptions.map((option) => option.value);
const DEFAULT_VARIANT_VALUE = "(없음)";
const DEFAULT_PLACEHOLDER = "선택하세요";

/** 상태 목록 (샘플 공용) */
function StatusItems() {
  return (
    <>
      {statusOptions.map((option) => (
        <SelectItem key={option.value} value={option.value}>
          {option.label}
        </SelectItem>
      ))}
    </>
  );
}

/** 샘플 칸 하나: 위에 상태 이름, 아래에 컴포넌트 (Figma 160×32) */
function StateCell({
  name,
  children,
}: {
  name: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex w-40 flex-col gap-2">
      <div className="text-sm text-text-tertiary">{name}</div>
      {children}
    </div>
  );
}

type SelectPlaygroundOptions = {
  selectedValue: string;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  isResetEnabled: boolean;
  hasAttached: boolean;
  placeholder: string;
  disabledValues: string[];
};

/** 현재 컨트롤 값으로 사용 코드를 만듭니다. */
function buildPlaygroundCode({
  selectedValue,
  isDisabled,
  isReadOnly,
  isInvalid,
  isResetEnabled,
  hasAttached,
  placeholder,
  disabledValues,
}: SelectPlaygroundOptions) {
  const rootProps = [
    isDisabled ? "disabled" : "",
    isReadOnly ? "readOnly" : "",
    isInvalid ? "invalid" : "",
    isResetEnabled ? "resetEnabled" : "",
  ]
    .filter(Boolean)
    .map((prop) => `\n  ${prop}`)
    .join("");
  const triggerProps = hasAttached ? ' variant="attached"' : "";

  const items = statusOptions
    .map((option) => {
      const disabledProp = disabledValues.includes(option.value)
        ? " disabled"
        : "";
      return `    <SelectItem value="${option.value}"${disabledProp}>${option.label}</SelectItem>`;
    })
    .join("\n");

  return `const [value, setValue] = useState("${selectedValue}");
const [open, setOpen] = useState(false);

<Select
  value={value}
  onValueChange={setValue}
  open={open}
  onOpenChange={setOpen}${rootProps}
>
  <SelectTrigger${triggerProps} aria-label="상태" className="w-40">
    <SelectValue placeholder="${placeholder}" />
  </SelectTrigger>
  <SelectContent>
${items}
  </SelectContent>
</Select>`;
}

/** Select Playground (이 페이지에서만 사용) */
function SelectPlayground() {
  const [selectedValue, setSelectedValue] = React.useState("");
  const [isOpen, setIsOpen] = React.useState(false);
  const [isDisabled, setIsDisabled] = React.useState(false);
  const [isReadOnly, setIsReadOnly] = React.useState(false);
  const [isInvalid, setIsInvalid] = React.useState(false);
  const [isResetEnabled, setIsResetEnabled] = React.useState(false);
  const [hasAttached, setHasAttached] = React.useState(false);
  const [placeholder, setPlaceholder] = React.useState(DEFAULT_PLACEHOLDER);
  const [disabledValues, setDisabledValues] = React.useState<string[]>([]);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  const handleChangeSelectValue = (nextValue: string) => {
    setSelectedValue(nextValue);
    addEventLog("onValueChange", nextValue);
  };

  const handleChangeSelectOpen = (nextOpen: boolean) => {
    setIsOpen(nextOpen);
    addEventLog("onOpenChange", nextOpen);
  };

  // 제어형 + resetValue 기본(undefined)이면 onValueChange가 불리지 않아 onResetValue에서 값을 비웁니다.
  const handleResetSelectValue = (nextValue: string | undefined) => {
    setSelectedValue(nextValue ?? "");
    addEventLog("onResetValue", nextValue);
  };

  const handleClickReset = () => {
    setSelectedValue("");
    setIsOpen(false);
    setIsDisabled(false);
    setIsReadOnly(false);
    setIsInvalid(false);
    setIsResetEnabled(false);
    setHasAttached(false);
    setPlaceholder(DEFAULT_PLACEHOLDER);
    setDisabledValues([]);
    clearEventLogs();
  };

  const controls: GuidePlaygroundControl[] = [
    {
      name: "invalid",
      type: "boolean",
      description: "오류 상태 (Figma state=error). 트리거에 aria-invalid가 붙습니다",
      control: (
        <PlaygroundSwitchControl
          label="invalid"
          checked={isInvalid}
          onCheckedChange={setIsInvalid}
        />
      ),
    },
    {
      name: "disabled",
      type: "boolean",
      description: "사용할 수 없는 상태 (Figma state=disabled)",
      control: (
        <PlaygroundSwitchControl
          label="disabled"
          checked={isDisabled}
          onCheckedChange={setIsDisabled}
        />
      ),
    },
    {
      name: "readOnly",
      type: "boolean",
      description: "읽기전용 (Figma state=readonly). 목록이 열리지 않습니다",
      control: (
        <PlaygroundSwitchControl
          label="readOnly"
          checked={isReadOnly}
          onCheckedChange={setIsReadOnly}
        />
      ),
    },
    {
      name: "resetEnabled",
      type: "boolean",
      description: "값이 있을 때 트리거 오른쪽에 리셋 버튼 표시",
      control: (
        <PlaygroundSwitchControl
          label="resetEnabled"
          checked={isResetEnabled}
          onCheckedChange={setIsResetEnabled}
        />
      ),
    },
    {
      name: "SelectTrigger variant",
      type: '"attached"',
      description: "화살표를 별도 칸으로 분리한 모양 (Figma에 없음, 기존 기능)",
      control: (
        <PlaygroundRadioControl
          label="variant"
          value={hasAttached ? "attached" : DEFAULT_VARIANT_VALUE}
          options={[DEFAULT_VARIANT_VALUE, "attached"]}
          onValueChange={(next) => setHasAttached(next === "attached")}
        />
      ),
    },
    {
      name: "SelectValue placeholder",
      type: "string",
      description: "값이 없을 때 보이는 문구",
      control: (
        <PlaygroundTextControl
          label="placeholder"
          value={placeholder}
          onValueChange={setPlaceholder}
        />
      ),
    },
    {
      name: "SelectItem disabled",
      type: "boolean",
      description: "선택할 수 없는 항목",
      control: (
        <PlaygroundCheckboxControl
          label="SelectItem disabled"
          value={disabledValues}
          options={STATUS_VALUES}
          onValueChange={setDisabledValues}
        />
      ),
    },
  ];

  return (
    <GuidePlayground
      description="Controls에서 Props를 바꾸면 미리보기와 코드가 바로 바뀝니다. 미리보기에서 열고 고르면 Controls의 value·open이 함께 바뀝니다(제어형)."
      code={buildPlaygroundCode({
        selectedValue,
        isDisabled,
        isReadOnly,
        isInvalid,
        isResetEnabled,
        hasAttached,
        placeholder,
        disabledValues,
      })}
      controls={controls}
      controlsNote="focused·filled는 Prop이 아닙니다(포커스·열림, 값 선택 시 자동). 여러 개 선택(SelectMultiple)·한 줄 구성(SelectSimple)은 Samples 탭을 참고하세요. resetValue는 기본값(undefined, placeholder 표시)으로 두었습니다."
      state={{
        value: selectedValue,
        open: isOpen,
        invalid: isInvalid,
        disabled: isDisabled,
        readOnly: isReadOnly,
        resetEnabled: isResetEnabled,
        variant: hasAttached ? "attached" : null,
        placeholder,
        disabledItems: disabledValues,
      }}
      eventLogs={eventLogs}
      onReset={handleClickReset}
    >
      <Select
        value={selectedValue}
        onValueChange={handleChangeSelectValue}
        open={isOpen}
        onOpenChange={handleChangeSelectOpen}
        disabled={isDisabled}
        readOnly={isReadOnly}
        invalid={isInvalid}
        resetEnabled={isResetEnabled}
        onResetValue={handleResetSelectValue}
      >
        <SelectTrigger
          variant={hasAttached ? "attached" : undefined}
          aria-label="상태"
          className="w-40"
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {statusOptions.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              disabled={disabledValues.includes(option.value)}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </GuidePlayground>
  );
}

function SampleSelectPage() {
  const [selectedChannels, setSelectedChannels] = React.useState<string[]>([
    "email",
  ]);

  return (
    <div>
      <h1 className="guide-title">Select Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<SelectPlayground />}>
          <GuideBox
            title="Figma state"
            description="높이 32 트리거입니다. focused는 키보드 포커스(:focus-visible)·목록 열림, filled는 값이 있으면 자동, error는 invalid, disabled·readonly는 disabled·readOnly로 표현합니다. state Prop은 없습니다. 펼쳐지는 목록은 Figma 디자인이 없어 기존 모양입니다."
            code={`<Select>                                  {/* default · Tab/클릭하면 focused */}
  <SelectTrigger aria-label="상태"><SelectValue placeholder="선택하세요" /></SelectTrigger>
  <SelectContent>…</SelectContent>
</Select>
<Select defaultValue="approved">…</Select>          {/* filled */}
<Select defaultValue="approved" invalid>…</Select>  {/* error */}
<Select disabled>…</Select>                         {/* disabled */}
<Select defaultValue="approved" readOnly>…</Select> {/* readonly */}`}
          >
            <div className="flex flex-wrap gap-4">
              {(
                [
                  { name: "default", props: {} },
                  { name: "focused (Tab·열기)", props: {} },
                  { name: "filled", props: { defaultValue: "approved" } },
                  {
                    name: "error",
                    props: { defaultValue: "approved", invalid: true },
                  },
                  { name: "disabled", props: { disabled: true } },
                  {
                    name: "readonly",
                    props: { defaultValue: "approved", readOnly: true },
                  },
                ] as const
              ).map(({ name, props }) => (
                <StateCell key={name} name={name}>
                  <Select {...props}>
                    <SelectTrigger aria-label="상태">
                      <SelectValue placeholder="선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      <StatusItems />
                    </SelectContent>
                  </Select>
                </StateCell>
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="label · 상자 안 왼쪽 레이블"
            description="Figma Select에는 없지만 기존 기능을 유지합니다. SelectTrigger에 label을 주면 상자 안 왼쪽(너비 80)에 레이블을 두고 aria-labelledby로 트리거 이름이 됩니다."
            code={`<Select defaultValue="pending">
  <SelectTrigger label="상태">
    <SelectValue placeholder="선택하세요" />
  </SelectTrigger>
  <SelectContent>…</SelectContent>
</Select>`}
          >
            <div className="max-w-xs">
              <Select defaultValue="pending">
                <SelectTrigger label="상태">
                  <SelectValue placeholder="선택하세요" />
                </SelectTrigger>
                <SelectContent>
                  <StatusItems />
                </SelectContent>
              </Select>
            </div>
          </GuideBox>

          <GuideBox
            title="resetEnabled"
            description="값이 있을 때만 트리거 오른쪽에 리셋 버튼(cross-circle 16)이 보입니다. 누르면 resetValue(기본 undefined → placeholder)로 돌아갑니다. disabled·readOnly에서는 보이지 않습니다."
            code={`<Select resetEnabled resetLabel="상태 선택 지우기" defaultValue="reviewing">
  <SelectTrigger aria-label="상태" className="w-40">
    <SelectValue placeholder="선택하세요" />
  </SelectTrigger>
  <SelectContent>…</SelectContent>
</Select>`}
          >
            <div className="w-40">
              <Select
                resetEnabled
                resetLabel="상태 선택 지우기"
                defaultValue="reviewing"
              >
                <SelectTrigger aria-label="상태">
                  <SelectValue placeholder="선택하세요" />
                </SelectTrigger>
                <SelectContent>
                  <StatusItems />
                </SelectContent>
              </Select>
            </div>
          </GuideBox>

          <GuideBox
            title="SelectSimple (label + options)"
            description="options 배열만 넘겨 트리거·목록을 한 번에 구성합니다. Select(Root) Props(invalid·disabled·readOnly 등)를 그대로 받습니다."
            code={`<SelectSimple label="상태" options={statusOptions} placeholder="선택하세요" defaultValue="pending" />
<SelectSimple label="심사 결과" options={statusOptions} placeholder="선택하세요" invalid />`}
          >
            <div className="grid max-w-xl gap-4 md:grid-cols-2">
              <SelectSimple
                label="상태"
                options={statusOptions}
                placeholder="선택하세요"
                defaultValue="pending"
              />
              <SelectSimple
                label="심사 결과"
                options={statusOptions}
                placeholder="선택하세요"
                invalid
              />
            </div>
          </GuideBox>

          <GuideBox
            title="SelectMultiple"
            description="여러 값을 고르는 선택 필드입니다. 트리거 모양은 Select와 같고, 고른 개수가 오른쪽에 표시됩니다."
            code={`const [selectedChannels, setSelectedChannels] = useState<string[]>(["email"]);

<SelectMultiple
  options={channelOptions}
  value={selectedChannels}
  onValueChange={setSelectedChannels}
  placeholder="알림 채널 선택"
  resetEnabled
/>`}
          >
            <div className="max-w-xs">
              <SelectMultiple
                options={channelOptions}
                value={selectedChannels}
                onValueChange={setSelectedChannels}
                placeholder="알림 채널 선택"
                resetEnabled
              />
            </div>
          </GuideBox>

          <GuideBox
            title="Group and separator"
            description="목록 안에서 항목을 묶을 때 SelectGroup·SelectLabel·SelectSeparator를 씁니다."
            code={`<Select>
  <SelectTrigger aria-label="담당 부서" className="w-40">
    <SelectValue placeholder="선택하세요" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>영업</SelectLabel>
      <SelectItem value="sales1">영업 1팀</SelectItem>
      <SelectItem value="sales2">영업 2팀</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectGroup>
      <SelectLabel>지원</SelectLabel>
      <SelectItem value="cs">고객지원팀</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>`}
          >
            <div className="w-40">
              <Select>
                <SelectTrigger aria-label="담당 부서">
                  <SelectValue placeholder="선택하세요" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>영업</SelectLabel>
                    <SelectItem value="sales1">영업 1팀</SelectItem>
                    <SelectItem value="sales2">영업 2팀</SelectItem>
                  </SelectGroup>
                  <SelectSeparator />
                  <SelectGroup>
                    <SelectLabel>지원</SelectLabel>
                    <SelectItem value="cs">고객지원팀</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </GuideBox>

          <GuideBox
            title="attached (분리형)"
            description="Figma에는 없지만 기존 기능을 유지합니다. 화살표를 32×32 별도 칸으로 분리하고, 상태 테두리는 화살표 칸에 표시됩니다."
            code={`<Select defaultValue="approved">
  <SelectTrigger variant="attached" aria-label="상태" className="w-40">
    <SelectValue placeholder="선택하세요" />
  </SelectTrigger>
  <SelectContent>…</SelectContent>
</Select>`}
          >
            <div className="flex flex-wrap gap-4">
              <StateCell name="default">
                <Select>
                  <SelectTrigger variant="attached" aria-label="상태">
                    <SelectValue placeholder="선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    <StatusItems />
                  </SelectContent>
                </Select>
              </StateCell>
              <StateCell name="error">
                <Select defaultValue="approved" invalid>
                  <SelectTrigger variant="attached" aria-label="상태">
                    <SelectValue placeholder="선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    <StatusItems />
                  </SelectContent>
                </Select>
              </StateCell>
              <StateCell name="disabled">
                <Select disabled>
                  <SelectTrigger variant="attached" aria-label="상태">
                    <SelectValue placeholder="선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    <StatusItems />
                  </SelectContent>
                </Select>
              </StateCell>
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleSelectPage;
