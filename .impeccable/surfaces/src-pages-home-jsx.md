version: 1
slug: "src-pages-home-jsx"
primary_target: "src/pages/home.jsx"
related_targets: ["src/pages/movie.jsx","src/pages/drama.jsx","src/pages/anime.jsx","src/pages/streaming.jsx"]
---

# CineVault home surface

- Scope: whole-app visual redesign; visitor mode: Operate.
- Audience and job: visitors browse and search the movie, drama/TV, and anime catalogue, open title details, and use the configured playback sources.
- Content and constraints: use TMDB-backed title art and factual metadata, preserve existing routes, search, catalogue feeds, season/episode state, playback-source switching, the CineVault name/logo, and GitHub Pages compatibility. Make no unsupported service, licensing, or availability claims. Keep reduced-motion, reduced-transparency, keyboard focus, contrast, and static-hosting behavior.
- Chosen direction: user-pinned replacement world. In the user's words: “doesn't feel like modern streaming website… i wanted that apple liquid glass feeling.” Follow-up answers: dark cinematic base, bold-but-functional glass (shell surfaces only; posters stay clean), whole-app scope. Direction name: **Cinema Glass**. This replaces the earlier light editorial/type-led world.
- Refinement after first glass build: user said the duplicated homepage search felt “kinda wrong… the position, the function” because the header already has search. Result: one global search in the header (TMDB multi-search for movies and series), no homepage intro/search/segmented switch, and the featured hero leads the page as the H1.

## Direction contract

THESIS: CineVault becomes a dark cinema stage where real film artwork carries the color and liquid-glass chrome floats above it. It refuses the light editorial catalogue and the flat streaming template in favor of a modern streaming shell with Apple-style translucent depth.

OWN-WORLD: Stage black ground, ice-white Roboto Flex headings, smoke secondary text, arctic-blue interaction, rating gold. One reusable glass recipe (translucent white gradient, blur+saturate, specular top border, soft deep shadow) applied only to the shell: sticky nav, mobile menu, search, hero meta chip and CTA, shelf arrows, selector pills, detail glass panel, and player ring. Poster cards stay flat, rounded, and clean. Backdrops bleed full-width with scrims.

STORY: Visitors land directly on the cinematic featured hero for a real TMDB popular movie, use the single header search for any title, open the featured title or a shelf poster, and use season/episode and playback-source controls on the dark detail page.

FIRST VIEWPORT: Sticky glass header with logo, centered category nav, and the single pill search (multi-search across movies and series with type-labelled results). The full-bleed backdrop hero starts immediately under the header: the featured title is the page H1, followed by a glass year/rating chip with a drawn star icon, clamped synopsis, and glass “View title” button. Poster shelves begin right under the hero with left-aligned headings and glass arrow circles on the shared page gutter. Loading or failed feeds hold the same centered skeleton hero and shelf skeletons.

FORM: seed: none (pinned) — the user pinned the world and category feel in their own words: “modern streaming website” feeling and “apple liquid glass feeling,” then chose dark cinematic base, bold-but-functional glass, and whole-app scope. The hero-first home and single header search translate that pinned world onto CineVault’s existing streaming structure.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
