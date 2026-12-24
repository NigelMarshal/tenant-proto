import { loadEnv } from "vite";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command, mode }) => {
  // The news key has no REACT_APP_ in its name, so it never lands in the built site
  const newsKey = loadEnv(
    mode,
    import.meta.dirname,
    "RAPIDAPI_"
  ).RAPIDAPI_NEWS_KEY;
  const hasLiveNews = command === "serve" && Boolean(newsKey);

  return {
    plugins: [react()],
    // The Auth0 names in .env start with REACT_APP_
    envPrefix: ["VITE_", "REACT_APP_"],
    define: { "import.meta.env.LIVE_NEWS": JSON.stringify(hasLiveNews) },
    server: {
      // Auth0 sends the login back to this address, so the port stays 3000
      port: 3000,
      strictPort: true,
      // The local server adds the key and asks for the news, not the browser
      proxy: hasLiveNews
        ? {
            "/api/news": {
              target: "https://free-news.p.rapidapi.com",
              changeOrigin: true,
              rewrite: (path) => path.replace("/api/news", "/v1/search"),
              headers: {
                "X-RapidAPI-Host": "free-news.p.rapidapi.com",
                "X-RapidAPI-Key": newsKey,
              },
            },
          }
        : undefined,
    },
    build: { outDir: "build" },
    test: { environment: "jsdom", setupFiles: "./src/tests/setup.js" },
    css: {
      preprocessorOptions: {
        less: {
          modifyVars: {
            // Dark enough to read: at least 4.5:1 on the grey page
            "@primary-color": "#157C5C",
            "@primary-1": "#E8F7F1",
            "@info-color": "#1890FF",
            "@heading-color": "#6B6B6B",
            "@table-header-color": "#157C5C",
            "@text-color-secondary": "fade(#000, 58%)",
            "@success-color": "#2F7D11",
            "@warning-color": "#A35F00",
          },
          javascriptEnabled: true,
        },
      },
    },
  };
});
