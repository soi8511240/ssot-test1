/// <reference types="vitest" />
import { defineConfig, type Plugin } from "vite";
import path from "path";
import { mkdir, readdir, readFile, writeFile } from "fs/promises";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import svgr from "vite-plugin-svgr";

/**
 * a2ui playground-claude용 dev 전용 브리지 (docs/a2ui.md 7장).
 * 페이지에서 받은 프롬프트를 inbox에 파일로 두고, Claude Code(/a2ui-agent 스킬)가 outbox에 쓴 A2UI JSON을 돌려줍니다.
 * 실제 API 연동이 아니라 파일을 사이에 둔 주고받기입니다. `npm run build` 결과물에는 들어가지 않습니다.
 */
function a2uiAgentBridge(): Plugin {
  const root = path.resolve(__dirname, "src/a2ui/agent");
  const inbox = path.join(root, "inbox");
  const outbox = path.join(root, "outbox");
  const idPattern = /^[0-9]{8}-[0-9]{6}-[0-9]{3}$/;

  const readJson = async (file: string) => {
    try {
      return JSON.parse(await readFile(file, "utf-8")) as Record<string, unknown>;
    } catch {
      return null;
    }
  };

  const createId = () => {
    const now = new Date();
    const pad = (value: number, size = 2) => String(value).padStart(size, "0");
    return `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}-${pad(now.getMilliseconds(), 3)}`;
  };

  return {
    name: "a2ui-agent-bridge",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/__a2ui-agent", async (req, res) => {
        const send = (status: number, body: unknown) => {
          res.statusCode = status;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(JSON.stringify(body));
        };
        const url = req.url ?? "/";

        try {
          // 프롬프트 받기 → inbox/{id}.json
          if (req.method === "POST" && url === "/prompts") {
            let raw = "";
            for await (const chunk of req) raw += chunk;
            const prompt = String((JSON.parse(raw || "{}") as { prompt?: unknown }).prompt ?? "").trim();
            if (!prompt) return send(400, { error: "prompt가 비어 있습니다." });
            const id = createId();
            await mkdir(inbox, { recursive: true });
            await writeFile(
              path.join(inbox, `${id}.json`),
              `${JSON.stringify({ id, prompt, createdAt: new Date().toISOString() }, null, 2)}\n`,
            );
            return send(201, { id });
          }

          // 응답 하나 → outbox/{id}.json (아직 없으면 404)
          const match = /^\/responses\/([^/?]+)$/.exec(url);
          if (req.method === "GET" && match) {
            if (!idPattern.test(match[1])) return send(400, { error: "잘못된 id" });
            const response = await readJson(path.join(outbox, `${match[1]}.json`));
            return response ? send(200, response) : send(404, { status: "pending" });
          }

          // 지난 주고받기 전체 (inbox 기준, 오래된 순)
          if (req.method === "GET" && url === "/history") {
            const files = (await readdir(inbox).catch(() => [] as string[]))
              .filter((name) => name.endsWith(".json"))
              .sort();
            const items = await Promise.all(
              files.map(async (name) => ({
                request: await readJson(path.join(inbox, name)),
                response: await readJson(path.join(outbox, name)),
              })),
            );
            return send(200, items.filter((item) => item.request));
          }

          send(404, { error: "없는 경로" });
        } catch (error) {
          send(500, { error: error instanceof Error ? error.message : String(error) });
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(() => {
  // When re-enabling the proxy below, also restore (and import `loadEnv`, take `{ mode }`):
  // const env = loadEnv(mode, process.cwd(), "");
  // const backendUrl = env.VITE_BACKEND_URL || "http://localhost:8080";

  return {
    // GitHub Pages 배포 시 워크플로에서 BASE_PATH=/ssot-test1/ 로 지정
    base: process.env.BASE_PATH ?? "/",
    plugins: [react(), svgr(), tailwindcss(), a2uiAgentBridge()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
    server: {
      // 에이전트가 주고받는 JSON 파일은 화면 코드가 아니므로 바뀌어도 다시 불러오지 않음
      watch: { ignored: ["**/src/a2ui/agent/inbox/**", "**/src/a2ui/agent/outbox/**"] },
    },
    // server: {
    //   proxy: {
    //     // Proxy /api requests to backend server when not using mock
    //     "/api": {
    //       target: backendUrl,
    //       changeOrigin: true,
    //       secure: false,
    //     },
    //   },
    // },
    test: {
      environment: "jsdom",
      setupFiles: "./vitest.setup.ts",
    },
  };
});
