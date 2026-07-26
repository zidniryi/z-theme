# @zidniryi/ztheme

**Beautiful by Default. Powerful by Design.**

[![npm](https://img.shields.io/npm/v/@zidniryi/ztheme?color=7c3aed)](https://www.npmjs.com/package/@zidniryi/ztheme)
[![License: MIT](https://img.shields.io/badge/License-MIT-blueviolet.svg)](https://github.com/zidniryi/z-theme/blob/main/LICENSE)

A premium, accessible React component library — Radix UI primitives + Tailwind CSS + CVA. 28 accessible, themeable components, elegant by default.

> Elegant · Clean · Calm · Premium · Spacious · Confident · Soft · Refined · Intelligent · Modern

## Installation

```bash
npm install @zidniryi/ztheme
# or
pnpm add @zidniryi/ztheme
# or
yarn add @zidniryi/ztheme
```

**1. Add the ZTheme Tailwind preset** in `tailwind.config.ts`:

```ts
import type { Config } from "tailwindcss";
import ztheme from "@zidniryi/ztheme/tailwind.preset";

export default {
  presets: [ztheme],
  content: [
    "./app/**/*.{ts,tsx}",
    "./node_modules/@zidniryi/ztheme/dist/**/*.{js,mjs}",
  ],
} satisfies Config;
```

**2. Import the base styles** once, near the root of your app:

```ts
import "@zidniryi/ztheme/styles.css";
```

**3. Use a component:**

```tsx
import { Button } from "@zidniryi/ztheme";

export function Example() {
  return <Button variant="gradient">Get started</Button>;
}
```

Dark mode is class-based — add `class="dark"` to `<html>` (or toggle it with your theme switcher) to activate ZTheme's dark palette.

## Documentation

Full guides (theming, dark mode, per-component API/props, live previews) live at the [ZTheme docs site](https://github.com/zidniryi/z-theme/tree/main/apps/docs) and the [project README](https://github.com/zidniryi/z-theme#readme).

## Design principles

1. **Simplicity First** — remove unnecessary complexity while remaining highly functional.
2. **Consistency Everywhere** — spacing, color, typography, animation, and interaction always feel unified.
3. **Beautiful Defaults** — attractive interfaces without extensive customization.
4. **Developer Happiness** — intuitive, composable, predictable, enjoyable APIs.
5. **Accessibility Built-In** — WCAG AA+ by default, powered by Radix UI primitives.
6. **Performance Matters** — lightweight, responsive, optimized for speed.

## License

[MIT](https://github.com/zidniryi/z-theme/blob/main/LICENSE) © zidniryi — free to use, modify, and distribute, including commercially.
