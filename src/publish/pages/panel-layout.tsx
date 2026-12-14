import { useCallback, useEffect, useState } from "react";
import type { ActionPayload } from "@a2ui/web_core";

import { A2uiView } from "@/a2ui/A2uiView";
import { a2uiScenarios, type A2uiScenario } from "@/a2ui/mocks/scenarios";
import {
  CanvasHeader,
  ChatMessage,
  ConversationHeader,
  PanelControls,
  WorkItem,
} from "@/components/patterns";
import { AiMessage, EmptyState, Slider, Switch } from "@/components/ui";

/**
 * 3단 패널 레이아웃 + a2ui 샘플
 *
 * 기준은 왼쪽 패널을 뺀 영역 폭(A)으로 잡습니다(container query).
 * - Chat: 최대 800, 가운데 정렬. 공간이 줄면 Chat이 먼저 360까지 줄어듦
 * - Right: 800 고정. Chat만 줄어듦
 * - A < 1160(Chat 360 + Right 800): Chat 숨김, Right가 A 전체를 채움
 * - Right가 없으면 Chat은 360 아래로 줄지 않음(가로 스크롤)
 *
 * 챗봇에는 a2ui 브리핑 예제 하나만 띄우고, 그 안에서 누른 action을 오른쪽 패널로 보냅니다.
 */

const MIN_STAGE = 360;
const MAX_STAGE = 2400;

/** 목업 세션 목록 (왼쪽 패널) */
const SESSIONS = [
  { id: "s1", title: "오늘 브리핑", caption: "진행 중 · 12-14", status: "active" },
  { id: "s2", title: "김민수 · 건강보험 갱신", caption: "답변 대기 · 12-13", status: "warning" },
  { id: "s3", title: "이서연 · 종신보험 비교", caption: "완료 · 12-12", status: "success" },
  { id: "s4", title: "정다영 · 가입설계 추천", caption: "완료 · 12-10", status: "success" },
  { id: "s5", title: "박준호 · 자동차보험 갱신", caption: "완료 · 12-09", status: "success" },
] as const;

const scenarioById = Object.fromEntries(a2uiScenarios.map((s) => [s.id, s]));
const briefing = scenarioById.briefing;

/** 챗봇 action 이름 → 오른쪽에 띄울 목업 화면 (없으면 action 내용만 보여 줌) */
const ACTION_TO_SCENARIO: Record<string, string> = {
  openCustomer: "customer",
  draftMessage: "customer",
  openPlan: "planPick",
  resumeWork: "coverage",
  openClaim: "consultForm",
};

type RightContent = {
  /** 같은 action을 다시 눌러도 화면을 새로 그리도록 붙이는 번호 */
  key: number;
  payload: ActionPayload;
  scenario?: A2uiScenario;
};

/**
 * 요소와 그 요소의 현재 폭(px)을 반환합니다.
 * 요소가 나중에 생기거나(오른쪽 패널 열기) 다시 만들어져도 따라가도록 callback ref를 씁니다.
 */
function useWidth<T extends HTMLElement>() {
  const [el, setEl] = useState<T | null>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.round(entry.contentRect.width));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [el]);

  return [setEl, width] as const;
}

function PanelLayout() {
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [rightOpen, setRightOpen] = useState(false);
  const [stageWidth, setStageWidth] = useState(() =>
    Math.min(MAX_STAGE, Math.max(MIN_STAGE, window.innerWidth - 64)),
  );
  const [selectedSession, setSelectedSession] = useState<string>(SESSIONS[0].id);
  const [rightContent, setRightContent] = useState<RightContent | null>(null);

  const [leftRef, leftWidth] = useWidth<HTMLElement>();
  const [areaRef, areaWidth] = useWidth<HTMLDivElement>();
  const [chatRef, chatWidth] = useWidth<HTMLElement>();
  const [rightRef, rightWidth] = useWidth<HTMLElement>();

  const chatHidden = rightOpen && areaWidth > 0 && areaWidth < 1160;

  // 챗봇 화면에서 누른 action → 오른쪽 패널로 보냄
  const handleAction = useCallback((payload: ActionPayload) => {
    const scenarioId = ACTION_TO_SCENARIO[payload.name];
    setRightContent((prev) => ({
      key: (prev?.key ?? 0) + 1,
      payload,
      scenario: scenarioId ? scenarioById[scenarioId] : undefined,
    }));
    setRightOpen(true);
  }, []);

  return (
    <main className="grid gap-4 p-4">
      <section className="grid gap-3" aria-labelledby="panel-layout-title">
        <h1 id="panel-layout-title" className="text-xl font-bold">
          패널 레이아웃 + a2ui 샘플
        </h1>

        <div className="flex flex-wrap items-center gap-6">
          <label className="flex items-center gap-2" htmlFor="left-collapsed">
            <Switch id="left-collapsed" checked={leftCollapsed} onCheckedChange={setLeftCollapsed} />
            왼쪽 패널 접기
          </label>
          <label className="flex items-center gap-2" htmlFor="right-open">
            <Switch id="right-open" checked={rightOpen} onCheckedChange={setRightOpen} />
            오른쪽 패널 열기
          </label>
        </div>

        <div className="grid max-w-xl gap-2">
          <span className="text-sm">
            화면 폭 <strong>{stageWidth}px</strong> · 왼쪽 제외 영역(A) <strong>{areaWidth}px</strong> · Left{" "}
            {leftWidth}px · Chat {chatHidden ? 0 : chatWidth}px · Right {rightOpen ? rightWidth : 0}px
          </span>
          <Slider
            min={MIN_STAGE}
            max={MAX_STAGE}
            step={10}
            value={[stageWidth]}
            onValueChange={([value]) => setStageWidth(value)}
            thumbLabels={["화면 폭"]}
          />
        </div>
      </section>

      {/* 화면(뷰포트) 흉내: 폭은 슬라이더 값, 넘치면 가로 스크롤 */}
      <div className="overflow-x-auto rounded-lg border border-border-strong">
        <div className="flex h-[75vh] min-h-[560px]" style={{ width: stageWidth }}>
          {/* ── 왼쪽: 세션 목록 ── */}
          <aside
            ref={leftRef}
            className="flex shrink-0 flex-col overflow-hidden border-r border-border-strong bg-bg-subtle transition-[width] duration-300"
            style={{ width: leftCollapsed ? 100 : 400 }}
            aria-label="세션 목록"
          >
            <h2 className="px-4 pt-4 pb-2 text-sm font-bold text-text-secondary">
              {leftCollapsed ? `세션 ${SESSIONS.length}` : "대화 세션"}
            </h2>
            {leftCollapsed ? null : (
              <ul className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-2 pb-4">
                {SESSIONS.map((session) => (
                  <li key={session.id}>
                    <WorkItem
                      title={session.title}
                      caption={session.caption}
                      status={session.status}
                      selected={selectedSession === session.id}
                      onClick={() => setSelectedSession(session.id)}
                    />
                  </li>
                ))}
              </ul>
            )}
          </aside>

          {/* A 영역: 이 폭으로 Chat·Right 배치를 정함 */}
          <div ref={areaRef} className="@container min-w-0 flex-1 overflow-x-auto bg-bg-neutral">
            <div
              className={
                rightOpen
                  ? "grid h-full grid-cols-[minmax(360px,1fr)_800px] overflow-hidden @max-[1160px]:grid-cols-1"
                  : "grid h-full min-w-[360px] grid-cols-1"
              }
            >
              {/* ── 가운데: 챗봇 ── */}
              <section
                className={`min-h-0 min-w-0 ${rightOpen ? "@max-[1160px]:hidden" : ""}`}
                aria-label="챗봇"
              >
                <div
                  ref={chatRef}
                  className="mx-auto flex h-full max-w-[800px] flex-col border-x border-border-strong bg-bg-canvas"
                >
                  <ConversationHeader title="AI 영업 비서" badge="a2ui" />
                  <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto p-6" role="log">
                    <ChatMessage text={briefing.prompt} />
                    <article aria-label="AI 답변" className="flex flex-col gap-4">
                      <AiMessage variant="body">{briefing.reply}</AiMessage>
                      <A2uiView messages={briefing.messages} onAction={handleAction} />
                    </article>
                  </div>
                </div>
              </section>

              {/* ── 오른쪽: 챗봇에서 고른 항목 ── */}
              {rightOpen ? (
                <aside
                  ref={rightRef}
                  className="flex min-h-0 min-w-0 flex-col border-l border-border-strong bg-bg-canvas"
                  aria-label="상세 패널"
                >
                  <CanvasHeader
                    title={rightContent?.scenario?.prompt ?? rightContent?.payload.name ?? "상세"}
                    badge={rightContent ? rightContent.payload.name : undefined}
                    actions={<PanelControls closeLabel="상세 패널 닫기" onClose={() => setRightOpen(false)} />}
                  />
                  <div className="min-h-0 flex-1 overflow-y-auto p-6">
                    {!rightContent ? (
                      <EmptyState
                        icon={null}
                        title="챗봇에서 항목을 고르면 여기에 열려요"
                        description="브리핑의 바로가기·업무 카드·추천 버튼을 눌러 보세요."
                      />
                    ) : rightContent.scenario ? (
                      <div className="flex flex-col gap-4">
                        <AiMessage variant="body">{rightContent.scenario.reply}</AiMessage>
                        <A2uiView key={rightContent.key} messages={rightContent.scenario.messages} />
                      </div>
                    ) : (
                      <div className="flex flex-col gap-3">
                        <AiMessage variant="caption">
                          이 action에 연결한 목업 화면이 없어요. 에이전트로 가는 내용만 보여 드려요.
                        </AiMessage>
                        <pre className="rounded-sm bg-bg-subtle p-3 text-xs whitespace-pre-wrap text-text-primary">
                          <code>
                            {JSON.stringify(
                              { name: rightContent.payload.name, context: rightContent.payload.context },
                              null,
                              2,
                            )}
                          </code>
                        </pre>
                      </div>
                    )}
                  </div>
                </aside>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default PanelLayout;
