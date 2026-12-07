import { Checkbox, CheckboxGroup } from "@/components/ui";
import { useState } from "react";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
  type GuidePlaygroundControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_LABEL = "(필수) 보험 약관 동의";
const ITEM_VALUES = ["terms", "privacy", "marketing"];

type CheckboxPlaygroundValues = {
  isChecked: boolean;
  isDisabled: boolean;
  isInvalid: boolean;
  label: string;
};

/** 현재 컨트롤 값으로 사용 코드를 만듭니다. */
function buildPlaygroundCode({
  isChecked,
  isDisabled,
  isInvalid,
  label,
}: CheckboxPlaygroundValues) {
  const props = [
    "checked={isChecked}",
    "onCheckedChange={(checked) => setIsChecked(checked === true)}",
    isDisabled ? "disabled" : "",
    isInvalid ? 'aria-invalid="true"' : "",
    label ? `label="${label}"` : 'aria-label="약관 동의"',
  ].filter(Boolean);

  return `const [isChecked, setIsChecked] = useState(${isChecked});

<Checkbox
  ${props.join("\n  ")}
/>`;
}

/** Checkbox Playground (이 페이지에서만 사용) */
function CheckboxPlayground() {
  const [isChecked, setIsChecked] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const [isInvalid, setIsInvalid] = useState(false);
  const [label, setLabel] = useState(DEFAULT_LABEL);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  const handleChangeChecked = (nextChecked: boolean | "indeterminate") => {
    setIsChecked(nextChecked === true);
    addEventLog("onCheckedChange", nextChecked);
  };

  const handleClickReset = () => {
    setIsChecked(false);
    setIsDisabled(false);
    setIsInvalid(false);
    setLabel(DEFAULT_LABEL);
    clearEventLogs();
  };

  const controls: GuidePlaygroundControl[] = [
    {
      name: "checked",
      type: 'boolean | "indeterminate"',
      description: "체크 상태 (Figma checked, onCheckedChange와 함께 제어형)",
      control: (
        <PlaygroundSwitchControl
          label="checked"
          checked={isChecked}
          onCheckedChange={setIsChecked}
        />
      ),
    },
    {
      name: "disabled",
      type: "boolean",
      description: "선택 불가 (Figma state=disabled)",
      control: (
        <PlaygroundSwitchControl
          label="disabled"
          checked={isDisabled}
          onCheckedChange={setIsDisabled}
        />
      ),
    },
    {
      name: "aria-invalid",
      type: "boolean",
      description: "오류 표시 (Figma에 없음. 실제 화면에서는 오류 문구를 함께 보여 줍니다)",
      control: (
        <PlaygroundSwitchControl
          label="aria-invalid"
          checked={isInvalid}
          onCheckedChange={setIsInvalid}
        />
      ),
    },
    {
      name: "label",
      type: "ReactNode",
      description: "체크박스 옆 글자. 비우면 aria-label로 이름을 붙입니다",
      control: (
        <PlaygroundTextControl
          label="label"
          value={label}
          onValueChange={setLabel}
        />
      ),
    },
  ];

  return (
    <GuidePlayground
      description="Controls에서 Props를 바꾸면 미리보기와 코드가 바로 바뀝니다. 미리보기 체크박스를 눌러도 Controls의 checked가 함께 바뀝니다(제어형)."
      code={buildPlaygroundCode({ isChecked, isDisabled, isInvalid, label })}
      controls={controls}
      controlsNote="checked='indeterminate'(일부 선택)와 CheckboxGroup은 Samples 탭에서 확인합니다. className·wrapperClassName·labelClassName으로 모양을 바꾸지 않습니다(docs/components/Checkbox.md)."
      state={{
        checked: isChecked,
        disabled: isDisabled,
        "aria-invalid": isInvalid,
        label,
      }}
      eventLogs={eventLogs}
      onReset={handleClickReset}
    >
      <Checkbox
        checked={isChecked}
        onCheckedChange={handleChangeChecked}
        disabled={isDisabled}
        aria-invalid={isInvalid ? "true" : undefined}
        label={label || undefined}
        aria-label={label ? undefined : "약관 동의"}
      />
    </GuidePlayground>
  );
}

function SampleCheckboxPage() {
  const [selectedValues, setSelectedValues] = useState(["terms"]);
  const allState =
    selectedValues.length === ITEM_VALUES.length
      ? true
      : selectedValues.length > 0
        ? "indeterminate"
        : false;

  return (
    <div className="guide-layout">
      <h1 className="guide-title">Checkbox Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<CheckboxPlayground />}>
          <GuideBox
            title="checked × state"
            description="Figma Checkbox 20px의 4가지 모양입니다. checked true/false × default/disabled."
            code={`<Checkbox defaultChecked label="checked" />
<Checkbox defaultChecked disabled label="checked · disabled" />
<Checkbox label="unchecked" />
<Checkbox disabled label="unchecked · disabled" />`}
          >
            <div className="flex flex-wrap items-center gap-6">
              <Checkbox defaultChecked label="checked" />
              <Checkbox defaultChecked disabled label="checked · disabled" />
              <Checkbox label="unchecked" />
              <Checkbox disabled label="unchecked · disabled" />
            </div>
          </GuideBox>

          <GuideBox
            title="글자 없이"
            description="표 안 행 선택처럼 글자 없이 쓸 때는 aria-label로 이름을 붙입니다."
            code={`<Checkbox aria-label="홍길동 고객 선택" />
<Checkbox defaultChecked aria-label="김철수 고객 선택" />`}
          >
            <div className="flex items-center gap-4">
              <Checkbox aria-label="홍길동 고객 선택" />
              <Checkbox defaultChecked aria-label="김철수 고객 선택" />
            </div>
          </GuideBox>

          <GuideBox
            title="그룹 + 전체 선택 (indeterminate)"
            description="CheckboxGroup으로 여러 값을 배열로 묶습니다. 일부만 고르면 전체 선택이 indeterminate(빼기 표시)가 됩니다."
            code={`const [selectedValues, setSelectedValues] = useState(["terms"]);
const allState =
  selectedValues.length === 3 ? true : selectedValues.length > 0 ? "indeterminate" : false;

<Checkbox
  checked={allState}
  onCheckedChange={(checked) =>
    setSelectedValues(checked === true ? ["terms", "privacy", "marketing"] : [])
  }
  label="전체 동의"
/>
<CheckboxGroup value={selectedValues} onValueChange={setSelectedValues} aria-label="약관 동의">
  <Checkbox value="terms" label="(필수) 보험 약관 동의" />
  <Checkbox value="privacy" label="(필수) 개인정보 수집·이용 동의" />
  <Checkbox value="marketing" label="(선택) 마케팅 정보 수신 동의" />
</CheckboxGroup>`}
          >
            <div className="flex flex-col gap-4">
              <Checkbox
                checked={allState}
                onCheckedChange={(checked) =>
                  setSelectedValues(checked === true ? ITEM_VALUES : [])
                }
                label="전체 동의"
              />
              <CheckboxGroup
                value={selectedValues}
                onValueChange={setSelectedValues}
                aria-label="약관 동의"
              >
                <Checkbox value="terms" label="(필수) 보험 약관 동의" />
                <Checkbox value="privacy" label="(필수) 개인정보 수집·이용 동의" />
                <Checkbox value="marketing" label="(선택) 마케팅 정보 수신 동의" />
              </CheckboxGroup>
            </div>
          </GuideBox>

          <GuideBox
            title="라벨 + 설명 / 오류"
            description="children으로 라벨과 설명을 함께 구성합니다. 오류는 aria-invalid로 표시합니다(Figma에 없는 상태, 테두리만 오류 색)."
            code={`<Checkbox>
  <Checkbox.item />
  <Checkbox.label>
    <div className="flex flex-col">
      <span>개인정보 수집 동의</span>
      <span className="text-xs text-text-tertiary">상담 기록 보관을 위해 수집합니다.</span>
    </div>
  </Checkbox.label>
</Checkbox>
<Checkbox aria-invalid="true" label="(필수) 보험 약관 동의" />`}
          >
            <div className="flex flex-col gap-4">
              <Checkbox>
                <Checkbox.item />
                <Checkbox.label>
                  <div className="flex flex-col">
                    <span>개인정보 수집 동의</span>
                    <span className="text-xs text-text-tertiary">
                      상담 기록 보관을 위해 수집합니다.
                    </span>
                  </div>
                </Checkbox.label>
              </Checkbox>
              <Checkbox aria-invalid="true" label="(필수) 보험 약관 동의" />
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export { SampleCheckboxPage };
export default SampleCheckboxPage;
