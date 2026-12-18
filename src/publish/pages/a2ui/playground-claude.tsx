import { useCallback, useEffect, useRef, useState } from "react";
import type { ActionPayload } from "@a2ui/web_core";

import { A2uiView } from "@/a2ui/A2uiView";
import { a2uiScenarios, getScenarioComponents, type A2uiScenario } from "@/a2ui/mocks/scenarios";
import {
  ChatMessage,
  Composer,
  ConversationHeader,
  InfoRow,
  QuickPrompt,
} from "@/components/patterns";
import {
  AiMessage,
  Badge,
  ConditionChip,
  LinkButton,
  LoadingIndicator,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui";

/**
 * a2ui 플레이그라운드 (Claude 에이전트). docs/a2ui.md 7장
 * 프롬프트(페이지 입력 또는 Claude Code 채팅)를 inbox 파일로 두고, Claude Code가 /a2ui-agent 스킬로
 * ① 프롬프트 분석 ② 백엔드가 줄 법한 데이터 ③ A2UI 화면 JSON을 outbox에 쓰면 받아 그립니다.
 * 가능성을 보는 샘플이며 실제 연동 구조가 아닙니다.
 */
const BRIDGE = "/__a2ui-agent";
const POLL_MS = 1500;

type Analysis = {
  /** 사용자가 원하는 것 한 문장 */
  intent: string;
  /** 대상 (고객·상품·기간 등) */
  target?: string;
  /** 프롬프트에서 읽은 조건 */
  conditions?: { label: string; value: string }[];
  /** 왜 이 화면 구성으로 답했는지 */
  approach?: string;
};

type BackendData = {
  /** 이 데이터를 줄 법한 API (예: GET /api/contracts/summary?month=2026-12) */
  endpoint: string;
  request?: unknown;
  /** 백엔드가 돌려줄 법한 응답. A2UI updateDataModel의 value로 들어감 */
  response: unknown;
};

type AgentResponse = A2uiScenario & {
  generatedBy?: string;
  analysis?: Analysis;
  backendData?: BackendData;
};

type HistoryItem = {
  request: { id: string; prompt: string } | null;
  response: AgentResponse | null;
};

type ActionLog = { id: number; payload: ActionPayload };

const BRIDGE_ERROR = "dev 서버(npm run dev)에서만 동작해요. 배포된 화면에는 에이전트 브리지가 없어요.";

const toJson = (value: unknown) => JSON.stringify(value, null, 2);

function A2uiPlaygroundClaudePage() {
  const nextLogId = useRef(0);
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [selectedId, setSelectedId] = useState<string>();
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [bridgeError, setBridgeError] = useState<string>();
  const [actionLogs, setActionLogs] = useState<ActionLog[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // inbox·outbox를 계속 확인 (페이지에서 보낸 것 + 채팅에서 Claude가 직접 만든 것 모두)
  useEffect(() => {
    let ignore = false;
    let lastKey = "";
    const load = async () => {
      try {
        const res = await fetch(`${BRIDGE}/history`);
        if (!res.ok) throw new Error(String(res.status));
        const next = (await res.json()) as HistoryItem[];
        if (ignore) return;
        const key = next.map((item) => `${item.request?.id}:${item.response ? 1 : 0}`).join(",");
        if (key === lastKey) return;
        lastKey = key;
        setItems(next);
        setBridgeError(undefined);
        // 새 답이 오면 그 답을 오른쪽에 보여 줌
        const lastDone = [...next].reverse().find((item) => item.request && item.response);
        setSelectedId(lastDone?.request?.id);
      } catch {
        if (ignore) return;
        window.clearInterval(timer);
        setBridgeError(BRIDGE_ERROR);
      }
    };
    const timer = window.setInterval(load, POLL_MS);
    void load();
    return () => {
      ignore = true;
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ block: "end" });
  }, [items]);

  async function ask(text: string) {
    const prompt = text.trim();
    if (!prompt || sending) return;
    setSending(true);
    try {
      const res = await fetch(`${BRIDGE}/prompts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const { id } = (await res.json()) as { id: string };
      setItems((prev) => [...prev, { request: { id, prompt }, response: null }]);
      setDraft("");
      setBridgeError(undefined);
    } catch {
      setBridgeError(BRIDGE_ERROR);
    } finally {
      setSending(false);
    }
  }

  const handleAction = useCallback((payload: ActionPayload) => {
    setActionLogs((prev) => [{ id: ++nextLogId.current, payload }, ...prev].slice(0, 5));
  }, []);

  const selectedResponse = items.find((item) => item.request?.id === selectedId)?.response ?? undefined;
  const pendingCount = items.filter((item) => item.request && !item.response).length;

  return (
    // 높이: 템플릿 header(49)·footer(49)·본문 위아래 여백(40)을 뺀 화면 높이. 좁은 폭에서는 두 칸을 세로로 쌓음
    <div className="flex flex-col">
      <h1 className="sr-only">a2ui 플레이그라운드 (Claude 에이전트)</h1>
      <div className="grid grid-cols-1 gap-4 lg:h-[calc(100dvh-138px)] lg:min-h-[560px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {/* ── 챗봇 ── */}
        <section
          aria-label="챗봇"
          className="flex h-[640px] min-h-0 flex-col overflow-hidden rounded-lg border border-border-default bg-bg-canvas lg:h-auto"
        >
          <ConversationHeader title="AI 영업 비서" badge="Claude 에이전트" />

          <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto p-6" aria-live="polite">
            {items.length === 0 ? (
              <AiMessage variant="body">
                Claude Code 채팅에 프롬프트를 주거나 여기 입력창으로 보내면, Claude가 프롬프트를 분석해 백엔드
                데이터와 A2UI 화면을 만들어 보내요.
              </AiMessage>
            ) : null}
            {items.map(({ request, response }) =>
              request ? (
                <div key={request.id} className="flex flex-col gap-6">
                  <ChatMessage text={request.prompt} />
                  {response ? (
                    <article aria-label="AI 답변" className="flex flex-col gap-4">
                      <AiMessage variant="body">{response.reply}</AiMessage>
                      <A2uiView messages={response.messages} onAction={handleAction} />
                      <div className="flex justify-end">
                        <LinkButton
                          onClick={() => setSelectedId(request.id)}
                          aria-pressed={selectedId === request.id}
                        >
                          {selectedId === request.id ? "결과 보는 중" : "이 답변 결과 보기"}
                        </LinkButton>
                      </div>
                    </article>
                  ) : (
                    <article aria-label="AI 답변 대기" className="flex flex-col gap-2">
                      <LoadingIndicator label="Claude가 화면을 만드는 중" size="sm" />
                      <p className="text-xs text-text-secondary">
                        요청 {request.id} · Claude Code에서 "inbox 처리해줘"라고 하면 답이 와요.
                      </p>
                    </article>
                  )}
                </div>
              ) : null,
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="flex flex-col gap-4 border-t border-border-default p-4">
            {bridgeError ? (
              <p role="alert" className="text-sm text-status-danger-text">
                {bridgeError}
              </p>
            ) : null}
            <div className="flex flex-wrap gap-2" aria-label="예시 질문">
              {a2uiScenarios.map((scenario) => (
                <QuickPrompt key={scenario.id} onClick={() => ask(scenario.prompt)}>
                  {scenario.prompt}
                </QuickPrompt>
              ))}
            </div>
            <Composer
              label="프롬프트 입력"
              placeholder="예: 이번 달 신규 계약 현황 보여줘"
              value={draft}
              onValueChange={setDraft}
              onSubmit={ask}
              disabled={sending}
            />
          </div>
        </section>

        {/* ── 에이전트 결과: 분석 · 백엔드 데이터 · A2UI 화면 JSON ── */}
        <section
          aria-labelledby="a2ui-claude-json-title"
          className="flex h-[640px] min-h-0 flex-col overflow-hidden rounded-lg border border-border-default bg-bg-canvas lg:h-auto"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-default p-4">
            <h2 id="a2ui-claude-json-title" className="text-base font-bold text-text-primary">
              Claude 에이전트 결과
            </h2>
            <div className="flex flex-wrap gap-2">
              {pendingCount > 0 ? <Badge tone="warning">대기 {pendingCount}건</Badge> : null}
              {selectedResponse ? <Badge>{selectedResponse.id}</Badge> : null}
            </div>
          </div>

          {selectedResponse ? (
            <Tabs defaultValue="analysis" size="sm" variant="line" className="min-h-0 flex-1 gap-4 p-4">
              <TabsList>
                <TabsTrigger value="analysis">① 프롬프트 분석</TabsTrigger>
                <TabsTrigger value="backend">② 백엔드 데이터</TabsTrigger>
                <TabsTrigger value="a2ui">③ A2UI 화면 JSON</TabsTrigger>
              </TabsList>

              <TabsContent value="analysis" className="min-h-0 flex-1 overflow-auto">
                {selectedResponse.analysis ? (
                  <div className="flex flex-col gap-4">
                    <InfoRow label="의도" value={selectedResponse.analysis.intent} />
                    {selectedResponse.analysis.target ? (
                      <InfoRow label="대상" value={selectedResponse.analysis.target} />
                    ) : null}
                    {selectedResponse.analysis.conditions?.length ? (
                      <ul className="flex flex-wrap gap-2" aria-label="읽은 조건">
                        {selectedResponse.analysis.conditions.map((condition) => (
                          <li key={condition.label}>
                            <ConditionChip label={condition.label} value={condition.value} />
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {selectedResponse.analysis.approach ? (
                      <AiMessage variant="body">{selectedResponse.analysis.approach}</AiMessage>
                    ) : null}
                    <div className="flex flex-col gap-2">
                      <p className="text-sm text-text-secondary">이 화면에 쓰인 컴포넌트</p>
                      <ul className="flex flex-wrap gap-2" aria-label="이 화면에 쓰인 컴포넌트">
                        {getScenarioComponents(selectedResponse).map((name) => (
                          <li key={name}>
                            <Badge tone="brand">{name}</Badge>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-text-secondary">이 답변에는 분석이 없어요.</p>
                )}
              </TabsContent>

              <TabsContent value="backend" className="min-h-0 flex-1 overflow-auto">
                {selectedResponse.backendData ? (
                  <div className="flex flex-col gap-4">
                    <InfoRow label="API" value={selectedResponse.backendData.endpoint} />
                    {selectedResponse.backendData.request !== undefined ? (
                      <pre className="rounded-sm bg-bg-subtle p-2 text-xs whitespace-pre text-text-primary">
                        <code>{toJson(selectedResponse.backendData.request)}</code>
                      </pre>
                    ) : null}
                    <pre className="text-xs leading-relaxed whitespace-pre text-text-primary">
                      <code>{toJson(selectedResponse.backendData.response)}</code>
                    </pre>
                  </div>
                ) : (
                  <p className="text-sm text-text-secondary">이 답변에는 백엔드 데이터가 없어요.</p>
                )}
              </TabsContent>

              <TabsContent value="a2ui" className="min-h-0 flex-1 overflow-auto">
                <div className="flex flex-col gap-2">
                  <p className="text-sm text-text-secondary">
                    파일: src/a2ui/agent/outbox/{selectedResponse.id}.json
                  </p>
                  <pre className="text-xs leading-relaxed whitespace-pre text-text-primary">
                    <code>{toJson(selectedResponse.messages)}</code>
                  </pre>
                </div>
              </TabsContent>
            </Tabs>
          ) : (
            <p className="min-h-0 flex-1 p-4 text-sm text-text-secondary">
              화면으로 답한 메시지를 고르면 분석·백엔드 데이터·화면 JSON이 보여요.
            </p>
          )}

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

export default A2uiPlaygroundClaudePage;
