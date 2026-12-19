import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
export default defineConfig(({ mode }) => {
  const target =
    loadEnv(mode, ".", "API_").API_TARGET || "http://127.0.0.1:8000";
  return {
    resolve: {
      alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    },
    plugins: [react()],
    server: { proxy: { "/api": target, "/static": target } },
  };
});
