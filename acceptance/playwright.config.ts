import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: ".",
  timeout: 60_000,
  use: {
    actionTimeout: 10_000,
    baseURL: "http://localhost:8110",
    locale: "en-US",
    trace: "retain-on-failure",
  },
  webServer: [
    {
      command: "npm run dev -- --port 8110 --strictPort",
      cwd: "..",
      url: "http://localhost:8110",
    },
    { command: "node servers/remotestorage.cjs", url: "http://localhost:8111" },
    {
      command: "node servers/solid.mjs",
      url: "http://localhost:8112/poddit/",
      timeout: 120_000,
      gracefulShutdown: { signal: "SIGTERM", timeout: 5_000 },
    },
  ],
});
