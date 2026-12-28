import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";

/**
 * The version of Poddit for Atomic drives. The Atomic catalog pins the bytes
 * of each version, so raise this for every change after a release.
 */
const version = "0.1.0";
const fileName = `poddit-${version}.js`;

// Atomic loads an app as one file, with its styles in it.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  publicDir: false,
  define: { "process.env.NODE_ENV": '"production"' },
  build: {
    outDir: "atomic",
    emptyOutDir: false,
    lib: {
      entry: "src/atomic/view.tsx",
      formats: ["es"],
      fileName: () => fileName,
    },
    rollupOptions: {
      output: {
        banner:
          "/*! Poddit | AGPL-3.0 | source: https://github.com/pondersource/poddit */",
      },
    },
  },
});
