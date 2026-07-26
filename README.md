# ZTheme

**Beautiful by Default. Powerful by Design.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blueviolet.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)
[![npm](https://img.shields.io/npm/v/@zidniryi/ztheme?color=7c3aed)](https://www.npmjs.com/package/@zidniryi/ztheme)

ZTheme is a next-generation, open-source design system for modern web and desktop applications — more elegant than Bootstrap, more flexible than Material Design, more customizable than shadcn/ui.

> Elegant · Clean · Calm · Premium · Spacious · Confident · Soft · Refined · Intelligent · Modern

---

## What's in this repo

This is a monorepo (pnpm + Turborepo):

| Path | Description |
| --- | --- |
| [`packages/react`](./packages/react) | `@zidniryi/ztheme` — the component library. Radix UI primitives + Tailwind CSS + CVA. 28 accessible, themeable components. |
| [`apps/docs`](./apps/docs) | The documentation site (Next.js + MDX) with live, interactive component previews. |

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

Full guides (theming, dark mode, per-component API/props) live in the [docs site](./apps/docs).

## Design principles

1. **Simplicity First** — remove unnecessary complexity while remaining highly functional.
2. **Consistency Everywhere** — spacing, color, typography, animation, and interaction always feel unified.
3. **Beautiful Defaults** — attractive interfaces without extensive customization.
4. **Developer Happiness** — intuitive, composable, predictable, enjoyable APIs.
5. **Accessibility Built-In** — WCAG AA+ by default, powered by Radix UI primitives.
6. **Performance Matters** — lightweight, responsive, optimized for speed.

## Developing locally

```bash
git clone https://github.com/zidniryi/z-theme.git
cd z-theme
pnpm install
pnpm dev:docs     # docs site → http://localhost:3000
pnpm dev:react    # library in watch mode (dist/ rebuilds on change)
```

## Publishing a new version of `@zidniryi/ztheme`

```bash
cd packages/react
npm version patch   # or minor / major
pnpm build:react
npm publish --access public
git push --follow-tags
```

`packages/react/package.json` is already configured with the correct `exports`, `files`, `types`, and `publishConfig.access: "public"` fields for a scoped public package — no extra setup needed before publishing.

## Contributing

Contributions are very welcome — new components, bug fixes, accessibility improvements, docs, or just ideas.

1. Fork the repo and create a branch: `git checkout -b feat/my-component`.
2. Run `pnpm install` and `pnpm dev:docs` to develop against the live docs site.
3. Follow the existing component patterns (Radix primitive + Tailwind + CVA variants + design tokens — never hardcoded colors).
4. Open a pull request with a clear description of what changed and why.

See **[CONTRIBUTING.md](./CONTRIBUTING.md)** for the full guide, including how to add a brand-new component end-to-end (library + docs page).

Please be respectful and constructive in issues and PRs — this is a welcoming space for contributors of all experience levels.

## License

[MIT](./LICENSE) © zidniryi — free to use, modify, and distribute, including commercially.
