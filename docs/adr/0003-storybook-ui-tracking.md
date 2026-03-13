# ADR 0003 — Storybook for UI Component Tracking

- **Date**: 2026-02-27
- **Status**: ✅ Accepted
- **Deciders**: MukalGo Engineering Team

## Context

As the project's component library grows, we need a way to:
- Document component variants and props visually
- Catch visual regressions early
- Keep a living record of the design system (fonts, colors, spacing)

## Decision

Use **Storybook** (`@storybook/nextjs`) as the component documentation and visual testing platform.

Rules:
1. Every component in `src/components/` **must** have a sibling `ComponentName.stories.tsx`.
2. When a **new font** is adopted, the `.storybook/preview.ts` decorator must be updated to import it.
3. When a **design token changes** in `globals.css`, the affected component's story must be updated to reflect the new visual.
4. Stories run via `npm run storybook` on port 6006.

## Rationale

- Storybook's `@storybook/nextjs` framework natively supports Next.js fonts, routing, and CSS.
- Stories serve as the single source of truth for how components look in isolation.
- Mandatory stories enforce documentation discipline from day one.

## Alternatives Considered

| Option | Pros | Cons |
|--------|------|------|
| No component docs | Zero overhead | Components drift without visibility |
| Chromatic snapshots only | Automated | Still requires Storybook as the base |
| Styleguidist | Simpler setup | React-only, less ecosystem support |

## Consequences

- Storybook adds ~200MB of dev dependencies.
- `npm run storybook` must be run and verified before any UI PR is merged.
- Adding a UI component without a story is a rule violation flagged by `.cursor/rules/project.mdc`.

## References

- [Storybook for Next.js](https://storybook.js.org/docs/get-started/frameworks/nextjs)
- `.cursor/rules/project.mdc` — Rule 4 (Font & Style Change Policy) and Rule 8 (Storybook)
