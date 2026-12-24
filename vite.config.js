import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // The names in .env start with REACT_APP_
  envPrefix: ["VITE_", "REACT_APP_"],
  // Auth0 sends the login back to this address, so the port stays 3000
  server: { port: 3000 },
  build: { outDir: "build" },
  test: { environment: "jsdom", setupFiles: "./src/tests/setup.js" },
  css: {
    preprocessorOptions: {
      less: {
        modifyVars: {
          "@primary-color": "#1DA57A",
          "@heading-color": "#808080",
          "@table-header-color": "#1DA57A",
        },
        javascriptEnabled: true,
      },
    },
  },
});
