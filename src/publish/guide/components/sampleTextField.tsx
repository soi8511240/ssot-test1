import { useState, type ChangeEvent, type ReactNode } from "react";

import {
  Icon,
  TextField,
  TextFieldGroup,
  TextFieldGroupAddon,
  TextFieldGroupButton,
  TextFieldGroupInput,
  TextFieldGroupText,
} from "@/components/ui";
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

type HtmlInputType = "text" | "password" | "email" | "tel";

const INPUT_TYPES: HtmlInputType[] = ["text", "password", "email", "tel"];
const DEFAULT_PLACEHOLDER = "입력하세요";
const RESET_LABEL = "입력값 지우기";

/** 샘플 칸 하나: 위에 상태 이름, 아래에 컴포넌트 (Figma 160×32) */
function StateCell({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="flex w-40 flex-col gap-2">
      <div className="text-sm text-text-tertiary">{name}</div>
      {children}
    </div>
  );
}

type TextFieldPlaygroundOptions = {
  label: string;
  suffix: string;
  search: boolean;
  inputType: HtmlInputType;
  inputValue: string;
  placeholder: string;
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  isResetEnabled: boolean;
};

/** 현재 컨트롤 값으로 사용 코드를 만듭니다. */
function buildPlaygroundCode({
  label,
  suffix,
  search,
  inputType,
  inputValue,
  placeholder,
  isDisabled,
  isReadOnly,
  isInvalid,
  isResetEnabled,
}: TextFieldPlaygroundOptions) {
  const props = [
    label ? `label="${label}"` : 'aria-label="금액"',
    inputType === "text" ? "" : `type="${inputType}"`,
    "value={value}",
    "onChange={(e) => setValue(e.target.value)}",
    placeholder ? `placeholder="${placeholder}"` : "",
    suffix ? `suffix="${suffix}"` : "",
    search ? "search" : "",
    isDisabled ? "disabled" : "",
    isReadOnly ? "readOnly" : "",
    isInvalid ? "invalid" : "",
    isResetEnabled ? "resetEnabled" : "",
    isResetEnabled ? `resetLabel="${RESET_LABEL}"` : "",
    isResetEnabled ? "onResetValue={setValue}" : "",
  ]
    .filter(Boolean)
    .map((prop) => `  ${prop}`)
    .join("\n");

  return `const [value, setValue] = useState(${JSON.stringify(inputValue)});

<TextField
${props}
/>`;
}

/** TextField Playground (이 페이지에서만 사용) */
function TextFieldPlayground() {
  const [label, setLabel] = useState("");
  const [suffix, setSuffix] = useState("");
  const [search, setSearch] = useState(false);
  const [inputType, setInputType] = useState<HtmlInputType>("text");
  const [inputValue, setInputValue] = useState("");
  const [placeholder, setPlaceholder] = useState(DEFAULT_PLACEHOLDER);
  const [isDisabled, setIsDisabled] = useState(false);
  const [isReadOnly, setIsReadOnly] = useState(false);
  const [isInvalid, setIsInvalid] = useState(false);
  const [isResetEnabled, setIsResetEnabled] = useState(false);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  const handleChangeInput = (event: ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
    addEventLog("onChange", event.target.value);
  };

  // 제어형에서는 리셋 버튼이 onChange를 부르지 않을 수 있어 onResetValue에서도 값을 맞춥니다.
  const handleResetInputValue = (nextValue: string) => {
    setInputValue(nextValue);
    addEventLog("onResetValue", nextValue);
  };

  const handleClickReset = () => {
    setLabel("");
    setSuffix("");
    setSearch(false);
    setInputType("text");
    setInputValue("");
    setPlaceholder(DEFAULT_PLACEHOLDER);
    setIsDisabled(false);
    setIsReadOnly(false);
    setIsInvalid(false);
    setIsResetEnabled(false);
    clearEventLogs();
  };

  const controls: GuidePlaygroundControl[] = [
    {
      name: "suffix",
      type: "ReactNode",
      description: "값 뒤 단위 글자 (Figma type=suffix). 주면 값이 오른쪽 정렬됩니다",
      control: (
        <PlaygroundTextControl
          label="suffix"
          value={suffix}
          onValueChange={setSuffix}
          placeholder="예: 만원"
        />
      ),
    },
    {
      name: "search",
      type: "boolean",
      description: "오른쪽 검색 아이콘 (Figma type=search)",
      control: (
        <PlaygroundSwitchControl
          label="search"
          checked={search}
          onCheckedChange={setSearch}
        />
      ),
    },
    {
      name: "invalid",
      type: "boolean",
      description: "오류 상태 (Figma state=error). aria-invalid도 붙습니다",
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
      description: "읽기전용 (Figma state=readonly)",
      control: (
        <PlaygroundSwitchControl
          label="readOnly"
          checked={isReadOnly}
          onCheckedChange={setIsReadOnly}
        />
      ),
    },
    {
      name: "label",
      type: "ReactNode",
      description:
        "상자 안 왼쪽 레이블 (Figma에 없음, 기존 기능). 비우면 aria-label 등으로 읽기 이름을 줍니다",
      control: (
        <PlaygroundTextControl
          label="label"
          value={label}
          onValueChange={setLabel}
          placeholder="예: 금액"
        />
      ),
    },
    {
      name: "placeholder",
      type: "string",
      description: "빈 값일 때 안내 글자",
      control: (
        <PlaygroundTextControl
          label="placeholder"
          value={placeholder}
          onValueChange={setPlaceholder}
        />
      ),
    },
    {
      name: "type",
      type: '"text" | "password" | "email" | "tel" …',
      description: "HTML input type (Figma type과 다름)",
      control: (
        <PlaygroundRadioControl
          label="type"
          value={inputType}
          options={INPUT_TYPES}
          onValueChange={(next) => setInputType(next as HtmlInputType)}
        />
      ),
    },
    {
      name: "resetEnabled",
      type: "boolean",
      description: "값이 있을 때 리셋 버튼 표시 (disabled·readOnly에서는 숨김)",
      control: (
        <PlaygroundSwitchControl
          label="resetEnabled"
          checked={isResetEnabled}
          onCheckedChange={setIsResetEnabled}
        />
      ),
    },
  ];

  return (
    <GuidePlayground
      code={buildPlaygroundCode({
        label,
        suffix,
        search,
        inputType,
        inputValue,
        placeholder,
        isDisabled,
        isReadOnly,
        isInvalid,
        isResetEnabled,
      })}
      controls={controls}
      controlsNote="focused·filled는 Prop이 아닙니다. 미리보기를 클릭하면 focused, 값을 입력하면 filled 모양이 됩니다."
      state={{
        value: inputValue,
        suffix: suffix || undefined,
        search,
        invalid: isInvalid,
        disabled: isDisabled,
        readOnly: isReadOnly,
      }}
      eventLogs={eventLogs}
      onReset={handleClickReset}
    >
      <div className="w-full max-w-xs">
        <TextField
          label={label || undefined}
          aria-label={label ? undefined : "금액"}
          type={inputType}
          value={inputValue}
          onChange={handleChangeInput}
          placeholder={placeholder}
          suffix={suffix || undefined}
          search={search}
          disabled={isDisabled}
          readOnly={isReadOnly}
          invalid={isInvalid}
          resetEnabled={isResetEnabled}
          resetLabel={RESET_LABEL}
          onResetValue={handleResetInputValue}
        />
      </div>
    </GuidePlayground>
  );
}

/** Figma state 6종을 한 줄로 보여 줍니다. focused는 CSS 상태라 클릭해서 확인합니다. */
function StateRow({
  render,
}: {
  render: (state: {
    defaultValue?: string;
    invalid?: boolean;
    disabled?: boolean;
    readOnly?: boolean;
  }) => ReactNode;
}) {
  return (
    <div className="flex flex-wrap gap-4">
      <StateCell name="default">{render({})}</StateCell>
      <StateCell name="focused (클릭)">{render({})}</StateCell>
      <StateCell name="filled">{render({ defaultValue: "filled" })}</StateCell>
      <StateCell name="error">
        {render({ defaultValue: "filled", invalid: true })}
      </StateCell>
      <StateCell name="disabled">{render({ disabled: true })}</StateCell>
      <StateCell name="readonly">
        {render({ defaultValue: "filled", readOnly: true })}
      </StateCell>
    </div>
  );
}

function SampleTextFieldPage() {
  return (
    <div className="guide-layout">
      <h1 className="guide-title">TextField Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<TextFieldPlayground />}>
          <GuideBox
            title="Figma type · 조합으로 정함"
            description="Figma의 type(basic·suffix·search)은 Prop이 아닙니다. 아무것도 주지 않으면 basic, suffix를 주면 단위가 붙은 모양(값 오른쪽 정렬), search를 주면 검색 아이콘 모양입니다. 높이 32."
            code={`<TextField aria-label="이름" placeholder="입력하세요" />
<TextField aria-label="금액" defaultValue="5,000" suffix="만원" />
<TextField type="search" aria-label="검색어" placeholder="입력하세요" search />`}
          >
            <div className="flex flex-wrap gap-4">
              <StateCell name="basic">
                <TextField aria-label="이름" placeholder="입력하세요" />
              </StateCell>
              <StateCell name="suffix">
                <TextField aria-label="금액" defaultValue="5,000" suffix="만원" />
              </StateCell>
              <StateCell name="search">
                <TextField
                  type="search"
                  aria-label="검색어"
                  placeholder="입력하세요"
                  search
                />
              </StateCell>
            </div>
          </GuideBox>

          <GuideBox
            title="Figma state · basic"
            description="focused는 :focus-within(클릭·Tab), filled는 값이 있으면 자동, error는 invalid, disabled·readonly는 disabled·readOnly로 표현합니다. state Prop은 없습니다."
            code={`<TextField aria-label="이름" placeholder="입력하세요" />             {/* default · 클릭하면 focused */}
<TextField aria-label="이름" defaultValue="filled" />                {/* filled */}
<TextField aria-label="이름" defaultValue="filled" invalid />        {/* error */}
<TextField aria-label="이름" placeholder="입력하세요" disabled />    {/* disabled */}
<TextField aria-label="이름" defaultValue="filled" readOnly />       {/* readonly */}`}
          >
            <StateRow
              render={(state) => (
                <TextField
                  aria-label="이름"
                  placeholder="입력하세요"
                  {...state}
                />
              )}
            />
          </GuideBox>

          <GuideBox
            title="Figma state · suffix"
            description="단위 글자는 값 뒤에 붙고 값은 오른쪽 정렬입니다. focused일 때는 Figma처럼 값이 왼쪽으로 정렬됩니다. disabled에서는 값·단위가 흐린 글자색(text-tertiary)입니다."
            code={`<TextField aria-label="금액" defaultValue="5,000" suffix="만원" />
<TextField aria-label="금액" defaultValue="5,000" suffix="만원" invalid />
<TextField aria-label="금액" defaultValue="5,000" suffix="만원" disabled />
<TextField aria-label="금액" defaultValue="5,000" suffix="만원" readOnly />`}
          >
            <StateRow
              render={({ defaultValue, ...state }) => (
                <TextField
                  aria-label="금액"
                  // Figma suffix는 disabled에서도 값(5,000)을 보여 줌
                  defaultValue={defaultValue || state.disabled ? "5,000" : undefined}
                  placeholder="0"
                  suffix="만원"
                  {...state}
                />
              )}
            />
          </GuideBox>

          <GuideBox
            title="Figma state · search"
            description="검색 아이콘은 장식(aria-hidden)입니다. 읽기 이름은 aria-label이나 label로 줍니다. disabled·readonly에서는 아이콘이 흐린 색(icon-subtle)입니다."
            code={`<TextField type="search" aria-label="검색어" placeholder="입력하세요" search />
<TextField type="search" aria-label="검색어" defaultValue="filled" search invalid />
<TextField type="search" aria-label="검색어" placeholder="입력하세요" search disabled />`}
          >
            <StateRow
              render={(state) => (
                <TextField
                  type="search"
                  aria-label="검색어"
                  placeholder="입력하세요"
                  search
                  {...state}
                />
              )}
            />
          </GuideBox>

          <GuideBox
            title="label · 상자 안 왼쪽 레이블"
            description="Figma TextField에는 없지만 기존 기능을 유지합니다. label을 주면 상자 안 왼쪽(너비 80)에 레이블을 두고 <label htmlFor>로 입력창과 연결합니다(id가 없으면 자동 생성)."
            code={`<TextField label="이름" placeholder="입력하세요" />
<TextField label="월 보험료" defaultValue="52,300" suffix="원" />`}
          >
            <div className="grid max-w-xl gap-4 md:grid-cols-2">
              <TextField label="이름" placeholder="입력하세요" />
              <TextField label="월 보험료" defaultValue="52,300" suffix="원" />
            </div>
          </GuideBox>

          <GuideBox
            title="resetEnabled"
            description="값이 있을 때만 오른쪽에 리셋 버튼(cross-circle 16)이 보입니다. disabled·readOnly에서는 보이지 않습니다. 버튼 읽기 이름은 resetLabel로 줍니다."
            code={`<TextField
  aria-label="이름"
  defaultValue="홍길동"
  resetEnabled
  resetLabel="입력값 지우기"
/>
<TextField type="search" aria-label="검색어" defaultValue="계약" search resetEnabled resetLabel="검색어 지우기" />`}
          >
            <div className="flex flex-wrap gap-4">
              <div className="w-60">
                <TextField
                  aria-label="이름"
                  defaultValue="홍길동"
                  resetEnabled
                  resetLabel="입력값 지우기"
                />
              </div>
              <div className="w-60">
                <TextField
                  type="search"
                  aria-label="검색어"
                  defaultValue="계약"
                  search
                  resetEnabled
                  resetLabel="검색어 지우기"
                />
              </div>
            </div>
          </GuideBox>

          <GuideBox
            title="TextFieldGroup · 앞뒤 addon"
            description="입력 앞뒤에 글자·아이콘·버튼을 붙일 때 씁니다. 테두리·상태 모양은 TextField와 같습니다(높이 32). 단위 글자만 붙일 때는 TextField suffix를 먼저 씁니다."
            code={`<TextFieldGroup>
  <TextFieldGroupAddon align="inline-start">
    <TextFieldGroupText>https://</TextFieldGroupText>
  </TextFieldGroupAddon>
  <TextFieldGroupInput aria-label="도메인" placeholder="example.com" />
</TextFieldGroup>

<TextFieldGroup>
  <TextFieldGroupInput aria-label="검색어" placeholder="고객명 검색" />
  <TextFieldGroupAddon align="inline-end">
    <TextFieldGroupButton variant="ghost" size="sm" aria-label="검색">
      <Icon name="search" size="xs" />
    </TextFieldGroupButton>
  </TextFieldGroupAddon>
</TextFieldGroup>`}
          >
            <div className="grid max-w-xl gap-4 md:grid-cols-2">
              <TextFieldGroup>
                <TextFieldGroupAddon align="inline-start">
                  <TextFieldGroupText>https://</TextFieldGroupText>
                </TextFieldGroupAddon>
                <TextFieldGroupInput aria-label="도메인" placeholder="example.com" />
              </TextFieldGroup>
              <TextFieldGroup>
                <TextFieldGroupInput aria-label="검색어" placeholder="고객명 검색" />
                <TextFieldGroupAddon align="inline-end">
                  <TextFieldGroupButton variant="ghost" size="sm" aria-label="검색">
                    <Icon name="search" size="xs" />
                  </TextFieldGroupButton>
                </TextFieldGroupAddon>
              </TextFieldGroup>
              <TextFieldGroup>
                <TextFieldGroupInput aria-label="도메인" defaultValue="오류 값" invalid />
                <TextFieldGroupAddon align="inline-end">
                  <TextFieldGroupText>.com</TextFieldGroupText>
                </TextFieldGroupAddon>
              </TextFieldGroup>
              <TextFieldGroup>
                <TextFieldGroupInput aria-label="도메인" placeholder="example" disabled />
                <TextFieldGroupAddon align="inline-end">
                  <TextFieldGroupText>.com</TextFieldGroupText>
                </TextFieldGroupAddon>
              </TextFieldGroup>
            </div>
          </GuideBox>

          <GuideBox
            title="TextFieldGroup · 위아래 addon"
            description="입력 위·아래에 안내 글자를 둘 때 block-start·block-end를 씁니다. 여러 줄 입력(TextFieldGroupTextarea) 예시는 Textarea 가이드에 있습니다."
            code={`<TextFieldGroup>
  <TextFieldGroupAddon align="block-start">
    <TextFieldGroupText>담당자 이메일</TextFieldGroupText>
  </TextFieldGroupAddon>
  <TextFieldGroupInput aria-label="담당자 이메일" type="email" placeholder="name@company.com" />
  <TextFieldGroupAddon align="block-end">
    <TextFieldGroupText>회사 메일만 입력할 수 있습니다.</TextFieldGroupText>
  </TextFieldGroupAddon>
</TextFieldGroup>`}
          >
            <div className="max-w-sm">
              <TextFieldGroup>
                <TextFieldGroupAddon align="block-start">
                  <TextFieldGroupText>담당자 이메일</TextFieldGroupText>
                </TextFieldGroupAddon>
                <TextFieldGroupInput
                  aria-label="담당자 이메일"
                  type="email"
                  placeholder="name@company.com"
                />
                <TextFieldGroupAddon align="block-end">
                  <TextFieldGroupText>회사 메일만 입력할 수 있습니다.</TextFieldGroupText>
                </TextFieldGroupAddon>
              </TextFieldGroup>
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleTextFieldPage;
