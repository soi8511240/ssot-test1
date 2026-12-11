import { useCallback, useEffect, useRef, useState } from "react";
import type { ActionPayload } from "@a2ui/web_core";

import { A2uiView } from "@/a2ui/A2uiView";
import {
  a2uiScenarios,
  getScenarioComponents,
  type A2uiScenario,
} from "@/a2ui/mocks/scenarios";
import {
  ChatMessage,
  Composer,
  ConversationHeader,
  QuickPrompt,
} from "@/components/patterns";
import { AiMessage, Badge, LinkButton } from "@/components/ui";

type ChatTurn =
  | { id: number; role: "user"; text: string }
  | { id: number; role: "agent"; text: string; scenario?: A2uiScenario };

type ActionLog = { id: number; payload: ActionPayload };

const FALLBACK_REPLY = "데모에서는 아래 예시 질문에만 화면으로 답할 수 있어요.";

/** 자유 입력을 목업 응답에 연결하는 낱말 (앞에 있을수록 먼저 봄) */
const SCENARIO_KEYWORDS: Record<string, string[]> = {
  consultForm: ["신청", "상담"],
  coverage: ["보장", "조정"],
  compare: ["비교", "상품"],
  planPick: ["설계안", "추천"],
  briefing: ["브리핑", "오늘", "할 일"],
  customer: ["고객"],
};

function findScenario(text: string) {
  const query = text.replace(/\s/g, "");
  return (
    a2uiScenarios.find((scenario) => scenario.prompt.replace(/\s/g, "") === query) ??
    a2uiScenarios.find((scenario) =>
      (SCENARIO_KEYWORDS[scenario.id] ?? []).some((word) => query.includes(word.replace(/\s/g, ""))),
    )
  );
}

function A2uiPlaygroundPage() {
  const nextId = useRef(1);
  const [turns, setTurns] = useState<ChatTurn[]>(() => [
    { id: 0, role: "user", text: a2uiScenarios[0].prompt },
    { id: 1, role: "agent", text: a2uiScenarios[0].reply, scenario: a2uiScenarios[0] },
  ]);
  const [selectedTurnId, setSelectedTurnId] = useState(1);
  const [draft, setDraft] = useState("");
  const [actionLogs, setActionLogs] = useState<ActionLog[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ block: "end" });
  }, [turns]);

  const selectedTurn = turns.find((turn) => turn.id === selectedTurnId);
  const selectedScenario = selectedTurn?.role === "agent" ? selectedTurn.scenario : undefined;

  function ask(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const scenario = findScenario(trimmed);
    const userId = ++nextId.current;
    const agentId = ++nextId.current;
    setTurns((prev) => [
      ...prev,
      { id: userId, role: "user", text: trimmed },
      { id: agentId, role: "agent", text: scenario?.reply ?? FALLBACK_REPLY, scenario },
    ]);
    if (scenario) setSelectedTurnId(agentId);
    setDraft("");
  }

  const handleAction = useCallback((payload: ActionPayload) => {
    setActionLogs((prev) => [{ id: ++nextId.current, payload }, ...prev].slice(0, 5));
  }, []);

  return (
    // 높이: 템플릿 header(49)·footer(49)·본문 위아래 여백(40)을 뺀 화면 높이. 좁은 폭에서는 두 칸을 세로로 쌓음
    <div className="flex flex-col">
      <h1 className="sr-only">a2ui 플레이그라운드</h1>
      <div className="grid grid-cols-1 gap-4 lg:h-[calc(100dvh-138px)] lg:min-h-[560px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {/* ── 챗봇 ── */}
        <section
          aria-label="챗봇"
          className="flex h-[640px] min-h-0 flex-col overflow-hidden rounded-lg border border-border-default bg-bg-canvas lg:h-auto"
        >
          <ConversationHeader title="AI 영업 비서" badge="a2ui 데모" />

          <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto p-6" aria-live="polite">
            {turns.map((turn) =>
              turn.role === "user" ? (
                <ChatMessage key={turn.id} text={turn.text} />
              ) : (
                <article
                  key={turn.id}
                  aria-label="AI 답변"
                  className="flex flex-col gap-4"
                >
                  <AiMessage variant="body">{turn.text}</AiMessage>
                  {turn.scenario ? (
                    <>
                      <A2uiView messages={turn.scenario.messages} onAction={handleAction} />
                      <div className="flex justify-end">
                        <LinkButton
                          onClick={() => setSelectedTurnId(turn.id)}
                          aria-pressed={selectedTurnId === turn.id}
                        >
                          {selectedTurnId === turn.id ? "JSON 보는 중" : "이 답변 JSON 보기"}
                        </LinkButton>
                      </div>
                    </>
                  ) : null}
                </article>
              ),
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="flex flex-col gap-4 border-t border-border-default p-4">
            <div className="flex flex-wrap gap-2" aria-label="예시 질문">
              {a2uiScenarios.map((scenario) => (
                <QuickPrompt key={scenario.id} onClick={() => ask(scenario.prompt)}>
                  {scenario.prompt}
                </QuickPrompt>
              ))}
            </div>
            <Composer
              label="질문 입력"
              placeholder="예: 오늘 브리핑 보여줘"
              value={draft}
              onValueChange={setDraft}
              onSubmit={ask}
            />
          </div>
        </section>

        {/* ── 샘플 JSON ── */}
        <section
          aria-labelledby="a2ui-json-title"
          className="flex h-[640px] min-h-0 flex-col overflow-hidden rounded-lg border border-border-default bg-bg-canvas lg:h-auto"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-default p-4">
            <h2 id="a2ui-json-title" className="text-base font-bold text-text-primary">
              에이전트가 보낸 A2UI JSON
            </h2>
            {selectedScenario ? <Badge>{selectedScenario.prompt}</Badge> : null}
          </div>

          {selectedScenario ? (
            <div className="flex flex-col gap-2 border-b border-border-default p-4">
              <p className="text-sm text-text-secondary">이 화면에 쓰인 컴포넌트</p>
              <ul className="flex flex-wrap gap-2" aria-label="이 화면에 쓰인 컴포넌트">
                {getScenarioComponents(selectedScenario).map((name) => (
                  <li key={name}>
                    <Badge tone="brand">{name}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="min-h-0 flex-1 overflow-auto p-4">
            {selectedScenario ? (
              <pre className="text-xs leading-relaxed whitespace-pre text-text-primary">
                <code>{JSON.stringify(selectedScenario.messages, null, 2)}</code>
              </pre>
            ) : (
              <p className="text-sm text-text-secondary">화면으로 답한 메시지를 고르면 JSON이 보여요.</p>
            )}
          </div>

          <div className="flex flex-col gap-2 border-t border-border-default p-4">
            <h2 className="text-sm font-bold text-text-primary">
              화면에서 보낸 action (에이전트로 갈 메시지)
            </h2>
            {actionLogs.length === 0 ? (
              <p className="text-sm text-text-secondary">카드의 바로가기나 버튼을 눌러 보세요.</p>
            ) : (
              <ul className="flex max-h-40 flex-col gap-2 overflow-auto">
                {actionLogs.map((log) => (
                  <li key={log.id}>
                    <pre className="rounded-sm bg-bg-subtle p-2 text-xs whitespace-pre-wrap text-text-primary">
                      <code>
                        {JSON.stringify(
                          {
                            name: log.payload.name,
                            surfaceId: log.payload.surfaceId,
                            sourceComponentId: log.payload.sourceComponentId,
                            context: log.payload.context,
                          },
                          null,
                          2,
                        )}
                      </code>
                    </pre>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default A2uiPlaygroundPage;
