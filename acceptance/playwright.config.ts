import { defineConfig } from "@playwright/test";

const stubSpec = "bookmarks.spec.ts";

export default defineConfig({
  testDir: ".",
  timeout: 60_000,
  use: {
    actionTimeout: 10_000,
    locale: "en-US",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "stub",
      testMatch: stubSpec,
      use: {
        baseURL: "http://localhost:8320",
        serviceWorkers: "block",
        // No test reaches a host outside this machine.
        launchOptions: {
          args: ["--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost"],
        },
      },
    },
    {
      name: "real storage",
      testIgnore: stubSpec,
      use: { baseURL: "http://localhost:8110" },
    },
  ],
  webServer: [
    {
      command: "npm run dev -- --port 8110 --strictPort",
      cwd: "..",
      url: "http://localhost:8110",
    },
    {
      // RS_STUB replaces rs.js with rs-stub/, see vite.config.ts.
      command: "npm run dev -- --port 8320 --strictPort",
      cwd: "..",
      env: { RS_STUB: "1" },
      url: "http://localhost:8320",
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
