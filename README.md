![CryoPG engineering banner](assets/banners/engineering.svg)

# CryoPG CSS · HTML · SVG Lab

**CRYO ULTRA FUSION / ASTRA** — standards-first visual web engineering.

[![Launch Studio](assets/banners/studio-index-html.svg)](studio/index.html) [![Masterclass](assets/banners/masterclass-README-md.svg)](masterclass/README.md) [![Deutsch](assets/banners/docs-de-README-md.svg)](docs/de/README.md) [![English](assets/banners/docs-en-README-md.svg)](docs/en/README.md) [![100 Phases](assets/banners/-cryo-missions-100-phases-md.svg)](.cryo/missions/100-phases.md) [![Agent Profiles](assets/banners/AGENTS-md.svg)](AGENTS.md)

## Start / Schnellstart

Requires Node.js 22+ for verification and local serving. No runtime npm dependencies.
```sh
npm test
npm start
```
Open http://localhost:4173/studio/ . The HTML link above is repository source; use the local server for the running application.

## Studio modules

- ![code](assets/icons/code.svg) **HTML** — Semantic HTML & forms
- ![grid](assets/icons/grid.svg) **CSS** — Modern layout & styling
- ![vector](assets/icons/vector.svg) **SVG** — Vector engineering
- ![palette](assets/icons/palette.svg) **Theme** — Design tokens & themes
- ![wave](assets/icons/wave.svg) **Motion** — Accessible animations
- ![layers](assets/icons/layers.svg) **Components** — Component gallery
- ![palette](assets/icons/palette.svg) **Gradient** — Background generator
- ![grid](assets/icons/grid.svg) **Layout** — Responsive layout
- ![grid](assets/icons/grid.svg) **Dashboard** — Dashboard designer
- ![vector](assets/icons/vector.svg) **HUD** — Game UI
- ![code](assets/icons/code.svg) **README** — Badge & CTA generator
- ![shield](assets/icons/shield.svg) **Accessibility** — Accessibility inspector
- ![layers](assets/icons/layers.svg) **Templates** — Website templates

Six reusable packages: [CSS](packages/cryo-css-core/index.css), [HTML](packages/cryo-html-components/index.mjs), [SVG](packages/cryo-svg-engine/index.mjs), [Themes](packages/cryo-theme-engine/index.mjs), [Motion](packages/cryo-motion/index.css), [Tokens](packages/cryo-design-tokens/index.mjs).

## Engineering quality

[Tests](tests/engine.test.mjs) · [CI](.github/workflows/ci.yml) · [Delivery workflow](.cryo/workflows/delivery.md) · [Security](SECURITY.md)

100-phase curriculum and implementation backlog; this branch delivers a working initial vertical slice, not 100 independently verified production releases. Studio previews use restricted DOM construction, not arbitrary HTML or SVG execution. CI and browser compatibility evidence are required before release.

## Deutsch

Ein lokales, frameworkfreies Labor für semantisches HTML, moderne CSS-Layouts, SVG, Designsysteme und barrierearme Oberflächen. [Deutsche Anleitung](docs/de/README.md).

## Advanced engineering / Erweiterte Entwicklung

[Flexbox, container queries and SVG effects](studio/advanced.html) · [Component contracts](docs/component-contracts.md) · [Release evidence](docs/release-evidence.md) · [Browser CI](.github/workflows/browser.yml).

The advanced lab includes a synchronous DOM timing sample. Browser screenshots and deterministic repeat checks are configured; historical baselines, full accessibility validation and real release evidence remain review gates.

## Quality upgrade v0.2 / Qualitätsupgrade

[Native form lab](examples/form.html) · [Review checklist](docs/review-checklist.md) · [Visual baseline procedure](tests/visual-baseline/README.md).

Build static output with `npm run build`. Browser CI pins Ubuntu 24.04 and produces accessibility, viewport, export, screenshot and DOM-timing evidence. Approved historical visual baselines and manual release review remain separate gates. README module exports a generated SVG badge or a repository-relative Markdown CTA (export the SVG separately).

## Vector Composer / Vektor-Editor

[![Vector Composer](assets/banners/vector-composer.svg)](studio/composer.html)

Layer-based SVG composition with bounded history and JSON round trip. / Ebenenbasierter SVG-Editor mit begrenzter Historie und JSON-Rundlauf.

[Guide DE/EN](docs/vector-composer.md) · [Masterclass exercise](masterclass/vector-composition.md) · [Unit tests](tests/composer.test.mjs). Open http://localhost:4173/studio/composer.html after npm start. This is a source link, not a deployed service.
