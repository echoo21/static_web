---
name: CineVault
description: A dark cinematic streaming catalogue with translucent liquid-glass chrome floating over artwork.
colors:
  bg: "#07080b"
  surface: "#0e1015"
  surface-2: "#14171d"
  text: "#f5f6f8"
  muted: "#9aa1ac"
  line: "rgba(255,255,255,0.10)"
  accent: "#7c9cff"
  accent-strong: "#5f86ff"
  gold: "#f5c451"
  glass-fill: "rgba(255,255,255,0.08)"
  glass-border: "rgba(255,255,255,0.16)"
typography:
  display:
    fontFamily: "Roboto Flex, Arial, sans-serif"
    fontSize: "clamp(34px, 4.6vw, 64px)"
    fontWeight: 640
    lineHeight: 1.03
    letterSpacing: "-0.045em"
    fontVariation: "wght"
  title:
    fontFamily: "Roboto Flex, Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.03em"
    fontVariation: "wght"
  body:
    fontFamily: "Roboto Flex, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 450
    lineHeight: 1.5
  label:
    fontFamily: "Roboto Flex, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 450
    lineHeight: 1
    letterSpacing: "0.14em"
rounded:
  sm: "6px"
  md: "14px"
  lg: "16px"
  xl: "24px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "32px"
components:
  button-primary:
    backgroundColor: "rgba(255,255,255,0.14)"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
  input-search:
    backgroundColor: "rgba(255,255,255,0.07)"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
    height: "44px"
  card-catalog:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "0"
---

# Design System: CineVault

## Overview

**Creative North Star: "Cinema Glass"**

CineVault is a dark cinema stage where artwork supplies the color and translucent chrome floats above it. Every page sits on a near-black ground; film backdrops bleed to the viewport edges, while navigation, search, metadata chips, buttons, shelf arrows, and player framing use one liquid-glass recipe. The result should feel like a modern streaming service with an Apple-style glass layer, not a bright editorial catalogue.

The direction was pinned by the user after rejecting the earlier light design: they asked for “modern streaming website” feel and an “apple liquid glass feeling,” and chose a dark cinematic base, bold-but-functional glass, and whole-app scope.

**Key Characteristics:**
- Near-black cinematic stage with full-bleed TMDB backdrops and soft scrims.
- One reusable liquid-glass recipe for shell surfaces; posters stay clean and flat.
- Roboto Flex headings with tight tracking and gold rating stars as the only warm accent.
- Hero-first home: the featured TMDB title is the H1 directly under the header, with shelves immediately after.
- One search: the header search is the single catalogue search everywhere, querying TMDB multi-search for movies and series.

## Colors

A near-black ground and cool glass tints carry the interface; arctic blue marks interaction and gold marks ratings.

### Primary
- **Arctic Blue**: Active navigation text, links, focus rings, search focus, selected options, and the star shortlist accent in glass borders.
- **Arctic Deep**: Hover/pressed tint for accent surfaces.

### Accent
- **Rating Gold**: Reserved for ★ rating numerals on cards and the hero meta chip.

### Neutral
- **Stage Black**: Page and shell background.
- **Panel Dark**: Opaque fallback and elevated surfaces (cards, skeletons, reduced-transparency mode).
- **Panel Raised**: Secondary elevated surface.
- **Ice White**: Primary text and icon color.
- **Smoke**: Secondary text, metadata, and placeholders.
- **Hairline**: Dividers and card borders.

**The Artwork Carries Color Rule.** The interface chrome stays near-black and glass-tinted; saturated color comes from posters and backdrops. Blue and gold are the only interface accents.

## Typography

**Display Font:** Roboto Flex variable (with Arial, sans-serif fallback)
**Body Font:** Roboto Flex variable (with Arial, sans-serif fallback)
**Label Font:** Roboto Flex for compact field labels under data values (rating, runtime, status), tabular numerals for dates and ratings.

**Character:** A single variable family keeps hero titles, shelf headings, metadata, and controls consistent. Display weights are heavy with tight tracking; labels are small and tracked out.

### Hierarchy
- **Display** (640 weight, clamp 34–64px, 1.03 line-height, -0.045em): Hero title and catalogue page headers.
- **Headline** (600 weight, 20–23px, 1.2 line-height): Shelf headings.
- **Title** (600 weight, 24px on detail headers): Title names.
- **Body** (450 weight, 15px, 1.5 line-height): Synopses, overview copy, and descriptions; hero synopsis is limited to ~62ch.
- **Label** (450, 11–12px, 0.14em tracking): Fact labels beneath values (rating, runtime, status, season, episode). Never use an uppercase eyebrow above a heading.

**The Over-Artwork Contrast Rule.** Text placed over backdrops always sits on a scrim or glass chip; raw white text never lands directly on bright artwork.

## Layout

The header is a sticky glass bar: logo left, category navigation centered, search right, aligned on the shared page gutter (18px below 640px, 36px from 640px, and at least 48px on wide screens, centered on a 1400px content span from 1280px).

The home page opens directly with a full-bleed hero band (min-height clamp(480px, 68vh, 680px); clamp(460px, 62vh, 560px) on mobile) filled with the featured TMDB backdrop and a centered overlay: the title as the page H1, glass meta chip with drawn gold star, synopsis, and glass CTA. There is no separate intro or search block on the home page—the header search is the only search. Catalogue shelves follow immediately inside the content gutter, left-aligned with glass arrow controls.

Catalogue pages repeat the same shell with a page header (title plus one-line description) and horizontal poster shelves. Detail pages place a full-bleed backdrop behind the top of the page; a glass metadata panel holds the title and facts, and the player sits inside a glass frame.

Catalogue shelves use 16px gaps; poster cards are 132–168px wide with 2:3 images and rounded corners. Mobile keeps the same vertical order and centered axis, with hero synopsis clamped to four lines.

## Elevation & Depth

Depth is translucent layering, not neon glow. Glass surfaces share one recipe: a vertical white gradient fill (14% to 5.5%), a 1px white/16 border, a top inset highlight (white/22), a large soft black shadow, and `backdrop-filter: blur(24px) saturate(165%)`.

### Shadow Vocabulary
- **Glass lift** (`0 24px 60px rgba(0,0,0,.45)`): Glass panels, buttons, and chips floating over artwork.
- **Poster lift** (`0 10px 30px rgba(0,0,0,.35)`): Poster cards at rest.
- **Search dropdown** (`0 24px 60px rgba(0,0,0,.55)`): Search suggestions panel.

**The Bounded Glass Rule.** Glass is limited to shell surfaces—nav, mobile menu, search, hero chips/CTA, shelf arrows, selector pills, detail panel, and player ring. Poster cards and shelves stay on flat dark surfaces so content stays crisp and scrolling stays smooth. Never blur a full-page region.

### Fallbacks
- `@supports not (backdrop-filter: blur(1px))` swaps every glass surface to an opaque dark panel.
- `prefers-reduced-transparency: reduce` removes blur and uses opaque panels.
- `prefers-reduced-motion: reduce` stops skeletons and transitions.

### Motion
Motion follows the exponential ease-out curve `cubic-bezier(.16, 1, .3, 1)`: 140ms for press feedback, 240ms for state changes, 420ms+ for layout/overlay arrivals, and one authored entrance.

- **Focal moment (hero settle):** when the featured title arrives, its backdrop eases from 1.08 scale to 1 over 1.2s while the centered overlay children (title, meta chip, synopsis, CTA) rise-and-unblur in sequence at 70ms steps (640ms each). Content is always visible by default.
- **Continuity:** route changes replay a 360ms page-enter fade/rise via a keyed wrapper in `App.jsx`; the detail backdrop fades from 0 to 0.45 opacity while the glass info panel and player ring rise 16px (80–120ms delays).
- **Feedback:** glass buttons and chips lift 1px on hover and press to 0.98; the primary CTA sweeps a specular sheen on hover/focus; shelf cards lift only their inner surface (the pointer target stays still) while posters scale 1.045 and sweep a sheen; shelf arrows nudge ±3px on press; selector pills pop 0.94→1.03→1 when active; nav links grow a 2px accent underline from the left.
- **Loading:** skeletons sweep a glass highlight strip instead of pulsing opacity.
- **Loops and budgets:** only transform, opacity, filter, box-shadow, and background-color animate. No layout-driving properties. Reduced motion removes spatial movement, settlings, staggers, and loops while state changes stay instant and legible; skeleton shimmer is disabled.

## Shapes

Glass controls are pill-shaped (999px): search field, primary button, meta chip, shelf arrows, and selector pills. Posters, the metadata panel, the search dropdown and player frame use 14–24px radii; the player itself uses 16px. Hairline borders are 1px at white/10–16.

## Components

### Buttons
- **Primary:** Glass pill with white gradient fill, white text, top inset highlight and soft shadow. Hover brightens fill and border; active shifts 1px down.
- **Back/utility pill:** White/8 fill with white/15 border and backdrop blur, used for the detail back link.
- **Shelf arrows:** 40px glass circles with chevron icons.

### Search field and dropdown
- One global search lives in the header on every page, with accessible name “Search movies, series and anime”; no page-specific type filter and no second search field on the home page.
- Pill input with translucent white fill, blur, top highlight, and smoke placeholder. Focus adds arctic-blue border and a soft ring.
- Queries TMDB `/search/multi`, keeps movie and TV results (drops people), and routes movies to `/streamingmovie/:id` and series to `/watchtv/:id`.
- Dropdown: near-opaque dark panel (`rgb(14 16 21 / .96)`), blur, 16px radius, deep shadow; options show poster thumb, title, a Movie / Series type label with year, and selected check. Empty queries show “Searching…” while debouncing and “No results for …” when nothing matches.

### Cards
- Poster with 14px radius and rest shadow; hover lifts 4px and brightens slightly; focus ring is arctic blue.
- Metadata below: white truncated title, smoke year, gold star with rating.

### Navigation
- Sticky glass bar with a soft gradient fill and bottom hairline; active link is arctic blue and semibold. Mobile uses a circular glass menu button and a glass panel with pill links.

### Hero meta chip
- Glass pill showing year and gold-star rating over the backdrop.

### Detail page
- Backdrop image at 45% opacity behind a top-to-bottom scrim fading to stage black.
- The page title is the H1; no type/year eyebrow sits above it (year is a fact value). The overview paragraph follows the panel directly at an ~68ch measure.
- Header facts (year, rating, runtime/status or seasons/episodes) sit in a rounded glass panel with labels beneath values. Selector pills (season, episode, source) are white/6 with white/12 borders; active pill is white/20 with white/35 border.
- Player sits inside a glass ring (p-2, rounded-3xl) with a rounded 16px black frame.
- All icons (stars, arrows, chevrons, search) come from Heroicons; no Unicode glyph icons.

## Do's and Don'ts

### Do:
- **Do** keep the interface on the near-black stage and let poster/backdrop art supply color.
- **Do** use the single glass recipe for shell surfaces, with specular top highlights and soft shadows.
- **Do** keep the hero overlay centered on the page axis with hero text backed by scrims or glass chips, and keep search single-sourced in the header.
- **Do** provide opaque fallbacks for backdrop-filter and honor reduced-motion and reduced-transparency preferences.
- **Do** use gold only for ratings and arctic blue for interaction.

### Don't:
- **Don't** put glass/blur on every card or blur large page regions.
- **Don't** invent service, licensing, or playback-availability claims.
- **Don't** reintroduce the light editorial palette, font specimen controls, or glyph grids.
- **Don't** duplicate search (or a type/category switch) outside the header on the home page.
- **Don't** place text directly over bright artwork without a scrim or glass backing.
