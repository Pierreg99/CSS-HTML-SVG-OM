# English engineering guide

[Home](../../README.md) · [German](../de/README.md) · [Curriculum](../../masterclass/README.md)

Install Node.js 22 or newer. From the repository root run `npm test`, `npm run check` and `npm start`; open http://localhost:4173/studio/. Choose a module, change controls and copy or export the generated source. HTML and SVG text is escaped; only the built-in SVG shapes are rendered. Do not execute arbitrary pasted code.

## Labs

- **HTML:** Semantic HTML & forms.
- **CSS:** Modern layout & styling.
- **SVG:** Vector engineering.
- **Theme:** Design tokens & themes.
- **Motion:** Accessible animations.
- **Components:** Component gallery.
- **Gradient:** Background generator.
- **Layout:** Responsive layout.
- **Dashboard:** Dashboard designer.
- **HUD:** Game UI.
- **README:** Badge & CTA generator.
- **Accessibility:** Accessibility inspector.
- **Templates:** Website templates.

## Verification

Run the tests and check focus order, 320px layout, reduced motion and keyboard operation manually. The contrast checker covers one foreground/background pair, not full WCAG compliance. Pages deployment requires configuration and a manual workflow run from main. Do not publish without reviewing CI and the open phases.

## Advanced labs

[Advanced CSS and SVG demo](../../studio/advanced.html) · [Component contracts](../component-contracts.md) · [Release evidence](../release-evidence.md). Local browser checks: `npm install --no-save --package-lock=false playwright@1.58.2`, `npx playwright install`, `node tests/browser.mjs`. Screenshots are not yet historical baselines.


## Advanced studios

[Path Studio](../../studio/path-studio.html) · [Design Token Studio](../../studio/token-studio.html) · [DE/EN Masterclass](../../masterclass/path-token.md)

## Website & Animation workshop

[Practical DE/EN lesson](../../masterclass/project-animation.md) — Project library, drag-and-drop, keyframes, vector and token imports.

[Advanced project workshop DE/EN](../../masterclass/project-upgrade.md) — undo/redo, revision recovery, design packs, vector tools and animation easing.
