# Contributing to ZTheme

Thanks for your interest in improving ZTheme! This project follows a simple, low-friction workflow.

## Setup

```bash
pnpm install
pnpm dev:docs
```

## Project structure

- `packages/react` — the component library. Each component lives in its own file under `src/components`, is built on a Radix UI primitive where one exists, and is styled with Tailwind CSS via `class-variance-authority` (CVA) variants.
- `apps/docs` — the documentation site. Component docs live under `app/docs/components/**`, each pairing an MDX description with a live `<ComponentPreview />`.

## Adding a component

1. Create `packages/react/src/components/my-component.tsx`.
2. Export it from `packages/react/src/index.ts`.
3. Add a preview entry to `apps/docs/registry/index.tsx`.
4. Add a doc page at `apps/docs/app/docs/components/my-component/page.mdx`.
5. Run `pnpm build:react` and `pnpm dev:docs` to verify.

## Design guidelines

Keep new components consistent with ZTheme's visual language: generous spacing, soft rounded corners (`--radius`), refined shadows (`--shadow-*` tokens), smooth transitions, and full dark-mode support via CSS variables in `src/styles/tokens.css`. Never hardcode colors — always reference a token.

## Commit style

Use short, imperative commit messages (`Add Pagination component`, `Fix Tooltip offset in dark mode`).

## Code of conduct

Be respectful and constructive. This is a welcoming space for contributors of all experience levels.
