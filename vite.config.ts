/// <reference types="vitest" />
import { defineConfig } from "vite";
import path from "path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import svgr from "vite-plugin-svgr";

// https://vite.dev/config/
export default defineConfig(() => {
  // When re-enabling the proxy below, also restore (and import `loadEnv`, take `{ mode }`):
  // const env = loadEnv(mode, process.cwd(), "");
  // const backendUrl = env.VITE_BACKEND_URL || "http://localhost:8080";

  return {
    // GitHub Pages 배포 시 워크플로에서 BASE_PATH=/ssot-test1/ 로 지정
    base: process.env.BASE_PATH ?? "/",
    plugins: [react(), svgr(), tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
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
