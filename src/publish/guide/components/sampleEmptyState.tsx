import { useState } from "react";

import {
  Button,
  EmptyState,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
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

const DEFAULT_TITLE = "조회된 고객이 없습니다.";
const DEFAULT_DESCRIPTION = "검색 조건을 바꿔 다시 조회해 주세요.";

type IconOption = "search" | "null";

const TABLE_COLUMNS = ["No", "고객명", "상품명", "설계일", "상태"];

/** 현재 컨트롤 값으로 사용 코드를 만듭니다. */
function buildPlaygroundCode(
  title: string,
  description: string,
  icon: IconOption,
  hasAction: boolean,
) {
  const iconProp = icon === "null" ? " icon={null}" : "";
  const descProp = description ? `\n  description="${description}"` : "";
  const open = `<EmptyState${iconProp}\n  title="${title}"${descProp}\n`;

  if (!hasAction) return `${open}/>`;

  return `${open}>
  <Button variant="outline" size="sm">조건 초기화</Button>
</EmptyState>`;
}

/** EmptyState Playground (이 페이지에서만 사용) */
function EmptyStatePlayground() {
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [description, setDescription] = useState(DEFAULT_DESCRIPTION);
  const [icon, setIcon] = useState<IconOption>("search");
  const [hasAction, setHasAction] = useState(false);
  const { eventLogs, addEventLog, clearEventLogs } = useGuideEventLog();

  const handleClickReset = () => {
    setTitle(DEFAULT_TITLE);
    setDescription(DEFAULT_DESCRIPTION);
    setIcon("search");
    setHasAction(false);
    clearEventLogs();
  };

  const controls: GuidePlaygroundControl[] = [
    {
      name: "title",
      type: "ReactNode",
      description: "안내 문구 (필수)",
      control: (
        <PlaygroundTextControl
          label="title"
          value={title}
          onValueChange={setTitle}
        />
      ),
    },
    {
      name: "description",
      type: "ReactNode",
      description: "보조 문구. 비우면 표시하지 않습니다.",
      control: (
        <PlaygroundTextControl
          label="description"
          value={description}
          onValueChange={setDescription}
        />
      ),
    },
    {
      name: "icon",
      type: "IconName | null",
      description: '위쪽 아이콘. 기본값 "search", null이면 숨김',
      control: (
        <PlaygroundRadioControl
          label="icon"
          value={icon}
          options={["search", "null"]}
          onValueChange={(next) => setIcon(next as IconOption)}
        />
      ),
    },
    {
      name: "children",
      type: "ReactNode",
      description: "문구 아래 동작 버튼 영역",
      control: (
        <PlaygroundSwitchControl
          label="children (버튼)"
          checked={hasAction}
          onCheckedChange={setHasAction}
        />
      ),
    },
  ];

  return (
    <GuidePlayground
      description="Controls에서 Props를 바꾸면 미리보기와 코드가 바로 바뀝니다."
      code={buildPlaygroundCode(title, description, icon, hasAction)}
      controls={controls}
      controlsNote="icon은 src/assets/icons의 아무 이름이나 넣을 수 있지만, 조회 결과 없음에는 search만 씁니다(docs/components/EmptyState.md)."
      state={{ title, description, icon, children: hasAction }}
      eventLogs={eventLogs}
      onReset={handleClickReset}
    >
      <EmptyState
        title={title}
        description={description || undefined}
        icon={icon === "null" ? null : icon}
      >
        {hasAction && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => addEventLog("onClick", "조건 초기화")}
          >
            조건 초기화
          </Button>
        )}
      </EmptyState>
    </GuidePlayground>
  );
}

function SampleEmptyStatePage() {
  return (
    <div className="guide-layout">
      <h1 className="guide-title">EmptyState Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<EmptyStatePlayground />}>
          <GuideBox
            title="기본"
            description="조회 결과가 0건일 때 목록 자리에 표시합니다. 아이콘은 기본값 search입니다."
            code={`<EmptyState title="조회된 고객이 없습니다." />`}
          >
            <EmptyState title="조회된 고객이 없습니다." />
          </GuideBox>

          <GuideBox
            title="보조 문구"
            description="description으로 다음에 할 일을 안내합니다."
            code={`<EmptyState
  title="조회된 고객이 없습니다."
  description="검색 조건을 바꿔 다시 조회해 주세요."
/>`}
          >
            <EmptyState
              title="조회된 고객이 없습니다."
              description="검색 조건을 바꿔 다시 조회해 주세요."
            />
          </GuideBox>

          <GuideBox
            title="동작 버튼"
            description="children에 버튼을 넣습니다. 버튼은 variant=&quot;outline&quot; size=&quot;sm&quot;을 씁니다."
            code={`<EmptyState
  title="조회된 고객이 없습니다."
  description="검색 조건을 바꿔 다시 조회해 주세요."
>
  <Button type="button" variant="outline" size="sm">조건 초기화</Button>
</EmptyState>`}
          >
            <EmptyState
              title="조회된 고객이 없습니다."
              description="검색 조건을 바꿔 다시 조회해 주세요."
            >
              <Button type="button" variant="outline" size="sm">
                조건 초기화
              </Button>
            </EmptyState>
          </GuideBox>

          <GuideBox
            title="테이블 안에서 사용"
            description="TableBody 안에 colSpan을 준 한 행으로 넣습니다. (docs/stack.md 8장)"
            code={`<Table>
  <TableHeader>
    <TableRow>
      {columns.map((column) => <TableHead key={column}>{column}</TableHead>)}
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell colSpan={columns.length}>
        <EmptyState title="조회된 고객이 없습니다." />
      </TableCell>
    </TableRow>
  </TableBody>
</Table>`}
          >
            <Table>
              <TableHeader>
                <TableRow>
                  {TABLE_COLUMNS.map((column) => (
                    <TableHead key={column}>{column}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell colSpan={TABLE_COLUMNS.length}>
                    <EmptyState title="조회된 고객이 없습니다." />
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </GuideBox>
        </GuideSampleTabs>
      </div>
    </div>
  );
}

export { SampleEmptyStatePage };
export default SampleEmptyStatePage;
