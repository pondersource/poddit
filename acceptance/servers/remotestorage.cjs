const Armadietto = require("armadietto");
const { mkdtempSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");

new Armadietto({
  store: new Armadietto.FileTree({
    path: mkdtempSync(join(tmpdir(), "poddit-remotestorage-")),
  }),
  http: { host: "localhost", port: 8111 },
  https: {},
  allow: { signup: true },
  logging: { stdout: ["error"], log_files: [] },
}).boot();
