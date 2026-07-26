import { defineConfig } from "tsup";
import { cp } from "node:fs/promises";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    "tailwind.preset": "src/tailwind-preset.ts",
  },
  format: ["esm", "cjs"],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  minify: false,
  external: ["react", "react-dom"],
  async onSuccess() {
    await cp("src/styles/globals.css", "dist/styles.css");
    await cp("src/styles/tokens.css", "dist/tokens.css");
  },
});
