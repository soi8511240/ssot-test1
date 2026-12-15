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
