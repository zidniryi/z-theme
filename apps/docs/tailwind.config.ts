import type { Config } from "tailwindcss";
import ztheme from "@zidniryi/ztheme/tailwind.preset";

const config: Config = {
  darkMode: ["class"],
  presets: [ztheme],
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./registry/**/*.{ts,tsx}",
    "./node_modules/@zidniryi/ztheme/dist/**/*.{js,mjs}",
  ],
};

export default config;
