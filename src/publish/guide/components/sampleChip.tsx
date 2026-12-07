import { useState } from "react";

import { Chip } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundSwitchControl,
  PlaygroundTextControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

const DEFAULT_LABEL = "레이블";
const FILTERS = ["전체", "상담 예정", "설계 완료", "청약 완료"];

function buildPlaygroundCode(selected: boolean, disabled: boolean, label: string) {
  const props = [
    "selected={selected}",
    "onSelectedChange={setSelected}",
    disabled ? "disabled" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `const [selected, setSelected] = useState(${selected});

<Chip ${props}>${label}</Chip>`;
}

/** Chip Playground (이 페이지에서만 사용) */
function ChipPlayground() {
  const [selected, setSelected] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [label, setLabel] = useState(DEFAULT_LABEL);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      description="Controls에서 Props를 바꾸면 미리보기와 코드가 바로 바뀝니다. 미리보기 칩을 눌러도 Controls의 selected가 함께 바뀝니다(제어형)."
      code={buildPlaygroundCode(selected, disabled, label)}
      controls={[
        {
          name: "selected",
          type: "boolean",
          description: "선택 여부 (Figma selected, onSelectedChange와 함께 제어형)",
          control: (
            <PlaygroundSwitchControl
              label="selected"
              checked={selected}
              onCheckedChange={setSelected}
            />
          ),
        },
        {
          name: "disabled",
          type: "boolean",
          description: "사용할 수 없는 상태 (Figma에 없음. 투명도 40%)",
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
          description: "칩 글자 (Figma label)",
          control: (
            <PlaygroundTextControl
              label="children"
              value={label}
              onValueChange={setLabel}
            />
          ),
        },
      ]}
      controlsNote="상태·분류를 보여 주기만 하는 꼬리표는 Chip이 아니라 Badge를 씁니다."
      state={{ selected, disabled }}
      eventLogs={eventLogs}
      onReset={() => {
        setSelected(false);
        setDisabled(false);
        setLabel(DEFAULT_LABEL);
        clearEventLogs();
      }}
    >
      <Chip
        selected={selected}
        disabled={disabled}
        onSelectedChange={(next) => {
          setSelected(next);
          addEventLog("onSelectedChange", next);
        }}
      >
        {label}
      </Chip>
    </GuidePlayground>
  );
}

function SampleChipPage() {
  const [filters, setFilters] = useState<string[]>(["전체"]);

  const toggleFilter = (filter: string, next: boolean) => {
    setFilters((prev) =>
      next ? [...prev, filter] : prev.filter((item) => item !== filter)
    );
  };

  return (
    <div>
      <h1 className="guide-title">Chip Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<ChipPlayground />}>
          <GuideBox
            title="selected"
            description="Figma Chip 32px의 selected false / true 모양입니다. 누르면 선택이 바뀌는 토글 버튼(aria-pressed)입니다."
            code={`<Chip>레이블</Chip>
<Chip defaultSelected>레이블</Chip>`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <Chip>{DEFAULT_LABEL}</Chip>
              <Chip defaultSelected>{DEFAULT_LABEL}</Chip>
            </div>
          </GuideBox>

          <GuideBox
            title="필터 (여러 개 선택)"
            description="여러 칩을 나란히 두고 각각 켜고 끕니다. 묶음에는 role='group'과 aria-label을 붙입니다."
            code={`const [filters, setFilters] = useState<string[]>(["전체"]);

<div role="group" aria-label="상태 필터" className="flex flex-wrap gap-2">
  {FILTERS.map((filter) => (
    <Chip
      key={filter}
      selected={filters.includes(filter)}
      onSelectedChange={(next) => toggleFilter(filter, next)}
    >
      {filter}
    </Chip>
  ))}
</div>`}
          >
            <div role="group" aria-label="상태 필터" className="flex flex-wrap gap-2">
              {FILTERS.map((filter) => (
                <Chip
                  key={filter}
                  selected={filters.includes(filter)}
                  onSelectedChange={(next) => toggleFilter(filter, next)}
                >
                  {filter}
                </Chip>
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="disabled"
            description="고를 수 없는 칩은 disabled로 표시합니다. Figma에 disabled 모양이 없어 투명도 40%로 표시합니다."
            code={`<Chip disabled>레이블</Chip>
<Chip defaultSelected disabled>레이블</Chip>`}
          >
            <div className="flex flex-wrap items-center gap-2">
              <Chip disabled>{DEFAULT_LABEL}</Chip>
              <Chip defaultSelected disabled>
                {DEFAULT_LABEL}
              </Chip>
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export { SampleChipPage };
export default SampleChipPage;
