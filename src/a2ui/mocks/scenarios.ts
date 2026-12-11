import customerPhoto from "@/assets/images/customer-woman-casual.png";

import { A2UI_CATALOG_ID } from "../catalog";

/**
 * 목업 에이전트 응답 (실제 에이전트 연결 없음, 퍼블리싱 전용).
 * 에이전트가 보낸다고 가정한 A2UI v1.0 메시지를 그대로 적었습니다.
 */
export type A2uiScenario = {
  id: string;
  /** 빠른 질문 버튼·사용자 말풍선에 쓰는 글자 */
  prompt: string;
  /** 화면 위에 붙는 에이전트 한 줄 답 */
  reply: string;
  /** 에이전트가 보낸 A2UI 메시지 */
  messages: readonly unknown[];
};

const briefing: A2uiScenario = {
  id: "briefing",
  prompt: "오늘 브리핑 보여줘",
  reply: "오늘 먼저 챙기실 일을 정리했어요.",
  messages: [
    {
      version: "1.0",
      createSurface: { surfaceId: "briefing", catalogId: A2UI_CATALOG_ID },
    },
    {
      version: "1.0",
      updateComponents: {
        surfaceId: "briefing",
        components: [
          { id: "root", component: "Column", children: ["title", "summary", "priorities", "work_title", "works", "divider", "next"] },
          { id: "title", component: "Text", text: "## 오늘의 우선순위" },
          { id: "summary", component: "Text", variant: "caption", text: { "@path": "/summary" } },
          { id: "priorities", component: "List", children: ["p1", "p2", "p3"] },
          {
            id: "p1",
            component: "PriorityCard",
            order: 1,
            text: { "@path": "/priorities/0" },
            linkLabel: "고객 보기",
            action: { event: { name: "openCustomer", context: { customerId: "C-1024" } } },
          },
          {
            id: "p2",
            component: "PriorityCard",
            order: 2,
            text: { "@path": "/priorities/1" },
            linkLabel: "설계 보기",
            action: { event: { name: "openPlan", context: { planId: "P-3301" } } },
          },
          {
            id: "p3",
            component: "PriorityCard",
            order: 3,
            text: { "@path": "/priorities/2" },
            linkLabel: "서류 보기",
            action: { event: { name: "openClaim", context: { claimId: "CL-87" } } },
          },
          { id: "work_title", component: "Text", text: "### 이어서 할 업무" },
          { id: "works", component: "Column", children: ["w1", "w2"] },
          {
            id: "w1",
            component: "WorkCard",
            title: "정다영 · 종신보험 가입설계",
            caption: "설계 중 · 12-10",
            action: { event: { name: "resumeWork", context: { workId: "W-501" } } },
          },
          {
            id: "w2",
            component: "WorkCard",
            title: "박준호 · 자동차보험 갱신",
            caption: "서류 대기 · 12-09",
            action: { event: { name: "resumeWork", context: { workId: "W-498" } } },
          },
          { id: "divider", component: "Divider" },
          { id: "next", component: "Row", children: ["s1", "s2"] },
          {
            id: "s1",
            component: "SuggestedAction",
            label: "김민수 고객에게 갱신 안내 보내기",
            action: { event: { name: "draftMessage", context: { customerId: "C-1024" } } },
          },
          {
            id: "s2",
            component: "SuggestedAction",
            label: "이번 주 일정 정리하기",
            action: { event: { name: "planWeek" } },
          },
        ],
      },
    },
    {
      version: "1.0",
      updateDataModel: {
        surfaceId: "briefing",
        path: "/",
        value: {
          summary: "2026-12-11 기준 · 갱신 1건, 설계 1건, 청구 1건",
          priorities: [
            "김민수 고객 건강보험 갱신 만기가 3일 남았어요",
            "이서연 고객 종신보험 설계안 검토 요청이 왔어요",
            "박지훈 고객 청구 서류 1건이 빠져 있어요",
          ],
        },
      },
    },
  ],
};

const customer: A2uiScenario = {
  id: "customer",
  prompt: "김민수 고객 정보 보여줘",
  reply: "김민수 고객 요약이에요.",
  messages: [
    {
      version: "1.0",
      createSurface: { surfaceId: "customer", catalogId: A2UI_CATALOG_ID },
    },
    {
      version: "1.0",
      updateComponents: {
        surfaceId: "customer",
        components: [
          { id: "root", component: "Card", child: "body" },
          { id: "body", component: "Column", children: ["profile", "divider", "memo", "actions"] },
          { id: "profile", component: "Row", align: "center", children: ["photo", "info"] },
          {
            id: "photo",
            component: "Image",
            url: { "@path": "/customer/photo" },
            description: "김민수 고객 사진",
            variant: "avatar",
            fit: "cover",
          },
          { id: "info", component: "Column", children: ["name", "meta"] },
          { id: "name", component: "Text", text: { "@path": "/customer/title" } },
          { id: "meta", component: "Text", variant: "caption", text: { "@path": "/customer/meta" } },
          { id: "divider", component: "Divider" },
          { id: "memo", component: "Text", text: { "@path": "/customer/memo" } },
          { id: "actions", component: "Row", justify: "end", children: ["later", "schedule"] },
          { id: "later_text", component: "Text", text: "나중에" },
          {
            id: "later",
            component: "Button",
            variant: "default",
            child: "later_text",
            action: { event: { name: "dismiss" } },
          },
          { id: "schedule_text", component: "Text", text: "상담 일정 잡기" },
          {
            id: "schedule",
            component: "Button",
            variant: "primary",
            child: "schedule_text",
            action: { event: { name: "scheduleMeeting", context: { customerId: "C-1024" } } },
          },
        ],
      },
    },
    {
      version: "1.0",
      updateDataModel: {
        surfaceId: "customer",
        path: "/",
        value: {
          customer: {
            photo: customerPhoto,
            title: "## 김민수 고객",
            meta: "42세 · 건강보험 가입 · 갱신 만기 12-14",
            memo: "지난 상담에서 보장 금액을 늘리고 싶다고 하셨어요. 갱신 전에 상담 일정을 잡아 보세요.",
          },
        },
      },
    },
  ],
};

/** 입력 컴포넌트: TextField(4종) · DateTimeInput · ChoicePicker(라디오·체크박스) · CheckBox · Button */
const consultForm: A2uiScenario = {
  id: "consultForm",
  prompt: "상담 신청서 작성해줘",
  reply: "상담 신청서를 미리 채워 뒀어요. 확인하고 보내 주세요.",
  messages: [
    {
      version: "1.0",
      createSurface: { surfaceId: "consult_form", catalogId: A2UI_CATALOG_ID },
    },
    {
      version: "1.0",
      updateComponents: {
        surfaceId: "consult_form",
        components: [
          { id: "root", component: "Card", child: "form" },
          {
            id: "form",
            component: "Column",
            children: ["title", "name", "budget", "pin", "date", "channel", "products", "memo", "agree", "submit_row"],
          },
          { id: "title", component: "Text", text: "## 상담 신청서" },
          { id: "name", component: "TextField", label: "고객명", value: { "@path": "/form/name" } },
          {
            id: "budget",
            component: "TextField",
            variant: "number",
            label: "월 예산(원)",
            value: { "@path": "/form/budget" },
          },
          {
            id: "pin",
            component: "TextField",
            variant: "obscured",
            label: "확인 번호",
            placeholder: "숫자 4자리",
            value: { "@path": "/form/pin" },
          },
          {
            id: "date",
            component: "DateTimeInput",
            label: "상담 희망일",
            enableDate: true,
            value: { "@path": "/form/date" },
          },
          {
            id: "channel",
            component: "ChoicePicker",
            label: "상담 방식",
            variant: "mutuallyExclusive",
            options: [
              { label: "방문", value: "visit" },
              { label: "전화", value: "call" },
              { label: "화상", value: "video" },
            ],
            value: { "@path": "/form/channel" },
          },
          {
            id: "products",
            component: "ChoicePicker",
            label: "관심 상품 (여러 개 선택)",
            variant: "multipleSelection",
            options: [
              { label: "건강보험", value: "health" },
              { label: "종신보험", value: "life" },
              { label: "연금보험", value: "pension" },
            ],
            value: { "@path": "/form/products" },
          },
          {
            id: "memo",
            component: "TextField",
            variant: "longText",
            label: "상담 메모",
            placeholder: "상담 때 확인할 내용을 적어 주세요",
            value: { "@path": "/form/memo" },
          },
          { id: "agree", component: "CheckBox", label: "개인정보 수집·이용에 동의합니다", value: { "@path": "/form/agree" } },
          { id: "submit_row", component: "Row", justify: "end", children: ["submit"] },
          { id: "submit_text", component: "Text", text: "신청 보내기" },
          {
            id: "submit",
            component: "Button",
            variant: "primary",
            child: "submit_text",
            action: {
              event: {
                name: "submitConsult",
                context: {
                  name: { "@path": "/form/name" },
                  date: { "@path": "/form/date" },
                  channel: { "@path": "/form/channel" },
                  products: { "@path": "/form/products" },
                  agree: { "@path": "/form/agree" },
                },
              },
            },
          },
        ],
      },
    },
    {
      version: "1.0",
      updateDataModel: {
        surfaceId: "consult_form",
        path: "/",
        value: {
          form: {
            name: "김민수",
            budget: "120000",
            pin: "",
            date: "2026-12-14",
            channel: ["call"],
            products: ["health"],
            memo: "",
            agree: false,
          },
        },
      },
    },
  ],
};

/** Slider · ChoicePicker(칩) · Icon */
const coverage: A2uiScenario = {
  id: "coverage",
  prompt: "보장 금액 조정해줘",
  reply: "보장 금액과 항목을 바꿔 보세요. 예상 보험료를 다시 계산해 드릴게요.",
  messages: [
    {
      version: "1.0",
      createSurface: { surfaceId: "coverage", catalogId: A2UI_CATALOG_ID },
    },
    {
      version: "1.0",
      updateComponents: {
        surfaceId: "coverage",
        components: [
          { id: "root", component: "Column", children: ["title", "amount", "items", "notice", "recalc_row"] },
          { id: "title", component: "Text", text: "## 김민수 고객 건강보험 보장 조정" },
          {
            id: "amount",
            component: "Slider",
            label: "암 진단금(백만 원)",
            min: 10,
            max: 100,
            steps: 9,
            value: { "@path": "/coverage/amount" },
          },
          {
            id: "items",
            component: "ChoicePicker",
            label: "함께 넣을 보장",
            variant: "multipleSelection",
            displayStyle: "chips",
            options: [
              { label: "입원비", value: "hospital" },
              { label: "수술비", value: "surgery" },
              { label: "통원비", value: "outpatient" },
              { label: "간병비", value: "care" },
            ],
            value: { "@path": "/coverage/items" },
          },
          { id: "notice", component: "Row", align: "center", children: ["notice_icon", "notice_text"] },
          { id: "notice_icon", component: "Icon", name: "warning" },
          {
            id: "notice_text",
            component: "Text",
            variant: "caption",
            text: "보장을 늘리면 월 보험료가 올라가요. 갱신 전에 고객 동의를 받아 주세요.",
          },
          { id: "recalc_row", component: "Row", justify: "spaceBetween", align: "center", children: ["refresh_row", "recalc"] },
          { id: "refresh_row", component: "Row", align: "center", children: ["refresh_icon", "refresh_text"] },
          { id: "refresh_icon", component: "Icon", name: "refresh" },
          { id: "refresh_text", component: "Text", variant: "caption", text: "마지막 계산 12-11 09:30" },
          { id: "recalc_text", component: "Text", text: "보험료 다시 계산" },
          {
            id: "recalc",
            component: "Button",
            variant: "primary",
            child: "recalc_text",
            action: {
              event: {
                name: "recalculatePremium",
                context: { amount: { "@path": "/coverage/amount" }, items: { "@path": "/coverage/items" } },
              },
            },
          },
        ],
      },
    },
    {
      version: "1.0",
      updateDataModel: {
        surfaceId: "coverage",
        path: "/",
        value: { coverage: { amount: 30, items: ["hospital", "surgery"] } },
      },
    },
  ],
};

/** Tabs · Card · Modal · List · Button(borderless) */
const compare: A2uiScenario = {
  id: "compare",
  prompt: "상품 비교 보여줘",
  reply: "이서연 고객에게 맞는 종신보험 2개를 비교했어요.",
  messages: [
    {
      version: "1.0",
      createSurface: { surfaceId: "compare", catalogId: A2UI_CATALOG_ID },
    },
    {
      version: "1.0",
      updateComponents: {
        surfaceId: "compare",
        components: [
          { id: "root", component: "Column", children: ["title", "tabs", "footer"] },
          { id: "title", component: "Text", text: "## 종신보험 비교" },
          {
            id: "tabs",
            component: "Tabs",
            tabs: [
              { title: "든든 종신보험", child: "plan_a" },
              { title: "가벼운 종신보험", child: "plan_b" },
            ],
          },
          { id: "plan_a", component: "Card", child: "plan_a_body" },
          { id: "plan_a_body", component: "Column", children: ["a_price", "a_points"] },
          { id: "a_price", component: "Text", text: "월 89,000원 · 사망보험금 1억 원" },
          { id: "a_points", component: "List", children: ["a_1", "a_2", "a_3"] },
          { id: "a_1", component: "Text", text: "납입 기간 20년, 70세 이후 연금 전환 가능" },
          { id: "a_2", component: "Text", text: "중대 질병 진단 시 보험료 납입 면제" },
          { id: "a_3", component: "Text", variant: "caption", text: "해지 환급금은 가입 10년 이후부터 납입액의 90% 이상" },
          { id: "plan_b", component: "Card", child: "plan_b_body" },
          { id: "plan_b_body", component: "Column", children: ["b_price", "b_points"] },
          { id: "b_price", component: "Text", text: "월 54,000원 · 사망보험금 7천만 원" },
          { id: "b_points", component: "List", children: ["b_1", "b_2"] },
          { id: "b_1", component: "Text", text: "납입 기간 10년, 보험료 부담이 적음" },
          { id: "b_2", component: "Text", variant: "caption", text: "해지 환급금이 적은 대신 보험료가 낮은 상품" },
          { id: "footer", component: "Row", justify: "spaceBetween", align: "center", children: ["terms", "share"] },
          { id: "terms", component: "Modal", trigger: "terms_button", content: "terms_body" },
          { id: "terms_button_text", component: "Text", text: "약관 요약 보기" },
          {
            id: "terms_button",
            component: "Button",
            variant: "borderless",
            child: "terms_button_text",
            action: { event: { name: "openTerms" } },
          },
          { id: "terms_body", component: "Column", children: ["terms_title", "terms_text"] },
          { id: "terms_title", component: "Text", text: "## 약관 요약" },
          {
            id: "terms_text",
            component: "Text",
            text: "두 상품 모두 가입 후 2년 안에 자살한 경우 보험금을 지급하지 않습니다. 자세한 내용은 상품 설명서를 확인하세요.",
          },
          { id: "share_text", component: "Text", text: "고객에게 비교표 보내기" },
          {
            id: "share",
            component: "Button",
            variant: "default",
            child: "share_text",
            action: { event: { name: "shareComparison", context: { customerId: "C-2048" } } },
          },
        ],
      },
    },
  ],
};

/** InteractiveCard · EvidenceCard · PromptCard */
const planPick: A2uiScenario = {
  id: "planPick",
  prompt: "설계안 추천해줘",
  reply: "정다영 고객에게 맞는 설계안 3개를 만들었어요. 하나를 골라 주세요.",
  messages: [
    {
      version: "1.0",
      createSurface: { surfaceId: "plan_pick", catalogId: A2UI_CATALOG_ID },
    },
    {
      version: "1.0",
      updateComponents: {
        surfaceId: "plan_pick",
        components: [
          {
            id: "root",
            component: "Column",
            children: ["title", "plans", "why_title", "reasons", "more_title", "prompts"],
          },
          { id: "title", component: "Text", text: "## 종신보험 설계안" },
          { id: "plans", component: "Column", children: ["plan_a", "plan_b", "plan_c"] },
          {
            id: "plan_a",
            component: "InteractiveCard",
            label: "설계안 A",
            text: "보장 강화형 · 월 182,000원",
            value: "A",
            selection: { "@path": "/selectedPlan" },
            action: { event: { name: "selectPlan", context: { planId: "A" } } },
          },
          {
            id: "plan_b",
            component: "InteractiveCard",
            label: "설계안 B",
            text: "균형형 · 월 128,000원",
            value: "B",
            selection: { "@path": "/selectedPlan" },
            action: { event: { name: "selectPlan", context: { planId: "B" } } },
          },
          {
            id: "plan_c",
            component: "InteractiveCard",
            label: "설계안 C",
            text: "보험료 절약형 · 월 86,000원",
            value: "C",
            selection: { "@path": "/selectedPlan" },
            action: { event: { name: "selectPlan", context: { planId: "C" } } },
          },
          { id: "why_title", component: "Text", text: "### 이렇게 추천한 이유" },
          { id: "reasons", component: "Column", children: ["reason_1", "reason_2"] },
          {
            id: "reason_1",
            component: "EvidenceCard",
            text: "고객 월 소득 대비 보험료 비중이 8% 이하가 되도록 맞췄어요.",
            detail: "상담 기록의 월 소득 420만 원 기준. 기존 실손보험 보험료 3만 원을 더해 계산했어요.",
          },
          {
            id: "reason_2",
            component: "EvidenceCard",
            text: "자녀가 2명이라 사망보험금을 1억 원 이상으로 잡았어요.",
          },
          { id: "more_title", component: "Text", text: "### 이어서 물어보기" },
          { id: "prompts", component: "Row", align: "stretch", justify: "stretch", children: ["prompt_1", "prompt_2"] },
          {
            id: "prompt_1",
            component: "PromptCard",
            tag: "비교",
            prompt: "설계안 A와 B 보장 차이 보여줘",
            reason: "보험료 차이가 커요",
            action: { event: { name: "askPrompt", context: { prompt: "설계안 A와 B 보장 차이 보여줘" } } },
          },
          {
            id: "prompt_2",
            component: "PromptCard",
            tag: "안내문",
            prompt: "고객에게 보낼 설계안 설명 써줘",
            reason: "상담 일정이 이번 주예요",
            action: { event: { name: "askPrompt", context: { prompt: "고객에게 보낼 설계안 설명 써줘" } } },
          },
        ],
      },
    },
    {
      version: "1.0",
      updateDataModel: { surfaceId: "plan_pick", path: "/", value: { selectedPlan: "B" } },
    },
  ],
};

export const a2uiScenarios: A2uiScenario[] = [briefing, customer, consultForm, coverage, compare, planPick];

/** 시나리오 메시지에 쓰인 컴포넌트 이름 (중복 없이, 처음 나온 순서) */
export function getScenarioComponents(scenario: A2uiScenario): string[] {
  const names = new Set<string>();
  for (const message of scenario.messages) {
    const components = (message as { updateComponents?: { components?: { component?: string }[] } })
      .updateComponents?.components;
    components?.forEach((item) => item.component && names.add(item.component));
  }
  return [...names];
}
