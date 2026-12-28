// A Solid server with one empty Pod. It keeps the Pod as files, so the tests
// can write and read them like another app would.
import { spawn } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { account, folder } from "./solid-account.mjs";

rmSync(folder, { recursive: true, force: true });
mkdirSync(folder, { recursive: true });
writeFileSync(
  `${folder}/seed.json`,
  JSON.stringify([{ ...account, pods: [{ name: "poddit" }] }]),
);
const server = spawn(
  "npx",
  [
    "community-solid-server",
    "--config=@css:config/file.json",
    "--port=8112",
    "--loggingLevel=warn",
    `--rootFilePath=${folder}/data`,
    `--seedConfig=${folder}/seed.json`,
  ],
  { stdio: "inherit" },
);
process.on("SIGTERM", () => server.kill());
server.on("exit", (code) => process.exit(code ?? 0));
