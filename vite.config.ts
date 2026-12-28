import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// The browser tests replace rs.js, see acceptance/rs-stub/README.md.
const stub = fileURLToPath(
  new URL("./acceptance/rs-stub/index.mjs", import.meta.url),
);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  ...(process.env.RS_STUB && {
    resolve: { alias: [{ find: /^remotestoragejs$/, replacement: stub }] },
    // Vite can run with and without the stand-in at the same time.
    cacheDir: "node_modules/.vite-rs-stub",
  }),
});
