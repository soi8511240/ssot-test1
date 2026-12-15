import { createContext, useContext, useId, type ReactNode } from "react";
import { createComponentImplementation } from "@a2ui/react";
import {
  ButtonApi,
  CardApi,
  CheckBoxApi,
  ChoicePickerApi,
  ColumnApi,
  DateTimeInputApi,
  DividerApi,
  IconApi,
  ImageApi,
  ListApi,
  ModalApi,
  RowApi,
  SliderApi,
  TabsApi,
  TextApi,
  TextFieldApi,
} from "@a2ui/web_core/catalogs/basic/v1";
import { format, isValid, parseISO } from "date-fns";

import {
  EvidenceCard,
  InfoRow,
  InteractiveCard,
  PriorityCard,
  PromptCard,
  QuickPrompt,
  SuggestedAction,
  SuggestionHeader,
  WorkCard,
} from "@/components/patterns";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AiMessage,
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  ChartArea,
  ChartBar,
  ChartLine,
  ChartPie,
  ChartRadar,
  Checkbox,
  CheckboxGroup,
  Chip,
  Column,
  ConditionChip,
  CountBadge,
  CustomerAvatar,
  DatePicker,
  Divider,
  EmptyState,
  Icon,
  Image,
  InputStepper,
  LinkButton,
  List,
  Modal,
  ModalBody,
  ModalContent,
  ModalTrigger,
  Radio,
  RadioGroup,
  Row,
  SelectSimple,
  Slider,
  StatusDot,
  Switch,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TextField,
  TextList,
  Textarea,
} from "@/components/ui";
import type { IconName } from "@/components/ui/Icon/Icon.types";

import {
  AccordionApi,
  AvatarApi,
  BadgeApi,
  ChartApi,
  ConditionChipApi,
  CountBadgeApi,
  CustomerAvatarApi,
  EmptyStateApi,
  EvidenceCardApi,
  InfoRowApi,
  InputStepperApi,
  InteractiveCardApi,
  LinkButtonApi,
  PriorityCardApi,
  PromptCardApi,
  QuickPromptApi,
  SelectApi,
  StatusDotApi,
  SuggestedActionApi,
  SuggestionHeaderApi,
  SwitchApi,
  TableApi,
  TextListApi,
  WorkCardApi,
} from "./customApis";

/**
 * a2ui 컴포넌트 → 공통 컴포넌트 연결 (docs/a2ui.md 2·3·4장).
 * a2ui 값 이름은 여기서만 우리 Props 이름으로 바꿉니다.
 */

type ChildRef = string | { id: string; basePath: string };
type BuildChild = (id: string, basePath?: string) => ReactNode;

function renderChildren(children: ChildRef[] | undefined, buildChild: BuildChild) {
  return (children ?? []).map((child) =>
    typeof child === "string" ? buildChild(child) : buildChild(child.id, child.basePath),
  );
}

// ---------- a2ui 값 → 우리 값 (docs/a2ui.md 3장) ----------

const JUSTIFY = {
  start: "start",
  center: "center",
  end: "end",
  stretch: "stretch",
  spaceBetween: "between",
  spaceAround: "around",
  spaceEvenly: "evenly",
} as const;

const IMAGE_SIZE = {
  icon: "icon",
  avatar: "avatar",
  smallFeature: "sm",
  mediumFeature: "md",
  largeFeature: "lg",
  header: "header",
} as const;

const IMAGE_FIT = {
  contain: "contain",
  cover: "cover",
  fill: "fill",
  none: "none",
  scaleDown: "scale-down",
} as const;

const BUTTON_VARIANT = {
  primary: "solid",
  default: "outline",
  borderless: "ghost",
} as const;

/** Button 안의 Text는 글자만 그립니다 (버튼 글자색·크기를 따르도록) */
const InsideButtonContext = createContext(false);

// ---------- 배치 ----------

export const A2uiRow = createComponentImplementation(RowApi, ({ props, buildChild }) => (
  <Row justify={JUSTIFY[props.justify ?? "start"]} align={props.align ?? "stretch"}>
    {renderChildren(props.children, buildChild)}
  </Row>
));

export const A2uiColumn = createComponentImplementation(ColumnApi, ({ props, buildChild }) => (
  <Column justify={JUSTIFY[props.justify ?? "start"]} align={props.align ?? "stretch"}>
    {renderChildren(props.children, buildChild)}
  </Column>
));

export const A2uiList = createComponentImplementation(ListApi, ({ props, buildChild }) => (
  <List direction={props.direction ?? "vertical"} align={props.align ?? "stretch"}>
    {renderChildren(props.children, buildChild)}
  </List>
));

export const A2uiDivider = createComponentImplementation(DividerApi, ({ props }) => (
  <Divider orientation={props.axis ?? "horizontal"} />
));

export const A2uiCard = createComponentImplementation(CardApi, ({ props, buildChild }) => (
  <Card>
    <CardContent>{buildChild(props.child)}</CardContent>
  </Card>
));

// ---------- 내용 ----------

/** 마크다운 제목(#·##·###)은 AiMessage 제목 variant로, 나머지는 body·caption */
function parseHeading(text: string) {
  const match = /^(#{1,3})\s+(.*)$/s.exec(text);
  if (!match) return null;
  const level = match[1].length;
  const variant = level === 1 ? "title-lg" : level === 2 ? "title-md" : "title-sm";
  const tag = level === 1 ? "h2" : level === 2 ? "h3" : "h4";
  return { variant, tag, text: match[2] } as const;
}

function TextView({ text, variant }: { text: string; variant: "body" | "caption" }) {
  const insideButton = useContext(InsideButtonContext);
  if (insideButton) return <>{text}</>;
  const heading = parseHeading(text);
  if (heading) {
    return (
      <AiMessage variant={heading.variant} as={heading.tag}>
        {heading.text}
      </AiMessage>
    );
  }
  return (
    <AiMessage variant={variant} as="p">
      {text}
    </AiMessage>
  );
}

export const A2uiText = createComponentImplementation(TextApi, ({ props }) => (
  <TextView text={String(props.text ?? "")} variant={props.variant ?? "body"} />
));

export const A2uiImage = createComponentImplementation(ImageApi, ({ props }) => (
  <Image
    src={String(props.url ?? "")}
    // 대체 텍스트가 없으면 장식으로 처리 (docs/components/Image.md)
    alt={String(props.description ?? "")}
    size={IMAGE_SIZE[props.variant ?? "mediumFeature"]}
    fit={IMAGE_FIT[props.fit ?? "fill"]}
  />
));

// ---------- 입력 ----------

export const A2uiButton = createComponentImplementation(ButtonApi, ({ props, buildChild }) => (
  <Button
    variant={BUTTON_VARIANT[props.variant ?? "default"]}
    size="md"
    onClick={() => void props.action?.()}
    disabled={props.isValid === false}
  >
    <InsideButtonContext.Provider value={true}>{buildChild(props.child)}</InsideButtonContext.Provider>
  </Button>
));

export const A2uiTextField = createComponentImplementation(TextFieldApi, ({ props }) => {
  const label = String(props.label ?? "");
  const value = String(props.value ?? "");
  const placeholder = props.placeholder ? String(props.placeholder) : undefined;
  const variant = props.variant ?? "shortText";
  if (variant === "longText") {
    return <TextAreaField label={label} value={value} placeholder={placeholder} onChange={(next) => props.setValue?.(next)} />;
  }
  return (
    <TextField
      label={label}
      type={TEXT_FIELD_TYPE[variant]}
      value={value}
      placeholder={placeholder}
      onChange={(event) => props.setValue?.(event.target.value)}
      invalid={props.isValid === false}
    />
  );
});

const TEXT_FIELD_TYPE = { shortText: "text", number: "number", obscured: "password" } as const;

/** longText: Textarea에는 label Prop이 없어 <label>로 연결 */
function TextAreaField({
  label,
  value,
  placeholder,
  onChange,
}: {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm text-text-secondary">
        {label}
      </label>
      <Textarea
        id={id}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

export const A2uiCheckBox = createComponentImplementation(CheckBoxApi, ({ props }) => (
  <Checkbox
    label={String(props.label ?? "")}
    checked={props.value === true}
    onCheckedChange={(checked) => props.setValue?.(checked === true)}
  />
));

/** ChoicePicker: 하나 선택 → Radio, 여러 개 → CheckboxGroup, chips → Chip (docs/a2ui.md 2장) */
export const A2uiChoicePicker = createComponentImplementation(ChoicePickerApi, ({ props }) => {
  const label = props.label ? String(props.label) : undefined;
  const selected = (props.value ?? []).map(String);
  const options = (props.options ?? []).map((option) => ({
    label: String(option.label ?? ""),
    value: String(option.value ?? ""),
  }));
  const single = (props.variant ?? "mutuallyExclusive") === "mutuallyExclusive";
  const setSelected = (next: string[]) => props.setValue?.(next);

  let control: ReactNode;
  if (props.displayStyle === "chips") {
    control = (
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <Chip
            key={option.value}
            selected={selected.includes(option.value)}
            onSelectedChange={(isSelected) => {
              if (single) setSelected(isSelected ? [option.value] : []);
              else
                setSelected(
                  isSelected
                    ? [...selected, option.value]
                    : selected.filter((value: string) => value !== option.value),
                );
            }}
          >
            {option.label}
          </Chip>
        ))}
      </div>
    );
  } else if (single) {
    control = (
      <RadioGroup
        value={selected[0] ?? ""}
        onValueChange={(next) => setSelected([next])}
        aria-label={label}
        className="flex flex-wrap gap-4"
      >
        {options.map((option) => (
          <Radio key={option.value} value={option.value} label={option.label} />
        ))}
      </RadioGroup>
    );
  } else {
    control = (
      <CheckboxGroup value={selected} onValueChange={setSelected} className="flex flex-wrap gap-4">
        {options.map((option) => (
          <Checkbox key={option.value} value={option.value} label={option.label} />
        ))}
      </CheckboxGroup>
    );
  }

  return (
    <fieldset className="m-0 flex min-w-0 flex-col gap-2 border-0 p-0">
      {label ? <legend className="mb-2 text-sm text-text-secondary">{label}</legend> : null}
      {control}
    </fieldset>
  );
});

/** DateTimeInput: 날짜만 지원 (시간 입력은 docs/pending.md P20) */
export const A2uiDateTimeInput = createComponentImplementation(DateTimeInputApi, ({ props }) => {
  const raw = props.value ? String(props.value) : "";
  const date = raw ? parseISO(raw) : undefined;
  return (
    <DatePicker
      label={props.label ? String(props.label) : undefined}
      value={date && isValid(date) ? date : null}
      onValueChange={(next) => props.setValue?.(next ? format(next, "yyyy-MM-dd") : "")}
    />
  );
});

export const A2uiSlider = createComponentImplementation(SliderApi, ({ props }) => {
  const min = props.min ?? 0;
  const max = props.max ?? 100;
  const value = Number(props.value ?? min);
  const step = props.steps ? (max - min) / props.steps : 1;
  const label = props.label ? String(props.label) : "값";
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between text-sm text-text-secondary">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <Slider
        value={[value]}
        min={min}
        max={max}
        step={step}
        aria-label={label}
        onValueChange={(next) => props.setValue?.(next[0])}
      />
    </div>
  );
});

export const A2uiTabs = createComponentImplementation(TabsApi, ({ props, buildChild }) => {
  const tabs = props.tabs ?? [];
  return (
    <Tabs defaultValue="0">
      <TabsList>
        {tabs.map((tab, index) => (
          <TabsTrigger key={index} value={String(index)}>
            {String(tab.title ?? "")}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((tab, index) => (
        <TabsContent key={index} value={String(index)} className="pt-4">
          {renderChildRef(tab.child, buildChild)}
        </TabsContent>
      ))}
    </Tabs>
  );
});

/** Modal: trigger를 누르면 content를 창으로 엶 */
export const A2uiModal = createComponentImplementation(ModalApi, ({ props, buildChild }) => (
  <Modal>
    <ModalTrigger asChild>
      <span className="contents">{renderChildRef(props.trigger, buildChild)}</span>
    </ModalTrigger>
    <ModalContent size="sm">
      <ModalBody>{renderChildRef(props.content, buildChild)}</ModalBody>
    </ModalContent>
  </Modal>
));

/**
 * a2ui 아이콘 이름 → src/assets/icons 이름. 뜻이 같은 아이콘이 있는 것만 연결하고,
 * 없는 이름은 그리지 않습니다 (임의 대체 금지, AGENTS.md 4.1). docs/a2ui.md 5장
 */
const ICON_NAME: Partial<Record<string, IconName>> = {
  add: "add",
  arrowBack: "arrow-left-line",
  attachFile: "attachment",
  calendarToday: "calendar",
  check: "check-line",
  close: "cross",
  delete: "trash",
  folder: "folder",
  moreHoriz: "menu-dots",
  moreVert: "menu-dots-vertical",
  notifications: "bell",
  refresh: "refresh",
  search: "search",
  send: "send",
  warning: "error-warning",
  download: "download-01",
  edit: "edit-01",
  error: "x-circle",
  event: "calendar",
  favorite: "heart",
  help: "help-circle",
  home: "home-01",
  info: "info-circle",
  locationOn: "pin-01",
  menu: "menu-01",
  settings: "settings-01",
  share: "share-01",
  stop: "stop-circle-01",
  upload: "upload-01",
  visibility: "eye",
  visibilityOff: "eye-off",
};

export const A2uiIcon = createComponentImplementation(IconApi, ({ props }) => {
  const name = typeof props.name === "string" ? ICON_NAME[props.name] : undefined;
  if (!name) return null;
  return <Icon name={name} size="md" aria-hidden />;
});

function renderChildRef(child: ChildRef | undefined, buildChild: BuildChild) {
  if (!child) return null;
  return typeof child === "string" ? buildChild(child) : buildChild(child.id, child.basePath);
}

// ---------- 커스텀 (Figma Patterns, docs/a2ui.md 4장) ----------

export const A2uiPriorityCard = createComponentImplementation(PriorityCardApi, ({ props }) => (
  <PriorityCard
    order={props.order ?? ""}
    text={props.text ?? ""}
    linkLabel={props.linkLabel}
    onLinkClick={props.action ? () => void props.action?.() : undefined}
  />
));

export const A2uiSuggestedAction = createComponentImplementation(
  SuggestedActionApi,
  ({ props }) => (
    <SuggestedAction onClick={() => void props.action?.()}>{props.label}</SuggestedAction>
  ),
);

export const A2uiPromptCard = createComponentImplementation(PromptCardApi, ({ props }) => (
  <PromptCard
    tag={props.tag ?? ""}
    prompt={props.prompt ?? ""}
    reason={props.reason}
    onClick={() => void props.action?.()}
  />
));

export const A2uiWorkCard = createComponentImplementation(WorkCardApi, ({ props }) => {
  const actionLabel = props.actionLabel ? String(props.actionLabel) : "이어서 진행";
  return (
    <WorkCard
      title={props.title ?? ""}
      caption={props.caption}
      actionLabel={actionLabel}
      actionAriaLabel={`${String(props.title ?? "")} ${actionLabel}`}
      onAction={props.action ? () => void props.action?.() : undefined}
    />
  );
});

export const A2uiInteractiveCard = createComponentImplementation(
  InteractiveCardApi,
  ({ props }) => (
    <InteractiveCard
      label={props.label ?? ""}
      text={props.text ?? ""}
      selected={props.selection === props.value}
      actionLabel={props.actionLabel}
      onClick={() => {
        props.setSelection?.(props.value);
        void props.action?.();
      }}
    />
  ),
);

export const A2uiEvidenceCard = createComponentImplementation(EvidenceCardApi, ({ props }) => (
  <EvidenceCard text={props.text ?? ""}>
    {props.detail ? <p>{String(props.detail)}</p> : undefined}
  </EvidenceCard>
));

// ---------- 1차 추가 (docs/a2ui.md 4장, 2026-12-15) ----------

export const A2uiBadge = createComponentImplementation(BadgeApi, ({ props }) => (
  <Badge tone={props.tone ?? "neutral"} shape={props.shape ?? "round"}>
    {String(props.label ?? "")}
  </Badge>
));

export const A2uiConditionChip = createComponentImplementation(ConditionChipApi, ({ props }) => (
  <ConditionChip
    label={String(props.label ?? "")}
    value={String(props.value ?? "")}
    status={props.status ?? "default"}
  />
));

export const A2uiInfoRow = createComponentImplementation(InfoRowApi, ({ props }) => (
  <InfoRow label={String(props.label ?? "")} value={String(props.value ?? "")} />
));

export const A2uiSuggestionHeader = createComponentImplementation(
  SuggestionHeaderApi,
  ({ props }) => (
    <SuggestionHeader
      title={String(props.title ?? "")}
      badgeLabel={props.badgeLabel ? String(props.badgeLabel) : undefined}
    />
  ),
);

/** EmptyState: 아이콘 이름은 Icon과 같은 대응표(ICON_NAME)로 바꾸고, 없으면 기본 search */
export const A2uiEmptyState = createComponentImplementation(EmptyStateApi, ({ props, buildChild }) => (
  <EmptyState
    title={String(props.title ?? "")}
    description={props.description ? String(props.description) : undefined}
    icon={(props.icon ? ICON_NAME[props.icon] : undefined) ?? "search"}
  >
    {props.child ? buildChild(props.child) : undefined}
  </EmptyState>
));

/** Switch: label Prop이 없어 <label>로 연결 */
export const A2uiSwitch = createComponentImplementation(SwitchApi, ({ props }) => (
  <SwitchField
    label={String(props.label ?? "")}
    checked={props.value === true}
    onCheckedChange={(checked) => props.setValue?.(checked)}
  />
));

function SwitchField({
  label,
  checked,
  onCheckedChange,
}: {
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  const id = useId();
  return (
    <div className="flex items-center justify-between gap-3">
      <label htmlFor={id} className="text-sm text-text-secondary">
        {label}
      </label>
      <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}

export const A2uiSelect = createComponentImplementation(SelectApi, ({ props }) => {
  const value = props.value ? String(props.value) : undefined;
  const options = (props.options ?? []).map((option) => ({
    label: String(option.label ?? ""),
    value: String(option.value ?? ""),
  }));
  return (
    <SelectSimple
      label={String(props.label ?? "")}
      options={options}
      value={value}
      placeholder={props.placeholder ? String(props.placeholder) : undefined}
      onValueChange={(next) => props.setValue?.(next)}
    />
  );
});

/** Table: 머리글은 위쪽 한 줄(orientation vertical), 칸 정렬은 열(columns)의 align을 따름 */
export const A2uiTable = createComponentImplementation(TableApi, ({ props }) => {
  const columns = props.columns ?? [];
  const rows = props.rows ?? [];
  return (
    <Table orientation="vertical">
      <TableCaption>{String(props.caption ?? "")}</TableCaption>
      <TableHeader>
        <TableRow>
          {columns.map((column, index) => (
            <TableHead key={index} scope="col" align={column.align}>
              {String(column.label ?? "")}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            {(row ?? []).map((cell, cellIndex) => (
              <TableCell key={cellIndex} align={columns[cellIndex]?.align}>
                {String(cell ?? "")}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
});

// ---------- 2차 추가 (docs/a2ui.md 4장, 2026-12-15) ----------

export const A2uiTextList = createComponentImplementation(TextListApi, ({ props }) => (
  <TextList
    items={(props.items ?? []).map(String)}
    markerType={props.markerType ?? "dot"}
    size={props.size ?? "md"}
  />
));

/** Accordion: 하나만 펼칠 때는 다시 눌러 닫을 수 있게 함(collapsible) */
export const A2uiAccordion = createComponentImplementation(AccordionApi, ({ props, buildChild }) => {
  const items = (props.items ?? []).map((item, index) => (
    <AccordionItem key={index} value={String(index)}>
      <AccordionTrigger>{String(item.title ?? "")}</AccordionTrigger>
      <AccordionContent>{renderChildRef(item.child, buildChild)}</AccordionContent>
    </AccordionItem>
  ));
  return props.multiple ? (
    <Accordion type="multiple">{items}</Accordion>
  ) : (
    <Accordion type="single" collapsible>
      {items}
    </Accordion>
  );
});

/** CustomerAvatar: man은 suit만 있어 man + casual은 suit로 그림 */
export const A2uiCustomerAvatar = createComponentImplementation(CustomerAvatarApi, ({ props }) => {
  const gender = props.gender ?? "woman";
  return (
    <CustomerAvatar
      gender={gender}
      outfit={gender === "man" ? "suit" : (props.outfit ?? "suit")}
      alt={props.description ? String(props.description) : ""}
    />
  );
});

export const A2uiAvatar = createComponentImplementation(AvatarApi, ({ props }) => (
  <Avatar
    initial={props.initial ? String(props.initial) : undefined}
    src={props.url ? String(props.url) : undefined}
    alt={props.description ? String(props.description) : undefined}
  />
));

export const A2uiStatusDot = createComponentImplementation(StatusDotApi, ({ props }) => (
  <StatusDot status={props.status ?? "active"} label={props.label ? String(props.label) : undefined} />
));

export const A2uiCountBadge = createComponentImplementation(CountBadgeApi, ({ props }) => (
  <CountBadge
    count={props.count ?? 0}
    tone={props.tone ?? "brand"}
    aria-label={props.label ? String(props.label) : undefined}
  />
));

export const A2uiLinkButton = createComponentImplementation(LinkButtonApi, ({ props }) => (
  <LinkButton tone={props.tone ?? "neutral"} onClick={() => void props.action?.()}>
    {String(props.label ?? "")}
  </LinkButton>
));

export const A2uiQuickPrompt = createComponentImplementation(QuickPromptApi, ({ props }) => (
  <QuickPrompt onClick={() => void props.action?.()}>{String(props.label ?? "")}</QuickPrompt>
));

/** Chart: chartType으로 공통 차트를 고르고, 색은 공통 컴포넌트 기본 색을 씀 */
export const A2uiChart = createComponentImplementation(ChartApi, ({ props }) => {
  const data: Record<string, unknown>[] = Array.isArray(props.data)
    ? props.data.filter((row): row is Record<string, unknown> => typeof row === "object" && row !== null)
    : [];
  const key = props.categoryKey ?? "";
  const series = (props.series ?? []).map((item) => ({ dataKey: item.dataKey, name: item.name }));
  const a11y = { role: "img", "aria-label": String(props.label ?? "") };
  switch (props.chartType) {
    case "line":
      return <ChartLine data={data} xKey={key} series={series} {...a11y} />;
    case "area":
      return <ChartArea data={data} xKey={key} series={series} {...a11y} />;
    case "bar":
      return <ChartBar data={data} xKey={key} series={series} {...a11y} />;
    case "pie":
      return series[0] ? (
        <ChartPie data={data} series={{ dataKey: series[0].dataKey, nameKey: key }} {...a11y} />
      ) : null;
    case "radar":
      return <ChartRadar data={data} angleKey={key} series={series} {...a11y} />;
    default:
      return null;
  }
});

/** InputStepper: label Prop이 없어 <label>로 연결 */
export const A2uiInputStepper = createComponentImplementation(InputStepperApi, ({ props }) => (
  <InputStepperField
    label={String(props.label ?? "")}
    value={String(props.value ?? "")}
    mode={props.mode ?? "number"}
    step={props.step}
    min={props.min}
    max={props.max}
    onValueChange={(next) => props.setValue?.(next)}
  />
));

function InputStepperField({
  label,
  ...stepperProps
}: {
  label: string;
  value: string;
  mode: "number" | "date";
  step?: number;
  min?: number | string;
  max?: number | string;
  onValueChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm text-text-secondary">
        {label}
      </label>
      <InputStepper id={id} {...stepperProps} />
    </div>
  );
}
