import { useState } from "react";

import {
  Checkbox,
  TextField,
  ScrollArea,
  ScrollBar,
  Table,
  TableBody,
  TableCaption,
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
  type GuidePlaygroundControl,
} from "@/publish/guide/GuidePlayground";

const sampleData = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    role: "User",
    status: "Inactive",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob@example.com",
    role: "Moderator",
    status: "Active",
  },
];

const premiumData = [
  { id: 1, coverage: "암 진단비", cycle: "월납", premium: "32,000원" },
  { id: 2, coverage: "뇌혈관 진단비", cycle: "월납", premium: "18,500원" },
  { id: 3, coverage: "입원 일당", cycle: "연납", premium: "120,000원" },
];

type TableVariant = "default" | "sub";
type TableType = "horizontal" | "vertical";
type TableAlign = "left" | "center" | "right";

const ALIGN_OPTIONS: TableAlign[] = ["left", "center", "right"];

const PLAYGROUND_FIELDS = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "role", label: "Role" },
  { key: "status", label: "Status" },
] as const;

const PLAYGROUND_USER = sampleData[0];

/** 현재 컨트롤 값으로 사용 코드를 만듭니다. */
function buildPlaygroundCode(
  variant: TableVariant,
  tableType: TableType,
  align: TableAlign | undefined,
  strong: boolean,
) {
  const variantProp = variant !== "default" ? ` variant="${variant}"` : "";
  const typeProp = ` orientation="${tableType}"`;
  const headProps = align ? ` align="${align}"` : "";
  const cellProps = `${align ? ` align="${align}"` : ""}${strong ? " strong" : ""}`;

  if (tableType === "horizontal") {
    const rows = PLAYGROUND_FIELDS.map(
      (field) => `    <TableRow>
      <TableHead${headProps}>${field.label}</TableHead>
      <TableCell${cellProps}>${PLAYGROUND_USER[field.key]}</TableCell>
    </TableRow>`,
    ).join("\n");

    return `<Table${variantProp}${typeProp}>
  <TableCaption>사용자 상세 정보</TableCaption>
  <colgroup>
    <col className="w-30" />
    <col />
  </colgroup>
  <TableBody>
${rows}
  </TableBody>
</Table>`;
  }

  const headCells = PLAYGROUND_FIELDS.map(
    (field) => `      <TableHead${headProps}>${field.label}</TableHead>`,
  ).join("\n");

  return `<Table${variantProp}${typeProp}>
  <TableCaption>사용자 목록</TableCaption>
  <TableHeader>
    <TableRow>
${headCells}
    </TableRow>
  </TableHeader>
  <TableBody>
    {sampleData.map((user) => (
      <TableRow key={user.id}>
        <TableCell${cellProps}>{user.name}</TableCell>
        <TableCell${cellProps}>{user.email}</TableCell>
        <TableCell${cellProps}>{user.role}</TableCell>
        <TableCell${cellProps}>{user.status}</TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>`;
}

/** Table Playground (이 페이지에서만 사용) */
function TablePlayground() {
  const [variant, setVariant] = useState<TableVariant>("default");
  const [tableType, setTableType] = useState<TableType>("horizontal");
  const [align, setAlign] = useState<TableAlign | "none">("none");
  const [strong, setStrong] = useState(false);
  const cellAlign = align === "none" ? undefined : align;

  const handleClickReset = () => {
    setVariant("default");
    setTableType("horizontal");
    setAlign("none");
    setStrong(false);
  };

  const controls: GuidePlaygroundControl[] = [
    {
      name: "variant",
      type: '"default" | "sub"',
      description: "default: Figma TableCell 모양(칸 높이 44, 아래 선만, 바깥 테두리·둥근 모서리) / sub: Figma에 없는 기존 모양(진한 머리글, 칸 높이 40, 세로선)",
      control: (
        <PlaygroundRadioControl
          label="variant"
          value={variant}
          options={["default", "sub"]}
          onValueChange={(next) => setVariant(next as TableVariant)}
        />
      ),
    },
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      description:
        "horizontal: 행마다 TableHead(왼쪽 제목) + TableCell / vertical: TableHeader(위쪽 제목) + 데이터 행",
      control: (
        <PlaygroundRadioControl
          label="orientation"
          value={tableType}
          options={["horizontal", "vertical"]}
          onValueChange={(next) => setTableType(next as TableType)}
        />
      ),
    },
    {
      name: "align",
      type: '"left" | "center" | "right"',
      description: "TableHead·TableCell 칸 정렬 (Figma align). none은 Prop 없음",
      control: (
        <PlaygroundRadioControl
          label="align"
          value={align}
          options={["none", ...ALIGN_OPTIONS]}
          onValueChange={(next) => setAlign(next as TableAlign | "none")}
        />
      ),
    },
    {
      name: "strong",
      type: "boolean",
      description: "TableCell 굵은 글자 (Figma type=body-strong)",
      control: (
        <PlaygroundSwitchControl
          label="strong"
          checked={strong}
          onCheckedChange={setStrong}
        />
      ),
    },
  ];

  return (
    <GuidePlayground
      description="Controls에서 Props를 바꾸면 미리보기와 코드가 바로 바뀝니다. type에 따라 마크업 구조(TableHeader 사용 여부)도 달라집니다."
      code={buildPlaygroundCode(variant, tableType, cellAlign, strong)}
      controls={controls}
      controlsNote="Table은 이벤트가 없는 표시용 컴포넌트라 이벤트 로그를 두지 않았습니다. TableCaption은 화면에 표시되지 않고(display: none), TableFooter는 전용 스타일이 없어 Controls에 넣지 않았습니다."
      state={{ variant, type: tableType, align: cellAlign, strong }}
      onReset={handleClickReset}
    >
      {tableType === "horizontal" ? (
        <Table variant={variant} orientation="horizontal">
          <TableCaption>사용자 상세 정보</TableCaption>
          <colgroup>
            <col className="w-30" />
            <col />
          </colgroup>
          <TableBody>
            {PLAYGROUND_FIELDS.map((field) => (
              <TableRow key={field.key}>
                <TableHead align={cellAlign}>{field.label}</TableHead>
                <TableCell align={cellAlign} strong={strong}>
                  {PLAYGROUND_USER[field.key]}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <Table variant={variant} orientation="vertical">
          <TableCaption>사용자 목록</TableCaption>
          <TableHeader>
            <TableRow>
              {PLAYGROUND_FIELDS.map((field) => (
                <TableHead key={field.key} align={cellAlign}>
                  {field.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {sampleData.map((user) => (
              <TableRow key={user.id}>
                {PLAYGROUND_FIELDS.map((field) => (
                  <TableCell key={field.key} align={cellAlign} strong={strong}>
                    {user[field.key]}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </GuidePlayground>
  );
}

function SampleTablePage() {
  return (
    <div className="guide-layout">
      <h1 className="guide-title">Table Samples</h1>
      <div className="guide-content">
        <GuideSampleTabs playground={<TablePlayground />}>
          <GuideBox
            title="칸 종류 (Figma TableCell)"
            description="Figma TableCell type → 코드: header = TableHead(연한 배경, 13·500), body = TableCell(14·400), body-strong = TableCell strong(14·700). align은 left · center · right. 칸 높이 44, 좌우 여백 20, 아래 선만 있습니다."
            code={`<Table orientation="vertical" aria-label="칸 종류">
  <TableHeader>
    <TableRow>
      <TableHead scope="col" align="left">헤더</TableHead>
      <TableHead scope="col" align="center">헤더</TableHead>
      <TableHead scope="col" align="right">헤더</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell align="left">내용</TableCell>
      <TableCell align="center">내용</TableCell>
      <TableCell align="right">내용</TableCell>
    </TableRow>
    <TableRow>
      <TableCell align="left" strong>내용</TableCell>
      <TableCell align="center" strong>내용</TableCell>
      <TableCell align="right" strong>내용</TableCell>
    </TableRow>
  </TableBody>
</Table>`}
          >
            <Table orientation="vertical" aria-label="칸 종류">
              <TableHeader>
                <TableRow>
                  {ALIGN_OPTIONS.map((cellAlign) => (
                    <TableHead key={cellAlign} scope="col" align={cellAlign}>
                      헤더
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  {ALIGN_OPTIONS.map((cellAlign) => (
                    <TableCell key={cellAlign} align={cellAlign}>
                      내용
                    </TableCell>
                  ))}
                </TableRow>
                <TableRow>
                  {ALIGN_OPTIONS.map((cellAlign) => (
                    <TableCell key={cellAlign} align={cellAlign} strong>
                      내용
                    </TableCell>
                  ))}
                </TableRow>
              </TableBody>
            </Table>
          </GuideBox>

          <GuideBox
            title="Horizontal Table"
            description="가로형 테이블입니다. 각 행이 레코드를 나타냅니다."
            code={`
  <Table orientation="horizontal">
    <TableCaption>A list of users in horizontal layout.</TableCaption>
    <TableBody>
      {sampleData.map((user) => (
        <TableRow key={user.id}>
          <TableHead>Name</TableHead>
          <TableCell>{user.name}</TableCell>
          <TableHead>Email</TableHead>
          <TableCell>{user.email}</TableCell>
          <TableHead>Role</TableHead>
          <TableCell>{user.role}</TableCell>
          <TableHead>Status</TableHead>
          <TableCell>{user.status}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
            `}
          >
            <ScrollArea className="rounded-sm bg-bg-canvas border rounded-lg">
              <Table orientation="horizontal">
                <TableCaption>A list of users in horizontal layout.</TableCaption>
                <TableBody>
                  {sampleData.map((user) => (
                    <TableRow key={user.id}>
                      <TableHead>Name</TableHead>
                      <TableCell>{user.name}</TableCell>
                      <TableHead>Email</TableHead>
                      <TableCell>{user.email}</TableCell>
                      <TableHead>Role</TableHead>
                      <TableCell>{user.role}</TableCell>
                      <TableHead>Status</TableHead>
                      <TableCell>{user.status}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </GuideBox>
          <GuideBox
            title="Horizontal Table"
            description="가로형 입력폼 테이블입니다. 각 행이 레코드를 나타냅니다."
            code={`
  <Table orientation="horizontal">
    <TableCaption>A list of users in horizontal layout.</TableCaption>
     <colgroup>
        <col className="w-30" />
        <col />
      </colgroup>
    <TableBody>
      <TableRow>
        <TableHead>Name</TableHead>
        <TableCell>
          <TextField placeholder="이름을 입력하세요" />
        </TableCell>
      </TableRow>
      <TableRow>
        <TableHead>Email</TableHead>
        <TableCell>
          <TextField placeholder="이메일을 입력하세요" />
        </TableCell>
      </TableRow>
    </TableBody>
  </Table>
            `}
          >
            <Table orientation="horizontal">
              <TableCaption>A list of users in horizontal layout.</TableCaption>
              <colgroup>
                <col className="w-30" />
                <col />
              </colgroup>
              <TableBody>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableCell>
                    <TextField placeholder="이름을 입력하세요" />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableHead>Email</TableHead>
                  <TableCell>
                    <TextField placeholder="이메일을 입력하세요" />
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </GuideBox>

          <GuideBox
            title="Vertical Table"
            description="세로형 테이블입니다."
            code={`
  <Table orientation="vertical">
    <TableCaption>A list of users.</TableCaption>
    <TableHeader>
      <TableRow>
        <TableHead>Name</TableHead>
        <TableHead>Email</TableHead>
        <TableHead>Role</TableHead>
        <TableHead>Status</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {sampleData.map((user) => (
        <TableRow key={user.id}>
          <TableCell>{user.name}</TableCell>
          <TableCell>{user.email}</TableCell>
          <TableCell>{user.role}</TableCell>
          <TableCell>{user.status}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
            `}
          >
            <Table orientation="vertical">
              <TableCaption>A list of users.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sampleData.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.role}</TableCell>
                    <TableCell>{user.status}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </GuideBox>
          <GuideBox
            title="Vertical Table"
            description="세로형 입력폼 테이블입니다."
            code={`
  <Table orientation="vertical">
    <TableCaption>A list of users.</TableCaption>
    <colgroup>
      <col className="w-50" />
      <col />
    </colgroup>
    <TableHeader>
      <TableRow>
        <TableHead>Name</TableHead>
        <TableHead>Email</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableCell>
          <TextField placeholder="이름을 입력하세요" />
        </TableCell>
        <TableCell>
          <TextField placeholder="이메일을 입력하세요" />
        </TableCell>
      </TableRow>
    </TableBody>
  </Table>
            `}
          >
            <Table orientation="vertical">
              <TableCaption>A list of users.</TableCaption>
              <colgroup>
                <col className="w-50" />
                <col />
              </colgroup>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <TextField placeholder="이름을 입력하세요" />
                  </TableCell>
                  <TableCell>
                    <TextField placeholder="이메일을 입력하세요" />
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </GuideBox>

          <GuideBox
            title="Align"
            description="TableHead·TableCell의 align으로 칸 정렬을 정합니다(left · center · right). 지정하지 않으면 기존 정렬을 따릅니다. 금액처럼 숫자는 right를 씁니다."
            code={`
  <Table orientation="vertical" aria-label="담보별 보험료">
    <TableHeader>
      <TableRow>
        <TableHead scope="col" align="left">담보</TableHead>
        <TableHead scope="col" align="center">납입 주기</TableHead>
        <TableHead scope="col" align="right">보험료</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {premiumData.map((item) => (
        <TableRow key={item.id}>
          <TableCell align="left">{item.coverage}</TableCell>
          <TableCell align="center">{item.cycle}</TableCell>
          <TableCell align="right">{item.premium}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
            `}
          >
            <Table orientation="vertical" aria-label="담보별 보험료">
              <TableHeader>
                <TableRow>
                  <TableHead scope="col" align="left">
                    담보
                  </TableHead>
                  <TableHead scope="col" align="center">
                    납입 주기
                  </TableHead>
                  <TableHead scope="col" align="right">
                    보험료
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {premiumData.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell align="left">{item.coverage}</TableCell>
                    <TableCell align="center">{item.cycle}</TableCell>
                    <TableCell align="right">{item.premium}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </GuideBox>

          <GuideBox
            title="sub Vertical Table"
            description="테두리가 없는 서브타입 세로형 테이블입니다."
            code={`
  <Table variant="sub" orientation="vertical">
    <TableCaption>A list of users in sub vertical layout.</TableCaption>
    <TableHeader>
      <TableRow>
        <TableHead>Name</TableHead>
        <TableHead>Email</TableHead>
        <TableHead>Role</TableHead>
        <TableHead>Status</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {sampleData.map((user) => (
        <TableRow key={user.id}>
          <TableCell>{user.name}</TableCell>
          <TableCell>{user.email}</TableCell>
          <TableCell>{user.role}</TableCell>
          <TableCell>{user.status}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
            `}
          >
            <Table variant="sub" orientation="vertical">
              <TableCaption>A list of users in sub vertical layout.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sampleData.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.role}</TableCell>
                    <TableCell>{user.status}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </GuideBox>
          <GuideBox
            title="sub Vertical Table"
            description="테두리가 없는 서브타입 세로형 입력폼 테이블입니다."
            code={`
  <Table variant="sub" orientation="vertical">
    <TableCaption>A list of users in sub vertical layout.</TableCaption>
    <colgroup>
      <col className="w-6" />
      <col />
      <col />
    </colgroup>
    <TableHeader>
      <TableRow>
        <TableHead>
          <Checkbox />
        </TableHead>
        <TableHead>Name</TableHead>
        <TableHead>Email</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableCell>
          <Checkbox />
        </TableCell>
        <TableCell>
          <TextField placeholder="이름을 입력하세요" />
        </TableCell>
        <TableCell>
          <TextField placeholder="이메일을 입력하세요" />
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell>
          <Checkbox />
        </TableCell>
        <TableCell>
          <TextField placeholder="이름을 입력하세요" />
        </TableCell>
        <TableCell>
          <TextField placeholder="이메일을 입력하세요" />
        </TableCell>
      </TableRow>
    </TableBody>
  </Table>
            `}
          >
            <Table variant="sub" orientation="vertical">
              <TableCaption>A list of users in sub vertical layout.</TableCaption>
              <colgroup>
                <col className="w-6" />
                <col />
                <col />
              </colgroup>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    <Checkbox />
                  </TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <Checkbox />
                  </TableCell>
                  <TableCell>
                    <TextField placeholder="이름을 입력하세요" />
                  </TableCell>
                  <TableCell>
                    <TextField placeholder="이메일을 입력하세요" />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Checkbox />
                  </TableCell>
                  <TableCell>
                    <TextField placeholder="이름을 입력하세요" />
                  </TableCell>
                  <TableCell>
                    <TextField placeholder="이메일을 입력하세요" />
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

export { SampleTablePage };
export default SampleTablePage;
