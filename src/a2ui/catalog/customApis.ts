import { z } from "zod";
import { CommonSchemas } from "@a2ui/web_core/v1_0";

/**
 * 커스텀 카탈로그 (Figma Patterns) 컴포넌트 API. docs/a2ui.md 4장
 * 에이전트가 보내는 JSON 속성 이름이며, 우리 컴포넌트 Props로의 변환은 components.tsx에서 합니다.
 */

/** 브리핑 우선순위 카드 → PriorityCard */
export const PriorityCardApi = {
  name: "PriorityCard",
  schema: z
    .object({
      order: CommonSchemas.DynamicNumber.describe("순번 (1부터)"),
      text: CommonSchemas.DynamicString.describe("할 일 문장"),
      linkLabel: CommonSchemas.DynamicString.describe("바로가기 글자").optional(),
      action: CommonSchemas.Action.describe("바로가기를 눌렀을 때 보낼 action").optional(),
    })
    .strict(),
};

/** AI 추천 다음 행동 버튼 → SuggestedAction */
export const SuggestedActionApi = {
  name: "SuggestedAction",
  schema: z
    .object({
      label: CommonSchemas.DynamicString.describe("버튼 글자"),
      action: CommonSchemas.Action.describe("눌렀을 때 보낼 action"),
    })
    .strict(),
};

/** 추천 프롬프트 카드 → PromptCard (누르면 action) */
export const PromptCardApi = {
  name: "PromptCard",
  schema: z
    .object({
      tag: CommonSchemas.DynamicString.describe("분류 태그"),
      prompt: CommonSchemas.DynamicString.describe("실행할 프롬프트 문구"),
      reason: CommonSchemas.DynamicString.describe("추천 이유").optional(),
      action: CommonSchemas.Action.describe("눌렀을 때 보낼 action"),
    })
    .strict(),
};

/** 업무 하나 요약 + 이어서 진행 → WorkCard */
export const WorkCardApi = {
  name: "WorkCard",
  schema: z
    .object({
      title: CommonSchemas.DynamicString.describe("고객 · 업무명"),
      caption: CommonSchemas.DynamicString.describe("상태 · 날짜").optional(),
      actionLabel: CommonSchemas.DynamicString.describe('버튼 글자. 기본 "이어서 진행"').optional(),
      action: CommonSchemas.Action.describe("버튼을 눌렀을 때 보낼 action").optional(),
    })
    .strict(),
};

/**
 * 결과 중 하나를 고르는 카드 → InteractiveCard.
 * 같은 데이터 경로에 selection을 묶은 카드끼리 하나만 선택됩니다(value가 같으면 선택됨).
 */
export const InteractiveCardApi = {
  name: "InteractiveCard",
  schema: z
    .object({
      label: CommonSchemas.DynamicString.describe('위 작은 글자 (예: "설계안 A")'),
      text: CommonSchemas.DynamicString.describe("본문 글자"),
      value: z.string().describe("이 카드의 값"),
      selection: CommonSchemas.DynamicString.describe("선택된 카드의 value (데이터 경로에 묶음)"),
      actionLabel: CommonSchemas.DynamicString.describe('선택 전 오른쪽 글자. 기본 "캔버스 보기"').optional(),
      action: CommonSchemas.Action.describe("눌렀을 때 보낼 action").optional(),
    })
    .strict(),
};

/** AI 판단 근거 + 펼치기 → EvidenceCard */
export const EvidenceCardApi = {
  name: "EvidenceCard",
  schema: z
    .object({
      text: CommonSchemas.DynamicString.describe("근거 문장"),
      detail: CommonSchemas.DynamicString.describe("펼쳤을 때 보일 자세한 근거. 없으면 펼치기 버튼 없음").optional(),
    })
    .strict(),
};

// ---------- 1차 추가 (docs/a2ui.md 4장, 2026-12-15) ----------
// 커스텀이라 값 이름은 우리 이름(docs/component_token.md) 그대로 씁니다.

/** 상태·유형 표시 → Badge */
export const BadgeApi = {
  name: "Badge",
  schema: z
    .object({
      label: CommonSchemas.DynamicString.describe("배지 글자"),
      tone: z
        .enum(["ai", "neutral", "brand", "danger", "warning", "success"])
        .describe("의미 색. 기본 neutral")
        .optional(),
      shape: z.enum(["round", "square"]).describe("외형. 기본 round").optional(),
    })
    .strict(),
};

/** 조건 라벨 + 값 → ConditionChip */
export const ConditionChipApi = {
  name: "ConditionChip",
  schema: z
    .object({
      label: CommonSchemas.DynamicString.describe('조건 이름 (예: "상품")'),
      value: CommonSchemas.DynamicString.describe('조건 값 (예: "종신보험")'),
      status: z
        .enum(["default", "attention"])
        .describe("attention: 확인이 필요한 조건. 기본 default")
        .optional(),
    })
    .strict(),
};

/** 키-값 정보 한 줄 → InfoRow */
export const InfoRowApi = {
  name: "InfoRow",
  schema: z
    .object({
      label: CommonSchemas.DynamicString.describe("키"),
      value: CommonSchemas.DynamicString.describe("값"),
    })
    .strict(),
};

/** AI 제안 카드의 머리 → SuggestionHeader */
export const SuggestionHeaderApi = {
  name: "SuggestionHeader",
  schema: z
    .object({
      title: CommonSchemas.DynamicString.describe("질문"),
      badgeLabel: CommonSchemas.DynamicString.describe('배지 글자. 기본 "AI 제안"').optional(),
    })
    .strict(),
};

/** 조회 결과 0건 → EmptyState */
export const EmptyStateApi = {
  name: "EmptyState",
  schema: z
    .object({
      title: CommonSchemas.DynamicString.describe("안내 문구"),
      description: CommonSchemas.DynamicString.describe("보조 문구 (다음에 할 일)").optional(),
      icon: z
        .string()
        .describe("a2ui 아이콘 이름 (Icon과 같은 이름). 대응 아이콘이 없거나 생략하면 search")
        .optional(),
      child: CommonSchemas.ComponentId.describe("문구 아래 버튼 영역").optional(),
    })
    .strict(),
};

/** 설정 하나 켜고 끔 → Switch */
export const SwitchApi = {
  name: "Switch",
  schema: z
    .object({
      label: CommonSchemas.DynamicString.describe("스위치 이름"),
      value: CommonSchemas.DynamicBoolean.describe("켜짐 여부 (데이터 경로에 묶음)"),
    })
    .strict(),
};

/** 드롭다운으로 하나 고름 → Select (SelectSimple) */
export const SelectApi = {
  name: "Select",
  schema: z
    .object({
      label: CommonSchemas.DynamicString.describe("선택 상자 이름"),
      options: z
        .array(
          z
            .object({
              label: CommonSchemas.DynamicString.describe("보이는 글자"),
              value: z.string().describe("이 항목의 값"),
            })
            .strict(),
        )
        .describe("고를 항목"),
      value: CommonSchemas.DynamicString.describe("선택된 값 (데이터 경로에 묶음)"),
      placeholder: CommonSchemas.DynamicString.describe("고르기 전 글자").optional(),
    })
    .strict(),
};

/** 비교표 → Table (머리글 위쪽 한 줄) */
export const TableApi = {
  name: "Table",
  schema: z
    .object({
      caption: CommonSchemas.DynamicString.describe("표 이름 (화면에는 숨김, 화면낭독기용)"),
      columns: z
        .array(
          z
            .object({
              label: CommonSchemas.DynamicString.describe("머리글 글자"),
              align: z.enum(["left", "center", "right"]).describe("열 정렬").optional(),
            })
            .strict(),
        )
        .describe("열 머리글"),
      rows: z
        .array(z.array(CommonSchemas.DynamicString).describe("한 행의 칸 글자 (columns 순서)"))
        .describe("행 목록"),
    })
    .strict(),
};

// ---------- 2차 추가 (docs/a2ui.md 4장, 2026-12-15) ----------

/** 기호·번호 붙는 글 목록 → TextList */
export const TextListApi = {
  name: "TextList",
  schema: z
    .object({
      items: CommonSchemas.DynamicStringList.describe("항목 글자 목록"),
      markerType: z
        .enum(["dot", "star", "square", "decimal", "circled"])
        .describe("마커. 기본 dot")
        .optional(),
      size: z.enum(["sm", "md", "lg"]).describe("글자 크기. 기본 md").optional(),
    })
    .strict(),
};

/** 여러 항목을 묶어 펼침 → Accordion */
export const AccordionApi = {
  name: "Accordion",
  schema: z
    .object({
      items: z
        .array(
          z
            .object({
              title: CommonSchemas.DynamicString.describe("항목 제목 (펼침 버튼 글자)"),
              child: CommonSchemas.ComponentId.describe("펼쳤을 때 보일 내용"),
            })
            .strict(),
        )
        .describe("항목 목록"),
      multiple: z.boolean().describe("true면 여러 항목을 함께 펼침. 기본 false (하나만)").optional(),
    })
    .strict(),
};

/** 고객 일러스트 아바타 → CustomerAvatar */
export const CustomerAvatarApi = {
  name: "CustomerAvatar",
  schema: z
    .object({
      gender: z.enum(["woman", "man"]).describe("성별. 기본 woman").optional(),
      outfit: z.enum(["suit", "casual"]).describe("옷차림. 기본 suit. man은 suit만 있음").optional(),
      description: CommonSchemas.DynamicString.describe("대체 텍스트. 없으면 장식").optional(),
    })
    .strict(),
};

/** 사용자 아바타 → Avatar */
export const AvatarApi = {
  name: "Avatar",
  schema: z
    .object({
      initial: CommonSchemas.DynamicString.describe("이니셜 글자. url이 없을 때 표시").optional(),
      url: CommonSchemas.DynamicString.describe("사진 주소").optional(),
      description: CommonSchemas.DynamicString.describe("대체 텍스트. 없으면 장식").optional(),
    })
    .strict(),
};

/** 상태를 점으로 표시 → StatusDot */
export const StatusDotApi = {
  name: "StatusDot",
  schema: z
    .object({
      status: z.enum(["active", "warning", "success"]).describe("상태. 기본 active").optional(),
      label: CommonSchemas.DynamicString.describe("화면낭독기용 글자. 없으면 장식").optional(),
    })
    .strict(),
};

/** 숫자만 표시 → CountBadge */
export const CountBadgeApi = {
  name: "CountBadge",
  schema: z
    .object({
      count: CommonSchemas.DynamicNumber.describe("표시할 숫자"),
      tone: z.enum(["brand", "brand-strong", "brand-subtle"]).describe("진하기. 기본 brand").optional(),
      label: CommonSchemas.DynamicString.describe('화면낭독기용 글자 (예: "새 알림 3개")').optional(),
    })
    .strict(),
};

/** 글자 링크 버튼 → LinkButton */
export const LinkButtonApi = {
  name: "LinkButton",
  schema: z
    .object({
      label: CommonSchemas.DynamicString.describe("버튼 글자 (뒤에 chevron 자동)"),
      tone: z.enum(["neutral", "brand"]).describe("글자 색. 기본 neutral").optional(),
      action: CommonSchemas.Action.describe("눌렀을 때 보낼 action"),
    })
    .strict(),
};

/** 빠른 프롬프트 버튼 → QuickPrompt */
export const QuickPromptApi = {
  name: "QuickPrompt",
  schema: z
    .object({
      label: CommonSchemas.DynamicString.describe("버튼 글자"),
      action: CommonSchemas.Action.describe("눌렀을 때 보낼 action"),
    })
    .strict(),
};

/**
 * 차트 → ChartLine·ChartArea·ChartBar·ChartPie·ChartRadar.
 * 색은 에이전트가 정하지 않고 공통 컴포넌트 기본 색을 씁니다.
 */
export const ChartApi = {
  name: "Chart",
  schema: z
    .object({
      chartType: z.enum(["line", "area", "bar", "pie", "radar"]).describe("차트 종류"),
      label: CommonSchemas.DynamicString.describe("차트 이름 (화면낭독기용)"),
      data: CommonSchemas.DynamicValue.describe(
        '객체 배열 (예: [{ "month": "1월", "premium": 52000 }]) 또는 데이터 경로',
      ),
      categoryKey: z
        .string()
        .describe("항목 이름 키. line·area·bar는 가로축, pie는 조각 이름, radar는 둘레 항목"),
      series: z
        .array(
          z
            .object({
              dataKey: z.string().describe("값 키"),
              name: z.string().describe("범례 이름").optional(),
            })
            .strict(),
        )
        .describe("그릴 값 목록. pie는 첫 번째만 씀"),
    })
    .strict(),
};

/** −/+로 숫자·날짜 증감 → InputStepper */
export const InputStepperApi = {
  name: "InputStepper",
  schema: z
    .object({
      label: CommonSchemas.DynamicString.describe("입력 이름"),
      value: CommonSchemas.DynamicString.describe('현재 값 (데이터 경로에 묶음). date는 "yyyy-MM-dd"'),
      mode: z.enum(["number", "date"]).describe("기본 number").optional(),
      step: z.number().describe("한 번에 바뀌는 양. date는 일 단위. 기본 1").optional(),
      min: z.union([z.number(), z.string()]).describe('최솟값 (date는 "yyyy-MM-dd")').optional(),
      max: z.union([z.number(), z.string()]).describe('최댓값 (date는 "yyyy-MM-dd")').optional(),
    })
    .strict(),
};
