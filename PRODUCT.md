# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Mixed audience, no single priority confirmed: potential donors and volunteers who discover the foundation and decide to give or sign up (`/donar/`, `/voluntariado/`); institutional allies (embassies, NGOs, companies, authorities) evaluating a partnership; and beneficiary communities looking for program information. The site is served in five locales (es default, en, fr, ja, zh-TW).

## Product Purpose
Public website of Fundación Rosario Gatón (FRG), a non-profit human-rights and socioeconomic-development organization based in the Dominican Republic. It explains the mission (educate, train and empower citizens to become agents of change through productive, sustainable initiatives), presents programs, team, news and gallery, and converts visitors into donations, volunteers, newsletter subscribers and contacts. Migrated from WordPress to Astro.

## Positioning
Presence on the five continents (continental and national ambassadors) backed by a track record of 20+ years.

## Operating Context
Static-first Astro site on Cloudflare; content authored in Spanish and translated at build time; media in R2. Forms (contact, donate, volunteer, newsletter) are the only dynamic routes (Turnstile, Resend). Content is edited by the owner and authorised staff through Markdown and typed blocks.

## Capabilities and Constraints
- Page composition by typed blocks (hero, programs, departments, ambassadors, stats, gallery, forms…).
- Programs have detail pages; team and ambassadors come from the `team` collection.
- Published facts on the site: 20+ years, 15,000+ people impacted, 125+ homes built or improved, 300+ entrepreneurs trained.
- Design tokens live in `design/tokens.ts` and `src/styles/global.css` and must stay in sync.

## Brand Commitments
- Current logo and blue/red colour identity are binding.
- Institutional yet warm tone; neutral Spanish.

## Evidence on Hand
Real photos of events and programs in the R2 bucket (`photos/`, `programs/`, `team/`), a YouTube institutional video, and the figures above. Do not invent testimonials, partners or statistics beyond what the content already states.

## Product Principles
1. Trust first: every claim and figure is real and verifiable.
2. Make giving and volunteering reachable from any page without pushing aside the mission story.
3. The global footprint (five continents) and the long track record are the differentiators; show them, don't just state them.
4. Every locale is a first-class experience, not a fallback.
5. Content stays editable by non-developers through blocks.

## Accessibility & Inclusion
WCAG AA is required. Five languages, including CJK scripts, must lay out correctly.
