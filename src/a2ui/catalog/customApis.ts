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
