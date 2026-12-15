# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Personal project for browsing movies, drama/TV, and anime. The intended audience beyond the project owner is not established.

## Product Purpose

CineVault is a catalogue interface for discovering titles, viewing title information, and opening the project's configured playback sources.

## Positioning

No confirmed differentiator or public positioning. Treat it as a personal project; do not imply a commercial streaming service or make unsupported claims.

## Operating Context

Visitors browse catalogue sections or search by title, inspect title details, and can select among configured playback embeds. Movie, drama/TV, and anime are available as catalogue categories.

## Capabilities and Constraints

- React and Vite app styled with Tailwind CSS v4.
- Hash-based routing and `/static_web` deployment base for GitHub Pages.
- Catalogue and metadata data flows use TMDB; search requires the configured `VITE_API_TOKEN`.
- Title playback uses externally hosted embed sources configured in the app. Their availability and authorization are not established; do not make claims about them.
- Preserve the current name and logo.
- The project's visual redesign should avoid a generic or overly decorative result.

## Brand Commitments

The product is named CineVault. Retain the current logo at `src/assets/logo.png`.

## Evidence on Hand

Existing catalogue, search, detail, and playback implementations are in `src/pages/`, `src/components/`, and `src/axios/`. TMDB supplies the title metadata and imagery. No testimonials, customer data, licensing information, or commercial proof has been provided.
