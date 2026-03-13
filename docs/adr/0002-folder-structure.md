# ADR 0002 — src/ Folder Structure & Topology Rules

- **Date**: 2026-02-27
- **Status**: ✅ Accepted
- **Deciders**: MukalGo Engineering Team

## Context

A clear and enforced folder topology prevents architectural drift as the project grows and new contributors join. We need a structure that separates concerns cleanly and is easy to navigate.

## Decision

All source code lives inside `src/` with the following strict topology:

```
src/
├── app/           → Next.js App Router pages & layouts only
├── components/    → Reusable, presentational UI components
├── constants/     → Static data (services, pricing, timeline)
└── styles/        → globals.css with CSS design tokens only
```

Enforced rules (also documented in `.cursor/rules/project.mdc`):
1. No component file may exceed **100 lines**.
2. Data never lives inside page files — always in `src/constants/`.
3. Dependency direction: `app → components → constants` (never reverse).
4. No inline styles — Tailwind utility classes only.

## Rationale

- Keeping data in `constants/` makes it trivial to update content without touching component logic.
- The 100-line cap forces single-responsibility components which are easier to test and story in Storybook.
- The one-way dependency rule prevents circular imports.

## Alternatives Considered

| Option | Pros | Cons |
|--------|------|------|
| Feature-based folders | Groups related files | Over-engineered for a small static site |
| Flat `components/` + no constants | Simple | No separation of data and UI |

## Consequences

- New developers must read this ADR before adding files.
- Any structural change (new top-level folder, new convention) requires a superseding ADR.

## References

- `.cursor/rules/project.mdc` — machine-readable enforcement of these rules
