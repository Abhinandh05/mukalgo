# ADR 0004 — Pivot to Travel Domain & Earth Palette

- **Date**: 2026-02-27
- **Status**: ✅ Accepted
- **Deciders**: MukalGo Product Team

## Context

The initial project specification treated MukalGo as a "Web Development Studio" with pricing tiers and tech services. The business strategy was immediately clarified: MukalGo is actually a "Boutique Kerala Experience Curator" targeting international travelers. The site needs to reflect premium, structured, and immersive travel—away from bright tourist colors or generic clichés.

## Decision

We executed a full domain pivot across data, components, and pages while retaining the Next.js static architecture and strict 100-line coding rules:
1. **Design Tokens**: Replaced the Navy/Amber palette with Earth-tones (Deep Forest Green `#2d3730`, Warm Sand `#e2dfd2`, Olive `#8d9a78`, Off-white `#faf9f6`).
2. **Architecture**: Retained `app/`, `components/`, and `constants/` strict separation.
3. **Data**: Replaced tech constants with `experiences.ts`, `destinations.ts`, `services.ts`, `stays.ts`, and `testimonials.ts`.
4. **Components**: Deprecated `PricingCard` and `TimelineItem` for custom travel cards like `PackageCard`, `TestimonialCard`, and `FeatureIconCard`.

## Rationale

This pivot maintains our technical hygiene (static capability, Storybook tracking) while completely realigning the UI and UX with the luxury travel demographic. Earth tones and "slower" spacing layouts better represent the quiet luxury expected by travelers booking bespoke Kerala experiences.

## Alternatives Considered

| Option | Pros | Cons |
|--------|------|------|
| Start a fresh repo | Completely clean slate | Loses the already established Next.js hygiene and CI tracking |
| Re-style existing cards | Faster | A "Tech Pricing Card" layout doesn't cleanly fit an "11-Day Itinerary" data model |

## Consequences

- Storybook parameters backgrounds updated to match the new palette.
- Contact form no longer requests typical Software RFPs; it now asks for "Guests", "Dates", and "Travel Budgets".

## References

- Implementation Plan (Travel Pivot)
