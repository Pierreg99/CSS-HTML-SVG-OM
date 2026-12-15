![CryoPG engineering banner](assets/banners/engineering.svg)

# CryoPG CSS · HTML · SVG Lab

**CRYO ULTRA FUSION / ASTRA** — local-first visual engineering workbench. / Lokale Entwicklungsumgebung für visuelle Webtechnik.

[![Launch Studio](assets/banners/studio-index-html.svg)](studio/index.html) [![Multi-segment Path Studio](assets/banners/path-studio.svg)](studio/path-studio.html) [![Design Token Studio](assets/banners/token-studio.svg)](studio/token-studio.html) [![Bézier & Layout Studio](assets/banners/bezier-studio.svg)](studio/bezier.html) [![Vector Composer](assets/banners/vector-composer.svg)](studio/composer.html)

[![Masterclass](assets/banners/masterclass-README-md.svg)](masterclass/README.md) [![Deutsch](assets/banners/docs-de-README-md.svg)](docs/de/README.md) [![English](assets/banners/docs-en-README-md.svg)](docs/en/README.md) [![100 Phases](assets/banners/-cryo-missions-100-phases-md.svg)](.cryo/missions/100-phases.md) [![Agent Profiles](assets/banners/AGENTS-md.svg)](AGENTS.md)

## Launch / Start

Node.js 22+; no runtime npm dependencies. / Keine npm-Laufzeitabhängigkeiten.

```sh
npm test
npm run check
npm run audit:phases
npm run build
npm start
```

Open http://localhost:4173/studio/ . The CTA links above open source files, not a deployed service. / Die CTAs öffnen Quelldateien, keine veröffentlichte Anwendung.

## Studio cockpit / Studio-Zentrale

| Studio | Capability / Funktion | Learn / Lernen |
|---|---|---|
| [![Paths](assets/icons/vector.svg) Path Studio](studio/path-studio.html) | Multi-segment curves, node editing, ordered layers, locking, visibility, undo, SVG/JSON | [Lesson DE/EN](masterclass/path-token.md) |
| [![Tokens](assets/icons/palette.svg) Token Studio](studio/token-studio.html) | Presets, semantic colors, contrast, spacing, type, CSS/JSON | [Token engine](packages/cryo-design-tokens/studio.mjs) |
| [Bézier & Layout](studio/bezier.html) | Single cubic segment and responsive CSS generator | [Lesson DE/EN](masterclass/bezier-layout.md) |
| [Vector Composer](studio/composer.html) | Circle, rectangle, diamond layers, bounded history | [Guide DE/EN](docs/vector-composer.md) |
| [Advanced Lab](studio/advanced.html) | Container queries, Flexbox, masks, filters, morphing and DOM timing | [Benchmarks](benchmarks/README.md) |
| [Native Form Lab](examples/form.html) | Local browser validation | [HTML components](packages/cryo-html-components/index.mjs) |

## 13 core studio modules / 13 Kernmodule

| Module | Module | Module |
|---|---|---|
| HTML · semantic cards | CSS · layout | SVG · icons |
| Themes · palettes | Motion · reduced motion | Components · gallery |
| Gradients · backgrounds | Layout · responsive grids | Dashboard · metrics |
| HUD · game UI | README · badge / CTA | Accessibility · contrast |
| Templates · landing / portfolio / product | | |

## Package map / Paketübersicht

| Package | Source |
|---|---|
| ![CSS](assets/icons/grid.svg) CSS core | [Styles](packages/cryo-css-core/index.css) · [Grid generator](packages/cryo-css-core/layout.mjs) |
| ![HTML](assets/icons/code.svg) HTML components | [DOM factory](packages/cryo-html-components/index.mjs) · [Widgets](packages/cryo-html-components/widgets.mjs) · [Controls](packages/cryo-html-components/controls.mjs) |
| ![SVG](assets/icons/vector.svg) SVG engine | [Icons](packages/cryo-svg-engine/index.mjs) · [Composer](packages/cryo-svg-engine/composer.mjs) · [Bézier](packages/cryo-svg-engine/bezier.mjs) · [Path scenes](packages/cryo-svg-engine/path-scene.mjs) |
| ![Tokens](assets/icons/palette.svg) Design tokens | [Core](packages/cryo-design-tokens/index.mjs) · [Studio](packages/cryo-design-tokens/studio.mjs) |
| ![Themes](assets/icons/layers.svg) Theme engine | [Adapter](packages/cryo-theme-engine/index.mjs) |
| ![Motion](assets/icons/wave.svg) Motion | [CSS animations](packages/cryo-motion/index.css) |

## Engineering evidence / Qualitätsnachweise

| Gate | Evidence |
|---|---|
| Historical Node 22/24 | [PR #4 baseline run passed](https://github.com/Pierreg99/CryoPG-CSS-LAB-HTML-SVG/actions/runs/49403161452) |
| Historical three-browser CI | [PR #4 baseline run passed](https://github.com/Pierreg99/CryoPG-CSS-LAB-HTML-SVG/actions/runs/49403161537) |
| Current candidate | [PR #4](https://github.com/Pierreg99/CryoPG-CSS-LAB-HTML-SVG/pull/4) · inspect latest SHA and checks |
| Phase ledger | [100-phase audit](.cryo/missions/phase-audit-v5.md) · [canonical roadmap](.cryo/missions/100-phases.md) |
| Tests | [Core](tests/engine.test.mjs) · [Path/token tests](tests/path-token.test.mjs) · [Browser](tests/browser.mjs) |
| Release | [Review checklist](docs/review-checklist.md) · [Visual baseline](tests/visual-baseline/README.md) · [Release evidence](docs/release-evidence.md) |

## Security & contribution / Sicherheit und Mitarbeit

[![Security](assets/icons/shield.svg) Security policy](SECURITY.md) · [Agent contracts](AGENTS.md) · [Delivery workflow](.cryo/workflows/delivery.md) · [CI configuration](.github/workflows/ci.yml) · [Browser CI](.github/workflows/browser.yml)

Bounded structured inputs; no arbitrary SVG/XML execution. Path Studio supports cubic chains with shared endpoints, not automatic tangent smoothing, arbitrary path parsing or boolean geometry. Token contrast is informational; manual accessibility and approved historical screenshots remain release gates. Source-target existence is not full functional acceptance of 100 phases.

Begrenzte strukturierte Eingaben; kein beliebiger SVG/XML-Code. Kubische Pfadketten mit gemeinsamen Endpunkten, keine automatische Tangentenglättung, kein allgemeiner Pfadparser oder boolesche Geometrie. Kontrastprüfung ersetzt keine manuelle Barrierefreiheitsprüfung. Quellpfade allein sind keine vollständige Funktionsabnahme. Kein ungeprüfter Merge.

## Website & Animation Studio / Website- und Animationsstudio

[![Project Studio](assets/banners/project-studio.svg)](studio/project.html)

Compose landing pages, portfolios and product pages with five safe component types. Reorder using drag-and-drop or move buttons, edit content, save multiple named projects locally, import Path Studio vectors and Design Token Studio JSON, edit/scrub keyframes, and export standalone HTML, CSS, SVG and JSON. The generated preview is sandboxed and does not execute arbitrary user markup. Path Studio adds translation, scaling, rotation, grid snapping, reversal and segment deletion.

DE: Websites visuell komponieren, Komponenten verschieben, Projekte lokal speichern, Vektoren und Design-Tokens importieren, Keyframes bearbeiten und eigenständige HTML-Dateien exportieren. Keine externen Dienste erforderlich. Lokaler Speicher ist browsergebunden; JSON-Backups sichern.

[Practical DE/EN lesson](masterclass/project-animation.md) · [100-phase evidence v6](.cryo/missions/phase-audit-v6.md) · [Project tests](tests/project.test.mjs). No new CI result is asserted until it is observed.

## Project Studio — advanced workflow / Erweiterter Workflow

[![Project Studio](assets/banners/project-studio.svg)](studio/project.html)

Seven component types including native details and quotes, responsive column spans, duplicate components, bounded undo/redo, previous saved revision recovery, portable design packs, eased timeline playback with pause and reduced-motion protection, and path mirroring/centering. Design packs exchange validated tokens and path documents without overwriting page content. [Workshop DE/EN](masterclass/project-upgrade.md) · [100-phase ledger v7](.cryo/missions/phase-audit-v7.md).

DE: Sieben Komponententypen, Spaltenbreite, Duplizieren, Undo/Redo, vorherige lokale Speicherrevision, Design-Pakete, Easing und Wiedergabesteuerung sowie Spiegeln und Zentrieren von Pfaden. Die Einzelprüfung unterscheidet Quellcode, historische Testnachweise und neue ausstehende Prüfungen.

## Workspace v8 / Website-Workspace

[![Workspace v8](assets/banners/workspace-v8.svg)](studio/workspace.html)

Multi-page static website builder, nested component trees with drag-and-drop and keyboard move controls, reusable design library, local IndexedDB revisions, independent per-component animation tracks, exact cubic Bézier bounds, endpoint joining and path closure, standalone ZIP export containing all pages, shared CSS, SVG and editable JSON. Preview remains sandboxed. The existing Project Studio remains available.

DE: Mehrseitiger Website-Workspace mit verschachtelten Komponenten, lokaler Versionshistorie, Designbibliothek, getrennten Animationsspuren und vollständigem statischem ZIP-Export. Keine Cloud-Synchronisation oder beliebiger HTML-Import.

[Workshop DE/EN](masterclass/workspace-v8.md) · [Phase evidence v8](.cryo/missions/phase-audit-v8.md) · [Workspace tests](tests/workspace.test.mjs).

### Workspace v8 — follow-up / Qualitätsnacharbeit

[![Workspace v8](assets/banners/workspace-v8.svg)](studio/workspace.html)

Rename or remove pages while preserving valid animation references; the home page is protected. Explicit workspace button colors address observed WebKit contrast findings. [Individual evidence v8 follow-up](.cryo/missions/phase-audit-v8-followup.md) separates historical passing assertions, the failed full browser audit and newly configured checks.

DE: Seiten umbenennen oder entfernen; Animationsreferenzen werden angepasst, die Startseite bleibt geschützt. Explizite Schaltflächenfarben adressieren den beobachteten WebKit-Kontrastfehler. Neue CI-Abnahme noch offen.

### Workspace v8 — verified baseline & integration checks

[![Workspace v8](assets/banners/workspace-v8.svg)](studio/workspace.html)

Baseline 7d93cfa: 165 passing tests, 63 distinct phase-tagged functional assertions, all three browsers and automated accessibility gate passed. New candidate adds reversible splitting of a path at an interior anchor, drag-and-drop selection preservation and stronger browser tests for actual archive contents, IndexedDB concurrency and timeline sampling. [Evidence ledger](.cryo/missions/phase-audit-v8-verified.md) · [Workshop DE/EN](masterclass/workspace-v8.md). New CI pending at authoring.

DE: Verifizierter Ausgangsstand mit 165 Tests und 63 begrenzten funktionalen Phasennachweisen. Neue Pfadtrennung, Drag-and-drop-Auswahl, ZIP-Inhaltsprüfung, parallele IndexedDB-Schreibvorgänge und Timeline-Prüfung. Neue CI-Abnahme getrennt vom historischen Nachweis.

### Workspace v8 — cross-browser recovery

[![Workspace v8](assets/banners/workspace-v8.svg)](studio/workspace.html)

Observed 0563a218: 166 tests passed; four new phase checks passed across three engines; Chromium/WebKit integration passed, Firefox drag/drop timed out. Recovery candidate separates drag grips from selection buttons, adds page duplication and reverse-oriented path joining. [Evidence ledger](.cryo/missions/phase-audit-v8-recovery.md) · [Workshop DE/EN](masterclass/workspace-v8.md). New CI pending.

DE: Separater Ziehgriff, Seitenduplikation mit Animationsspuren und Verbinden gegenläufiger Pfade. Firefox-Abnahme des neuen Stands ausstehend; der ursprüngliche Fehler bleibt dokumentiert.

### Workspace v8 — verified recovery and quality gates

[![Workspace v8](assets/banners/workspace-v8.svg)](studio/workspace.html)

PR #9 and main passed 168 tests and three browser engines. Native drag grips, archive CRC, concurrent IndexedDB and animation integration verified. [Phase evidence](.cryo/missions/phase-audit-v8-quality.md) · [Workshop DE/EN](masterclass/workspace-v8.md). New layer, icon, clipboard and touch-emulation checks await candidate CI.

DE: Firefox-Reparatur am PR und Main bestätigt. Neue gezielte Kaskaden-, Icon-, Zwischenablage- und Touch-Emulationsprüfungen; reale Geräteabnahme bleibt offen.

## Safe SVG & Geometry Lab / Sichere SVG-Geometrie

[![Safe Geometry Lab](assets/banners/geometry-lab.svg)](studio/geometry-lab.html)

Restricted SVG import and path normalization, aligned/symmetric tangents, exact axis-aligned rectangle Boolean operations, native meter/definition list, and a standalone design-system ZIP. / Begrenzter SVG-Import, kubische Pfadnormalisierung, Tangentenglättung, exakte achsenparallele Rechteckoperationen, native Komponenten und Design-System-ZIP.

[Workshop DE/EN](masterclass/geometry-lab.md) · [Tests](tests/safe-geometry.test.mjs) · [Evidence checkpoint](.cryo/missions/phase-audit-geometry-v9.md). This is not a general SVG importer or arbitrary curved Boolean engine. Current candidate CI remains a separate gate.

## Advanced SVG geometry / Erweiterte SVG-Geometrie

[![Advanced geometry](assets/banners/geometry-lab.svg)](studio/geometry-advanced.html)

Arc-to-cubic approximation, bounded affine transforms, solid fill and compound fill rules, convex polygon Boolean operations and approximate closed convex Bézier clipping. Versioned [design SDK](packages/cryo-html-components/design-sdk.mjs) wraps validated token/vector snapshots and existing ZIP export without duplicating website or revision storage. The original strict importer remains available. [Masterclass DE/EN](masterclass/geometry-advanced.md) · [Tests](tests/advanced-geometry.test.mjs) · [Evidence](.cryo/missions/phase-audit-advanced-geometry.md). No general SVG fidelity or exact arbitrary curved Boolean clipping is claimed.

## Geometry v11 / Paint SDK v2

[![Paint & Geometry v11](assets/banners/geometry-lab.svg)](studio/geometry-v11.html)

Simple nonconvex polygon Boolean operations via bounded triangulation; approximate transverse Bézier intersections; local linear gradients, per-path affine matrices, stroke and opacity attributes; versioned painted SDK ZIP retaining all supported paint data. / Nichtkonvexe Polygonoperationen, approximative Kurvenschnittpunkte, lokale Farbverläufe und Paint-SDK-ZIP. [Masterclass DE/EN](masterclass/geometry-v11.md) · [Tests](tests/geometry-v11.test.mjs) · [Evidence](.cryo/missions/phase-audit-geometry-v11.md). No exact arbitrary curve clipping or general SVG fidelity claimed.

## Geometry & Paint v12 / Geometrie und Paint v12

[![Geometry v12](assets/banners/geometry-lab.svg)](studio/geometry-v12.html)

Polygon regions with holes, numeric curve-line tangency and refined transverse cubic intersections, radial gradients with affine transforms, SVG stroke style validation and versioned SDK v3 with migration from v2. / Polygonregionen mit Innenringen, numerische Kurvenkontakte, radiale Verläufe, Konturparameter und SDK-Migration. [Masterclass DE/EN](masterclass/geometry-v12.md) · [Tests](tests/geometry-v12.test.mjs) · [Evidence](.cryo/missions/phase-audit-geometry-v12.md). No certified general curve or topology engine claimed.

## Geometry & Paint v13 / Geometrie und Paint v13

[![Geometry v13](assets/banners/geometry-v13.svg)](studio/geometry-v13.html)

Bounded nonlinear curve contact detection, equal/reversed and collinear overlap intervals, independent open-polyline stroke mesh, outer/hole boundary reconstruction, local clip paths and user-space masks, SDK v4 migration and paint export. / Numerische Kurvenkontakte, begrenzte Überlappungen, Polylinien-Tessellation, Randrekonstruktion, lokale Masken und Clip-Pfade. [Masterclass DE/EN](masterclass/geometry-v13.md) · [Tests](tests/geometry-v13.test.mjs) · [Evidence](.cryo/missions/phase-audit-geometry-v13.md). Not a certified general geometry or SVG engine.
