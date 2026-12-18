/**
 * outbox에 쓴 A2UI 응답 JSON을 카탈로그로 읽어 보는 검사 (docs/a2ui.md 7장).
 * 실행: npx vite-node src/a2ui/agent/validate.ts   (파일 이름을 주면 그 파일만)
 * 페이지에서는 쓰지 않고, /a2ui-agent 스킬이 응답을 쓴 뒤 실행합니다.
 */
import { MessageProcessor } from "@a2ui/web_core";

import { a2uiCatalog } from "../catalog";

const outboxFiles = import.meta.glob<Record<string, unknown>>("./outbox/*.json", {
  eager: true,
  import: "default",
});

const only = (globalThis as { process?: { argv?: string[] } }).process?.argv?.slice(2) ?? [];
const failures: string[] = [];
let checked = 0;

for (const [file, response] of Object.entries(outboxFiles)) {
  const name = file.replace("./outbox/", "");
  if (only.length > 0 && !only.some((arg) => arg.endsWith(name) || name.startsWith(arg))) continue;
  checked += 1;

  const problems: string[] = [];
  if (`${response.id}.json` !== name) problems.push(`id(${String(response.id)})가 파일 이름과 다름`);
  if (typeof response.prompt !== "string") problems.push("prompt 없음");
  if (typeof response.reply !== "string") problems.push("reply 없음");
  const analysis = response.analysis as { intent?: unknown } | undefined;
  if (typeof analysis?.intent !== "string") problems.push("analysis.intent 없음");
  const backendData = response.backendData as { endpoint?: unknown; response?: unknown } | undefined;
  if (typeof backendData?.endpoint !== "string") problems.push("backendData.endpoint 없음");
  if (backendData?.response === undefined) problems.push("backendData.response 없음");
  const messages = response.messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    problems.push("messages 배열 없음");
  } else {
    try {
      const processor = new MessageProcessor([a2uiCatalog]);
      processor.processMessages(messages as Parameters<MessageProcessor["processMessages"]>[0]);
      if (processor.model.surfacesMap.size === 0) problems.push("만들어진 surface 없음");
      // 컴포넌트마다 카탈로그 Zod 스키마로 속성 검사 (스키마는 id·component를 뺀 속성만 받음)
      for (const message of messages as { updateComponents?: { components?: Record<string, unknown>[] } }[]) {
        for (const item of message.updateComponents?.components ?? []) {
          const { id, component, ...props } = item;
          const api = a2uiCatalog.components.get(String(component));
          if (!api) {
            problems.push(`${String(id)}: 카탈로그에 없는 컴포넌트 ${String(component)}`);
            continue;
          }
          const result = api.schema.safeParse(props);
          if (!result.success) {
            const issues = result.error.issues.map((issue) => `${issue.path.join(".") || "(속성)"} ${issue.message}`);
            problems.push(`${String(id)}(${String(component)}): ${issues.join(" / ")}`);
          }
        }
      }
    } catch (error) {
      problems.push(error instanceof Error ? error.message : String(error));
    }
  }

  if (problems.length > 0) failures.push(`✗ ${name}\n  - ${problems.join("\n  - ")}`);
}

if (failures.length > 0) {
  throw new Error(`A2UI 응답 검사 실패 (${failures.length}/${checked})\n${failures.join("\n")}`);
}
console.info(`A2UI 응답 검사 통과: ${checked}개`);
