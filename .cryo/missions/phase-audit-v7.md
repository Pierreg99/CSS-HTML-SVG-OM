# Individual phase evidence v7 / Einzelprüfung v7

Baseline SHA 3f65f241c954201fa0351c621be0150635f75462: [Node 22 test receipt](https://github.com/Pierreg99/CryoPG-CSS-LAB-HTML-SVG/actions/runs/49407866575/job/152074829183) reported 40 passed tests, no failures. 29 distinct phases had explicitly named assertions (some tests cover several phases). [Browser CI](https://github.com/Pierreg99/CryoPG-CSS-LAB-HTML-SVG/actions/runs/49407866696) and all observed push/PR quality runs succeeded. All 100 source targets in candidate d02b5f8b6d048c353223354bbf2d68f544998eee were individually checked against the Git tree. New [per-phase source tests](../../tests/phase-source.test.mjs) independently test each nonempty target and selected structural markers. New [upgrade tests](../../tests/project-upgrade.test.mjs) add 7 tagged functional checks; [browser tests](../../tests/browser.mjs) add project/vector interactions. Execution of new candidate is pending at authoring.

| Phase | Objective | Source checked | Baseline named functional assertion | Candidate additional assertion |
|---|---|---|---|---|
| 001 | Repository baseline / Repository-Basis | EXISTS `README.md` | No isolated named receipt | Individual target check configured |
| 002 | Branch policy / Branch-Regeln | EXISTS `README.md` | No isolated named receipt | Structural marker configured |
| 003 | Runtime selection / Laufzeitwahl | EXISTS `README.md` | No isolated named receipt | Structural marker configured |
| 004 | Directory architecture / Verzeichnisstruktur | EXISTS `README.md` | No isolated named receipt | Structural marker configured |
| 005 | Package contracts / Paketverträge | EXISTS `README.md` | No isolated named receipt | Individual target check configured |
| 006 | Coding rules / Codierregeln | EXISTS `README.md` | No isolated named receipt | Structural marker configured |
| 007 | Local server / Lokaler Server | EXISTS `README.md` | No isolated named receipt | Structural marker configured |
| 008 | Security model / Sicherheitsmodell | EXISTS `README.md` | No isolated named receipt | Individual target check configured |
| 009 | Link audit / Linkprüfung | EXISTS `README.md` | No isolated named receipt | Structural marker configured |
| 010 | Initial integration / Erste Integration | EXISTS `README.md` | No isolated named receipt | Structural marker configured |
| 011 | Document structure / Dokumentstruktur | EXISTS `packages/cryo-html-components/index.mjs` | PASS at baseline | Individual target check configured |
| 012 | Semantic landmarks / Semantische Bereiche | EXISTS `packages/cryo-html-components/index.mjs` | PASS at baseline | Individual target check configured |
| 013 | Headings / Überschriften | EXISTS `packages/cryo-html-components/index.mjs` | PASS at baseline | Individual target check configured |
| 014 | Lists / Listen | EXISTS `studio/advanced.html` | PASS at baseline | Individual target check configured |
| 015 | Forms / Formulare | EXISTS `packages/cryo-html-components/index.mjs` | No isolated named receipt | Structural marker configured |
| 016 | Labels / Beschriftungen | EXISTS `packages/cryo-html-components/index.mjs` | No isolated named receipt | Structural marker configured |
| 017 | Native details / Native Details | EXISTS `packages/cryo-html-components/index.mjs` | No isolated named receipt | Functional check configured |
| 018 | Native buttons / Native Buttons | EXISTS `packages/cryo-html-components/index.mjs` | PASS at baseline | Individual target check configured |
| 019 | Progress indicators / Fortschritt | EXISTS `packages/cryo-html-components/index.mjs` | No isolated named receipt | Structural marker configured |
| 020 | HTML source export / HTML-Export | EXISTS `packages/cryo-html-components/index.mjs` | PASS at baseline | Individual target check configured |
| 021 | Reset / Reset | EXISTS `packages/cryo-css-core/index.css` | No isolated named receipt | Individual target check configured |
| 022 | Cascade layers / Kaskadenebenen | EXISTS `packages/cryo-css-core/index.css` | No isolated named receipt | Structural marker configured |
| 023 | Custom properties / CSS-Variablen | EXISTS `packages/cryo-css-core/index.css` | No isolated named receipt | Individual target check configured |
| 024 | Grid / Grid | EXISTS `packages/cryo-css-core/index.css` | PASS at baseline | Functional check configured |
| 025 | Flexbox / Flexbox | EXISTS `packages/cryo-css-core/index.css` | No isolated named receipt | Structural marker configured |
| 026 | Container queries / Container-Abfragen | EXISTS `packages/cryo-css-core/index.css` | No isolated named receipt | Individual target check configured |
| 027 | Logical properties / Logische Eigenschaften | EXISTS `packages/cryo-css-core/index.css` | No isolated named receipt | Individual target check configured |
| 028 | Responsive units / Responsive Einheiten | EXISTS `packages/cryo-css-core/index.css` | PASS at baseline | Individual target check configured |
| 029 | Focus styling / Fokusgestaltung | EXISTS `packages/cryo-css-core/index.css` | No isolated named receipt | Individual target check configured |
| 030 | CSS export / CSS-Export | EXISTS `packages/cryo-css-core/index.css` | PASS at baseline | Individual target check configured |
| 031 | ViewBox / ViewBox | EXISTS `packages/cryo-svg-engine/index.mjs` | No isolated named receipt | Structural marker configured |
| 032 | Paths / Pfade | EXISTS `packages/cryo-svg-engine/index.mjs` | PASS at baseline | Functional check configured |
| 033 | Shapes / Formen | EXISTS `packages/cryo-svg-engine/index.mjs` | PASS at baseline | Individual target check configured |
| 034 | Stroke / Konturen | EXISTS `packages/cryo-svg-engine/index.mjs` | PASS at baseline | Individual target check configured |
| 035 | Accessible titles / Zugängliche Titel | EXISTS `packages/cryo-svg-engine/index.mjs` | No isolated named receipt | Structural marker configured |
| 036 | XML escaping / XML-Escaping | EXISTS `packages/cryo-svg-engine/index.mjs` | PASS at baseline | Individual target check configured |
| 037 | Gradients / Verläufe | EXISTS `packages/cryo-svg-engine/index.mjs` | No isolated named receipt | Individual target check configured |
| 038 | Masks and filters / Masken und Filter | EXISTS `studio/advanced.html` | No isolated named receipt | Structural marker configured |
| 039 | Icon inventory / Icon-Inventar | EXISTS `packages/cryo-svg-engine/index.mjs` | No isolated named receipt | Individual target check configured |
| 040 | SVG export / SVG-Export | EXISTS `packages/cryo-svg-engine/index.mjs` | PASS at baseline | Individual target check configured |
| 041 | Color tokens / Farb-Tokens | EXISTS `packages/cryo-design-tokens/index.mjs` | PASS at baseline | Individual target check configured |
| 042 | Typography / Typografie | EXISTS `packages/cryo-design-tokens/index.mjs` | PASS at baseline | Individual target check configured |
| 043 | Spacing / Abstände | EXISTS `packages/cryo-css-core/index.css` | PASS at baseline | Individual target check configured |
| 044 | Radius / Rundungen | EXISTS `packages/cryo-design-tokens/index.mjs` | PASS at baseline | Individual target check configured |
| 045 | Theme adapters / Theme-Adapter | EXISTS `packages/cryo-design-tokens/index.mjs` | No isolated named receipt | Individual target check configured |
| 046 | Dark palette / Dunkle Palette | EXISTS `packages/cryo-design-tokens/index.mjs` | No isolated named receipt | Individual target check configured |
| 047 | Light palette / Helle Palette | EXISTS `packages/cryo-design-tokens/index.mjs` | No isolated named receipt | Individual target check configured |
| 048 | Contrast calculation / Kontrastberechnung | EXISTS `packages/cryo-design-tokens/index.mjs` | PASS at baseline | Individual target check configured |
| 049 | Component contracts / Komponentenverträge | EXISTS `docs/component-contracts.md` | PASS at baseline | Functional check configured |
| 050 | Token serialization / Token-Export | EXISTS `packages/cryo-design-tokens/index.mjs` | PASS at baseline | Functional check configured |
| 051 | Pulse / Puls | EXISTS `packages/cryo-motion/index.css` | No isolated named receipt | Individual target check configured |
| 052 | Slide / Verschiebung | EXISTS `packages/cryo-motion/index.css` | No isolated named receipt | Individual target check configured |
| 053 | Timing / Zeitsteuerung | EXISTS `packages/cryo-motion/index.css` | PASS at baseline | Functional check configured |
| 054 | Reduced motion / Reduzierte Bewegung | EXISTS `packages/cryo-motion/index.css` | PASS at baseline | Individual target check configured |
| 055 | Transitions / Übergänge | EXISTS `packages/cryo-motion/index.css` | No isolated named receipt | Individual target check configured |
| 056 | Gradient backgrounds / Farbverläufe | EXISTS `packages/cryo-motion/index.css` | No isolated named receipt | Individual target check configured |
| 057 | Neon borders / Neon-Ränder | EXISTS `packages/cryo-motion/index.css` | No isolated named receipt | Individual target check configured |
| 058 | Glass effect / Glaseffekt | EXISTS `packages/cryo-css-core/index.css` | No isolated named receipt | Individual target check configured |
| 059 | SVG morphing / SVG-Morphing | EXISTS `studio/advanced.mjs` | No isolated named receipt | Individual target check configured |
| 060 | Performance measurement / Leistungsmessung | EXISTS `studio/advanced.mjs` | No isolated named receipt | Structural marker configured |
| 061 | Module navigation / Modulnavigation | EXISTS `studio/studio.mjs` | No isolated named receipt | Individual target check configured |
| 062 | HTML playground / HTML-Labor | EXISTS `studio/studio.mjs` | No isolated named receipt | Individual target check configured |
| 063 | CSS playground / CSS-Labor | EXISTS `studio/studio.mjs` | No isolated named receipt | Individual target check configured |
| 064 | SVG icon factory / SVG-Icon-Fabrik | EXISTS `studio/studio.mjs` | No isolated named receipt | Individual target check configured |
| 065 | Theme builder / Theme-Builder | EXISTS `studio/studio.mjs` | No isolated named receipt | Structural marker configured |
| 066 | Motion builder / Animations-Builder | EXISTS `studio/studio.mjs` | PASS at baseline | Individual target check configured |
| 067 | Gradient builder / Verlaufs-Builder | EXISTS `studio/studio.mjs` | No isolated named receipt | Individual target check configured |
| 068 | Layout builder / Layout-Builder | EXISTS `studio/studio.mjs` | PASS at baseline | Individual target check configured |
| 069 | Source copy / Quelltext kopieren | EXISTS `studio/studio.mjs` | No isolated named receipt | Individual target check configured |
| 070 | Source download / Quelltext exportieren | EXISTS `studio/studio.mjs` | No isolated named receipt | Individual target check configured |
| 071 | Component gallery / Komponentengalerie | EXISTS `studio/index.html` | PASS at baseline | Functional check configured |
| 072 | Dashboard / Dashboard | EXISTS `studio/index.html` | No isolated named receipt | Individual target check configured |
| 073 | Game HUD / Spiel-HUD | EXISTS `studio/index.html` | No isolated named receipt | Individual target check configured |
| 074 | README badge / README-Badge | EXISTS `studio/index.html` | No isolated named receipt | Structural marker configured |
| 075 | README CTA linking / README-CTA-Verlinkung | EXISTS `studio/index.html` | No isolated named receipt | Structural marker configured |
| 076 | Landing page / Landingpage | EXISTS `studio/index.html` | PASS at baseline | Individual target check configured |
| 077 | Portfolio / Portfolio | EXISTS `studio/index.html` | PASS at baseline | Individual target check configured |
| 078 | Product template / Produktvorlage | EXISTS `studio/index.html` | PASS at baseline | Individual target check configured |
| 079 | Accessibility inspector / Barrierefreiheitsprüfung | EXISTS `studio/index.html` | No isolated named receipt | Structural marker configured |
| 080 | Mobile review / Mobile Prüfung | EXISTS `tests/browser.mjs` | No isolated named receipt | Structural marker configured |
| 081 | Orchestrator / Orchestrator | EXISTS `AGENTS.md` | No isolated named receipt | Individual target check configured |
| 082 | HTML architect / HTML-Architekt | EXISTS `AGENTS.md` | No isolated named receipt | Individual target check configured |
| 083 | CSS engineer / CSS-Entwickler | EXISTS `AGENTS.md` | No isolated named receipt | Individual target check configured |
| 084 | SVG engineer / SVG-Entwickler | EXISTS `AGENTS.md` | No isolated named receipt | Individual target check configured |
| 085 | Theme engineer / Theme-Entwickler | EXISTS `AGENTS.md` | No isolated named receipt | Individual target check configured |
| 086 | Motion engineer / Motion-Entwickler | EXISTS `AGENTS.md` | No isolated named receipt | Individual target check configured |
| 087 | QA agent / QA-Agent | EXISTS `AGENTS.md` | No isolated named receipt | Individual target check configured |
| 088 | Documentation agent / Dokumentationsagent | EXISTS `AGENTS.md` | No isolated named receipt | Individual target check configured |
| 089 | Release agent / Release-Agent | EXISTS `AGENTS.md` | No isolated named receipt | Individual target check configured |
| 090 | Bilingual review / Zweisprachige Prüfung | EXISTS `docs/release-evidence.md` | No isolated named receipt | Structural marker configured |
| 091 | Unit tests / Unit-Tests | EXISTS `.github/workflows/ci.yml` | No isolated named receipt | Structural marker configured |
| 092 | Negative input tests / Negativtests | EXISTS `.github/workflows/ci.yml` | No isolated named receipt | Individual target check configured |
| 093 | Syntax checks / Syntaxprüfung | EXISTS `.github/workflows/ci.yml` | No isolated named receipt | Individual target check configured |
| 094 | Link checks / Linkprüfung | EXISTS `.github/workflows/ci.yml` | No isolated named receipt | Individual target check configured |
| 095 | HTTP smoke / HTTP-Kurztest | EXISTS `.github/workflows/ci.yml` | No isolated named receipt | Structural marker configured |
| 096 | Browser keyboard review / Browser-Tastaturprüfung | EXISTS `tests/browser.mjs` | No isolated named receipt | Structural marker configured |
| 097 | Cross-browser tests / Browserübergreifende Tests | EXISTS `.github/workflows/browser.yml` | No isolated named receipt | Structural marker configured |
| 098 | Visual regression / Visuelle Regression | EXISTS `docs/release-evidence.md` | No isolated named receipt | Structural marker configured |
| 099 | Pages deployment / Pages-Bereitstellung | EXISTS `.github/workflows/ci.yml` | No isolated named receipt | Structural marker configured |
| 100 | Release evidence / Release-Nachweis | EXISTS `docs/release-evidence.md` | No isolated named receipt | Individual target check configured |

No phase is declared fully accepted solely from these checks. Full manual accessibility, approved screenshot baseline, physical-device review, deployment and release approval remain open. / Kein vollständiger Phasenabschluss allein aufgrund dieser Prüfungen; manuelle Abnahme, freigegebene Referenzbilder, reale Geräte, Deployment und Release-Freigabe bleiben offen.
