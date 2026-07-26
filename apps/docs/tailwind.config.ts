import type { Config } from "tailwindcss";
import ztheme from "@ztheme/react/tailwind.preset";

const config: Config = {
  darkMode: ["class"],
  presets: [ztheme],
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./registry/**/*.{ts,tsx}",
    "./node_modules/@ztheme/react/dist/**/*.{js,mjs}",
  ],
};

export default config;
