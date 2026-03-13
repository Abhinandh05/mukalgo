# ADR 0001 — Project Setup: Next.js + TypeScript + Tailwind CSS

- **Date**: 2026-02-27
- **Status**: ✅ Accepted
- **Deciders**: MukalGo Engineering Team

## Context

We are building a static corporate website for MukalGo. The project needs to be:
- Fast to build and maintain
- Statically exportable with no backend dependencies
- Visually premium with a strong design system
- TypeScript-safe for long-term maintainability

## Decision

Use **Next.js 16** with the **App Router**, **TypeScript**, and **Tailwind CSS v4** as the core tech stack.

## Rationale

- Next.js App Router enables file-system routing, layouts, and metadata APIs without extra configuration.
- TypeScript provides type safety across components, pages, and constants.
- Tailwind CSS v4 (using `@import "tailwindcss"`) replaces the traditional config file with CSS-native extension, reducing boilerplate.
- All three are actively maintained and have excellent community support.

## Alternatives Considered

| Option | Pros | Cons |
|--------|------|------|
| Astro | Minimal JS, great for static | Smaller ecosystem, steeper learning curve |
| Vite + React | Lightweight | No file routing, more manual setup |
| Remix | Full-stack capable | Overkill for a static site |

## Consequences

- All pages are rendered as React Server Components by default.
- No runtime backend; any interactive features rely on client components (`"use client"`).
- Tailwind utility classes are the only approved styling mechanism.

## References

- [Next.js App Router Docs](https://nextjs.org/docs/app)
- [Tailwind CSS v4](https://tailwindcss.com/blog/tailwindcss-v4)
