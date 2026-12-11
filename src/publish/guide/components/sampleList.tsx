import { useState } from "react";

import { Button, List } from "@/components/ui";
import { GuideBox } from "@/publish/guide/GuideBox";
import {
  GuidePlayground,
  GuideSampleTabs,
  PlaygroundRadioControl,
} from "@/publish/guide/GuidePlayground";
import { useGuideEventLog } from "@/publish/guide/useGuideEventLog";

type ListDirection = "vertical" | "horizontal";
type ListAlign = "start" | "center" | "end" | "stretch";

const DIRECTION_OPTIONS: ListDirection[] = ["vertical", "horizontal"];
const ALIGN_OPTIONS: ListAlign[] = ["start", "center", "end", "stretch"];

const MOCK_ITEMS = ["김민수 고객 상담 일정", "이서연 고객 계약 갱신", "박지훈 고객 청구 서류 확인"];

function buildCode(direction: ListDirection, align: ListAlign) {
  const props = [
    direction !== "vertical" ? `direction="${direction}"` : "",
    align !== "stretch" ? `align="${align}"` : "",
  ]
    .filter(Boolean)
    .join(" ");
  return `<List${props ? ` ${props}` : ""}>
  <Button variant="outline" size="sm">김민수 고객 상담 일정</Button>
  <Button variant="outline" size="sm">이서연 고객 계약 갱신</Button>
  <Button variant="outline" size="sm">박지훈 고객 청구 서류 확인</Button>
</List>`;
}

function ListPlayground() {
  const [direction, setDirection] = useState<ListDirection>("vertical");
  const [align, setAlign] = useState<ListAlign>("stretch");
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  return (
    <GuidePlayground
      code={buildCode(direction, align)}
      controls={[
        {
          name: "direction",
          type: '"vertical" | "horizontal"',
          description: "항목을 쌓는 방향. horizontal은 넘치면 가로 스크롤",
          control: (
            <PlaygroundRadioControl
              label="direction"
              value={direction}
              options={DIRECTION_OPTIONS}
              onValueChange={(next) => setDirection(next as ListDirection)}
            />
          ),
        },
        {
          name: "align",
          type: ALIGN_OPTIONS.map((v) => `"${v}"`).join(" | "),
          description: "교차 방향 정렬",
          control: (
            <PlaygroundRadioControl
              label="align"
              value={align}
              options={ALIGN_OPTIONS}
              onValueChange={(next) => setAlign(next as ListAlign)}
            />
          ),
        },
      ]}
      controlsNote="List 자체에는 이벤트가 없습니다. 이벤트 로그는 안에 담은 Button의 onClick입니다."
      state={{ direction, align }}
      eventLogs={eventLogs}
      onReset={() => {
        setDirection("vertical");
        setAlign("stretch");
        clearEventLogs();
      }}
    >
      <List direction={direction} align={align} className="w-full">
        {MOCK_ITEMS.map((item) => (
          <Button
            key={item}
            variant="outline"
            size="sm"
            onClick={() => addEventLog("onClick", item)}
          >
            {item}
          </Button>
        ))}
      </List>
    </GuidePlayground>
  );
}

function SampleListPage() {
  return (
    <div>
      <h1 className="guide-title">List Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<ListPlayground />}>
          <GuideBox
            title="direction"
            description="아무 컴포넌트나 담는 반복 항목 틀입니다(마커 없음). 자식마다 <li>로 감싸 화면낭독기가 항목 수를 읽습니다. 마커가 붙는 글 목록은 TextList를 씁니다."
            code={`<List direction="vertical">...</List>
<List direction="horizontal">...</List>`}
          >
            <div className="flex w-full flex-col gap-4">
              {DIRECTION_OPTIONS.map((direction) => (
                <div key={direction} className="flex flex-col gap-2">
                  <code className="text-xs">direction="{direction}"</code>
                  <List direction={direction} align="start">
                    {MOCK_ITEMS.map((item) => (
                      <Button key={item} variant="outline" size="sm">
                        {item}
                      </Button>
                    ))}
                  </List>
                </div>
              ))}
            </div>
          </GuideBox>

          <GuideBox
            title="align"
            description="교차 방향 정렬입니다. 세로 목록에서 기본값 stretch는 항목이 폭을 채웁니다."
            code={`<List align="center">...</List>`}
          >
            <div className="grid w-full grid-cols-2 gap-4">
              {ALIGN_OPTIONS.map((align) => (
                <div key={align} className="flex flex-col gap-2">
                  <code className="text-xs">align="{align}"</code>
                  <List align={align}>
                    {MOCK_ITEMS.map((item) => (
                      <Button key={item} variant="outline" size="sm">
                        {item}
                      </Button>
                    ))}
                  </List>
                </div>
              ))}
            </div>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export default SampleListPage;
