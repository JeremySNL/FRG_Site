---
name: Fundación Rosario Gatón
description: Institutional blue-and-red system for a global non-profit; pill actions, rounded cards, blue-tinted bands.
colors:
  accent: "#273272"
  accent-hover: "#CE2610"
  primary: "#6EC1E4"
  brand-navy: "#16205C"
  brand-navy-strong: "#0F1647"
  brand-red: "#CE2610"
  brand-red-strong: "#B01F0C"
  salmon: "#DB7365"
  transition: "#FFBC7D"
  heading: "#201D1A"
  text: "#2C2C2C"
  secondary: "#54595F"
  muted: "#E4E4E4"
  surface: "#F8F8F8"
  tint: "#F1F5FF"
  tint-strong: "#E3EBFF"
  blush: "#FFF2F0"
  white: "#FFFFFF"
typography:
  display-2xl:
    fontFamily: "Outfit Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 600
    lineHeight: 1
  display-lg:
    fontFamily: "Outfit Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.625rem"
    fontWeight: 600
    lineHeight: 1.1
  display-md:
    fontFamily: "Outfit Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1.15
  display-xs:
    fontFamily: "Outfit Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  button:
    fontFamily: "Outfit Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
rounded:
  card: "16px"
  bento: "24px"
  pill: "9999px"
spacing:
  gutter: "20px"
  gutter-md: "32px"
  section: "64px"
  section-md: "96px"
  container: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "16px 32px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-donate:
    backgroundColor: "{colors.brand-red}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "16px 32px"
  button-donate-hover:
    backgroundColor: "{colors.brand-red-strong}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.accent}"
    rounded: "{rounded.pill}"
    padding: "16px 32px"
  button-white:
    backgroundColor: "{colors.white}"
    textColor: "{colors.accent}"
    rounded: "{rounded.pill}"
    padding: "16px 32px"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.text}"
    rounded: "{rounded.card}"
    padding: "24px"
  card-surface:
    backgroundColor: "{colors.tint}"
    rounded: "{rounded.card}"
    padding: "24px"
  bento-card-navy:
    backgroundColor: "{colors.brand-navy}"
    textColor: "{colors.white}"
    rounded: "{rounded.bento}"
    padding: "32px"
  bento-card-red:
    backgroundColor: "{colors.brand-red}"
    textColor: "{colors.white}"
    rounded: "{rounded.bento}"
    padding: "32px"
---

# Design System: Fundación Rosario Gatón

## Overview

**Creative North Star: "El Puente Institucional"**

The system connects a serious institution to the people it serves. Deep indigo carries authority and continuity; a single hot red marks the moments where a visitor is asked to act. Surfaces are light and blue-tinted rather than plain white, cards are generously rounded, and every action is a pill. The feel is secure and trustworthy: strong contrast, clear actions, nothing coy.

Density is moderate and sectional. Pages are stacked bands (white, tint, sweep, blush, navy) inside a 1280px container, with large display headlines in Outfit over Poppins body copy. Photography is real and documentary; it sits under navy or red veils when text overlays it.

The system rejects the generic NGO look: melodramatic, tear-jerking photography and victim framing. Imagery shows work, people and places with dignity.

**Key Characteristics:**
- Indigo for authority, red for action; the pair is the brand.
- Blue-tinted off-whites and gradient washes instead of flat white bands.
- Pill buttons, 16px to 24px corner radii on cards.
- Elevation that responds to hover (lift plus accent-tinted shadow).
- Multilingual by default: layouts must absorb longer French text and CJK scripts.

## Colors

A two-hue institutional palette: deep indigo and brand red, supported by a light sky blue and a family of blue-tinted neutrals.

### Primary
- **Deep Institutional Indigo** (#273272, `accent`): buttons, links, outline borders, focus rings, selection. The default interactive colour.
- **Rich Brand Red** (#CE2610, `brand-red` / `accent-hover`): the donation action, hover state of every primary button, and solid red bento cards. It is deliberately the only warm voice on a screen.
- **Sky Blue** (#6EC1E4, `primary`): a light accent for supporting highlights; never used for text on white.

### Secondary
- **Navy** (#16205C) and **Navy Strong** (#0F1647): hero overlays, footers, `section-brand-navy` bands and solid blue bento cards.
- **Deep Red** (#B01F0C): pressed/hover state of the donate button and the dark end of red gradients.

### Tertiary
- **Salmon** (#DB7365) and **Transition Orange** (#FFBC7D): rare secondary accents and section transition bands inherited from the WordPress kit.

### Neutral
- **Near-Black Heading** (#201D1A): all headings.
- **Body Ink** (#2C2C2C): body copy. **Cool Grey** (#54595F): secondary text.
- **Mist** (#E4E4E4): borders and dividers. **Surface** (#F8F8F8): neutral light background.
- **Blue Tint** (#F1F5FF) and **Tint Strong** (#E3EBFF): section bands that avoid plain white.
- **Blush** (#FFF2F0): soft red wash for donation and action bands.

### Named Rules
**The One Warm Voice Rule.** Red is reserved for action (donate, hover, solid red card). Never use it as decoration on a screen that already has a red action.

**The Anti-White Rule.** Alternate section backgrounds among white, tint, sweep, dawn and blush instead of repeating plain white bands.

## Typography

**Display Font:** Outfit Variable (with ui-sans-serif, system-ui)
**Body Font:** Poppins (with ui-sans-serif, system-ui)
**Alt Font:** Quicksand (declared token; used sparingly)

**Character:** Outfit gives geometric, confident headlines; Poppins keeps body copy friendly and legible at small sizes. Headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`.

### Hierarchy
- **Display 2XL** (600, 4.5rem, 1.0): home hero title on desktop only.
- **Display XL to MD** (600, 3.5rem to 2rem, 1.05 to 1.15): hero and section titles.
- **Display SM to XS** (600, 1.625rem to 1.25rem, 1.2 to 1.3): card and subsection titles.
- **Body** (400, 1rem, 1.625): all running text; long-form content uses the `prose-frg` wrapper.
- **Button** (Outfit 500, 1rem): all actions.

### Named Rules
**The Display Is Outfit Rule.** Headings and buttons are Outfit; everything read in a paragraph is Poppins.

## Layout

A single 1280px container (`container-site`) with a 20px gutter on mobile and 32px from 768px. Sections are vertical bands with 64px padding on mobile and 96px from `md`; `-tight` variants use 48px/64px. Card grids step 1, 2, 4 columns (`sm:grid-cols-2 lg:grid-cols-4`). The home hero overlaps its bento cards upward (`-mt-20` / `md:-mt-28`) to tie the opening to the first content band.

## Elevation & Depth

Hybrid: tonal layering for bands (tint, sweep, blush), plus soft shadows on cards that grow on hover.

### Shadow Vocabulary
- **Card rest** (`shadow-md shadow-black/5`): cards at rest.
- **Card hover** (`shadow-xl shadow-accent/15`, translate -4px): link cards lifting toward the pointer.
- **Bento** (`shadow-xl`, hover `shadow-2xl`, translate -8px): hero cards.
- **Button** (`shadow-sm shadow-accent/20`, hover `shadow-md`): primary and donate buttons.

### Named Rules
**The Lift-On-Intent Rule.** Cards lift only on hover or focus of an interactive target; static content cards do not move.

## Shapes

Soft, confident geometry. Actions are full pills (9999px). Content cards use 16px radius (`rounded-2xl`); hero bento cards use 24px (`rounded-3xl`). Prose images use 12px. No sharp-cornered containers.

## Components

### Buttons
- **Shape:** full pill, 16px 32px padding (`btn-sm`: 10px 20px).
- **Primary:** indigo fill, white Outfit 500; hover turns brand red with a deeper shadow.
- **Donate:** red fill, always red, hover to deep red; marks the donation path everywhere.
- **Outline:** 1px indigo border, indigo text; hover fills indigo.
- **White:** white fill, indigo text, for use on dark/photographic heroes.

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** white with 1px indigo/10 border; `card-surface` uses Blue Tint with no border.
- **Shadow Strategy:** see Elevation.
- **Internal Padding:** 24px.
- **Brand card:** translucent white on navy with backdrop blur, for dark bands.

### Navigation
Header with desktop nav, mobile menu and language switcher (`DesktopNav`, `MobileMenu`, `LanguageSwitcher`); a skip-link appears as an indigo pill on focus. Focus ring is a 2px indigo outline with 2px offset on every interactive element.

### Hero Bento (signature)
A navy-veiled photo hero whose four bento cards (solid navy, solid red, and photo cards under navy or red veils) overlap the hero's lower edge. Photo cards zoom slightly on hover; the whole card is a single link target via a stretched pseudo-element.

## Do's and Don'ts

### Do:
- **Do** use indigo (#273272) for every non-donation action and red (#CE2610) only for donation and hover.
- **Do** put text over photography only under a navy or red veil (80 to 90% opacity gradient).
- **Do** alternate section bands (white, tint, sweep, dawn, blush) to keep pages from reading as plain white.
- **Do** keep every interactive element's visible focus ring and `prefers-reduced-motion` handling.
- **Do** test layouts in French, Japanese and Traditional Chinese, not only Spanish.
- **Do** change tokens in `design/tokens.ts` and `src/styles/global.css` together.

### Don't:
- **Don't** use sky blue (#6EC1E4) for text on white; it fails contrast.
- **Don't** use melodramatic, tear-jerking or victim-framing photography; show work and dignity.
- **Don't** introduce square-cornered containers or non-pill buttons.
- **Don't** add a second warm accent next to the donate button.
- **Don't** invent stats, testimonials or partners in content.
