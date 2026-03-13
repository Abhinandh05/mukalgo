# Architecture Decision Records — MukalGo

This directory contains all Architecture Decision Records (ADRs) for the MukalGo project.

## What is an ADR?

An ADR documents a significant architectural decision made during the project — what was decided, why, and what alternatives were considered. ADRs are append-only and immutable once accepted.

## Rules

- **Every** change to tech stack, folder structure, third-party library adoption, or API/component patterns **must** produce a new ADR.
- Use the naming format: `NNNN-short-kebab-title.md` (e.g., `0004-add-framer-motion.md`).
- Update this README's index table after creating a new ADR.
- Never edit an accepted ADR — create a superseding ADR instead.

---

## ADR Index

| # | Title | Status | Date |
|---|-------|--------|------|
| [0001](./0001-project-setup.md) | Project Setup — Next.js + TypeScript + Tailwind | ✅ Accepted | 2026-02-27 |
| [0002](./0002-folder-structure.md) | src/ Folder Structure & Topology Rules | ✅ Accepted | 2026-02-27 |
| [0003](./0003-storybook-ui-tracking.md) | Storybook for UI Component Tracking | ✅ Accepted | 2026-02-27 |
| [0004](./0004-travel-domain-pivot.md) | Pivot to Travel Domain & Earth Palette | ✅ Accepted | 2026-02-27 |
| [0005](./0005-premium-tour-color-palette.md) | Premium Tour Package Color Palette | ✅ Accepted | 2026-03-07 |

---

## ADR Template

See [TEMPLATE.md](./TEMPLATE.md) for the standard ADR format.
