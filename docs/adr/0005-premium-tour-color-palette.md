# ADR 0005 — Premium Tour Package Color Palette

- **Date**: 2026-03-07
- **Status**: Accepted
- **Deciders**: MukalGo product team

## Context

The initial color palette (`#2d3730` forest green, `#e2dfd2` sand, `#8d9a78` olive) was chosen as an earthy nature scheme. In practice the site rendered too dark and muted — looking more like a tech startup or dark-mode dashboard than a **premium Kerala tour operator**. The body was also being overridden with `bg-[#0f172a]` (dark navy) which clashed with all design tokens.

## Decision

Adopt a warm **ivory + champagne gold + deep teal** palette:

| Token | Value | Role |
|---|---|---|
| `--color-primary` | `#0f5c55` | Deep Teal — brand, buttons, headings |
| `--color-secondary` | `#f9f3e3` | Ivory / Cream — alternating section backgrounds |
| `--color-accent` | `#c9a84c` | Champagne Gold — tags, hover borders, icons |
| `--color-bg` | `#fffef9` | Warm White — page background |
| `--color-fg` | `#1a2e2c` | Dark Teal-Black — body text |
| `--color-muted` | `#637a77` | Muted Teal-Gray — secondary text |

## Rationale

- **Deep teal** is strongly associated with Kerala's backwaters and lush landscapes while feeling premium and trustworthy.
- **Champagne gold** signals luxury and is commonly used by high-end travel brands (Taj Hotels, Oberoi, etc.).
- **Ivory** backgrounds feel warmer and more welcoming than cold white.
- The combination avoids the "dark tech site" look while staying far from generic bright-blue travel clichés.

## Alternatives Considered

| Option | Pros | Cons |
|--------|------|------|
| Keep forest green (`#2d3730`) | Already in codebase | Too dark, doesn't evoke premium feeling |
| Royal blue / coral | Common travel brand colors | Overused, generic |
| Saffron / terracotta | Very "Indian" palette | Clashes with Kerala's green/blue landscape identity |

## Consequences

- All hardcoded hex values in components replaced with CSS custom property references.
- `body` no longer has a hardcoded dark navy override — inherits `--color-bg`.
- Storybook stories that reference old token colors need visual regression check on next `npm run storybook`.

## References

- `src/styles/globals.css` — token definitions updated
- `src/app/layout.tsx` — body background override removed
