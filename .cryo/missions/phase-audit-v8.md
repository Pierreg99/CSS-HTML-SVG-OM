# Individual phase evidence v8 / Einzelnachweise v8

Baseline [PR #6 unit log](https://github.com/Pierreg99/CryoPG-CSS-LAB-HTML-SVG/actions/runs/49408589193/job/152077364259): 148 tests passed, zero failed, 100 structural checks and 30 distinct named functional phase assertions at e8a9074d3a887253d3d1110079be12fe7def5c67. [Browser CI](https://github.com/Pierreg99/CryoPG-CSS-LAB-HTML-SVG/actions/runs/49408589135) passed. Main 6ed0380ba87ee0e47b75c8e037fb606de45d4144 quality and browser runs also passed. All 100 source targets rechecked against candidate tree 0b477155de480384e108f16cb5ce6bf48dd14eac. v8 adds 9 named unit and 11 named browser phase checks; these are configured, not yet observed. Other workspace tests cover new functionality outside the original phase naming. Remaining 50 phases still need isolated functional evidence; no phase is fully accepted solely by these assertions.

| Phase | Objective | Source checked | Baseline named functional assertion | Candidate check |
|---|---|---|---|---|
| 001 | Repository baseline / Repository-Basis | EXISTS `README.md` | No named receipt | Existing source check; further functional review as applicable |
| 002 | Branch policy / Branch-Regeln | EXISTS `README.md` | No named receipt | Existing source check; further functional review as applicable |
| 003 | Runtime selection / Laufzeitwahl | EXISTS `README.md` | No named receipt | Existing source check; further functional review as applicable |
| 004 | Directory architecture / Verzeichnisstruktur | EXISTS `README.md` | No named receipt | Existing source check; further functional review as applicable |
| 005 | Package contracts / Paketverträge | EXISTS `README.md` | No named receipt | Existing source check; further functional review as applicable |
| 006 | Coding rules / Codierregeln | EXISTS `README.md` | No named receipt | Existing source check; further functional review as applicable |
| 007 | Local server / Lokaler Server | EXISTS `README.md` | No named receipt | Existing source check; further functional review as applicable |
| 008 | Security model / Sicherheitsmodell | EXISTS `README.md` | No named receipt | Existing source check; further functional review as applicable |
| 009 | Link audit / Linkprüfung | EXISTS `README.md` | No named receipt | Existing source check; further functional review as applicable |
| 010 | Initial integration / Erste Integration | EXISTS `README.md` | No named receipt | Existing source check; further functional review as applicable |
| 011 | Document structure / Dokumentstruktur | EXISTS `packages/cryo-html-components/index.mjs` | PASS at baseline | Existing source check; further functional review as applicable |
| 012 | Semantic landmarks / Semantische Bereiche | EXISTS `packages/cryo-html-components/index.mjs` | PASS at baseline | Existing source check; further functional review as applicable |
| 013 | Headings / Überschriften | EXISTS `packages/cryo-html-components/index.mjs` | PASS at baseline | Existing source check; further functional review as applicable |
| 014 | Lists / Listen | EXISTS `studio/advanced.html` | PASS at baseline | Existing source check; further functional review as applicable |
| 015 | Forms / Formulare | EXISTS `packages/cryo-html-components/index.mjs` | No named receipt | New browser check |
| 016 | Labels / Beschriftungen | EXISTS `packages/cryo-html-components/index.mjs` | No named receipt | New browser check |
| 017 | Native details / Native Details | EXISTS `packages/cryo-html-components/index.mjs` | PASS at baseline | Existing source check; further functional review as applicable |
| 018 | Native buttons / Native Buttons | EXISTS `packages/cryo-html-components/index.mjs` | PASS at baseline | Existing source check; further functional review as applicable |
| 019 | Progress indicators / Fortschritt | EXISTS `packages/cryo-html-components/index.mjs` | No named receipt | New browser check |
| 020 | HTML source export / HTML-Export | EXISTS `packages/cryo-html-components/index.mjs` | PASS at baseline | Existing source check; further functional review as applicable |
| 021 | Reset / Reset | EXISTS `packages/cryo-css-core/index.css` | No named receipt | Existing source check; further functional review as applicable |
| 022 | Cascade layers / Kaskadenebenen | EXISTS `packages/cryo-css-core/index.css` | No named receipt | Existing source check; further functional review as applicable |
| 023 | Custom properties / CSS-Variablen | EXISTS `packages/cryo-css-core/index.css` | No named receipt | Existing source check; further functional review as applicable |
| 024 | Grid / Grid | EXISTS `packages/cryo-css-core/index.css` | PASS at baseline | Existing source check; further functional review as applicable |
| 025 | Flexbox / Flexbox | EXISTS `packages/cryo-css-core/index.css` | No named receipt | New browser check |
| 026 | Container queries / Container-Abfragen | EXISTS `packages/cryo-css-core/index.css` | No named receipt | New browser check |
| 027 | Logical properties / Logische Eigenschaften | EXISTS `packages/cryo-css-core/index.css` | No named receipt | Existing source check; further functional review as applicable |
| 028 | Responsive units / Responsive Einheiten | EXISTS `packages/cryo-css-core/index.css` | PASS at baseline | Existing source check; further functional review as applicable |
| 029 | Focus styling / Fokusgestaltung | EXISTS `packages/cryo-css-core/index.css` | No named receipt | Existing source check; further functional review as applicable |
| 030 | CSS export / CSS-Export | EXISTS `packages/cryo-css-core/index.css` | PASS at baseline | Existing source check; further functional review as applicable |
| 031 | ViewBox / ViewBox | EXISTS `packages/cryo-svg-engine/index.mjs` | No named receipt | New unit check |
| 032 | Paths / Pfade | EXISTS `packages/cryo-svg-engine/index.mjs` | PASS at baseline | Existing source check; further functional review as applicable |
| 033 | Shapes / Formen | EXISTS `packages/cryo-svg-engine/index.mjs` | PASS at baseline | Existing source check; further functional review as applicable |
| 034 | Stroke / Konturen | EXISTS `packages/cryo-svg-engine/index.mjs` | PASS at baseline | Existing source check; further functional review as applicable |
| 035 | Accessible titles / Zugängliche Titel | EXISTS `packages/cryo-svg-engine/index.mjs` | No named receipt | New unit check |
| 036 | XML escaping / XML-Escaping | EXISTS `packages/cryo-svg-engine/index.mjs` | PASS at baseline | Existing source check; further functional review as applicable |
| 037 | Gradients / Verläufe | EXISTS `packages/cryo-svg-engine/index.mjs` | No named receipt | New browser check |
| 038 | Masks and filters / Masken und Filter | EXISTS `studio/advanced.html` | No named receipt | Existing source check; further functional review as applicable |
| 039 | Icon inventory / Icon-Inventar | EXISTS `packages/cryo-svg-engine/index.mjs` | No named receipt | Existing source check; further functional review as applicable |
| 040 | SVG export / SVG-Export | EXISTS `packages/cryo-svg-engine/index.mjs` | PASS at baseline | Existing source check; further functional review as applicable |
| 041 | Color tokens / Farb-Tokens | EXISTS `packages/cryo-design-tokens/index.mjs` | PASS at baseline | Existing source check; further functional review as applicable |
| 042 | Typography / Typografie | EXISTS `packages/cryo-design-tokens/index.mjs` | PASS at baseline | Existing source check; further functional review as applicable |
| 043 | Spacing / Abstände | EXISTS `packages/cryo-css-core/index.css` | PASS at baseline | Existing source check; further functional review as applicable |
| 044 | Radius / Rundungen | EXISTS `packages/cryo-design-tokens/index.mjs` | PASS at baseline | Existing source check; further functional review as applicable |
| 045 | Theme adapters / Theme-Adapter | EXISTS `packages/cryo-design-tokens/index.mjs` | No named receipt | New unit check |
| 046 | Dark palette / Dunkle Palette | EXISTS `packages/cryo-design-tokens/index.mjs` | No named receipt | New unit check |
| 047 | Light palette / Helle Palette | EXISTS `packages/cryo-design-tokens/index.mjs` | No named receipt | New unit check |
| 048 | Contrast calculation / Kontrastberechnung | EXISTS `packages/cryo-design-tokens/index.mjs` | PASS at baseline | Existing source check; further functional review as applicable |
| 049 | Component contracts / Komponentenverträge | EXISTS `docs/component-contracts.md` | PASS at baseline | Existing source check; further functional review as applicable |
| 050 | Token serialization / Token-Export | EXISTS `packages/cryo-design-tokens/index.mjs` | PASS at baseline | Existing source check; further functional review as applicable |
| 051 | Pulse / Puls | EXISTS `packages/cryo-motion/index.css` | No named receipt | Existing source check; further functional review as applicable |
| 052 | Slide / Verschiebung | EXISTS `packages/cryo-motion/index.css` | No named receipt | Existing source check; further functional review as applicable |
| 053 | Timing / Zeitsteuerung | EXISTS `packages/cryo-motion/index.css` | PASS at baseline | Existing source check; further functional review as applicable |
| 054 | Reduced motion / Reduzierte Bewegung | EXISTS `packages/cryo-motion/index.css` | PASS at baseline | Existing source check; further functional review as applicable |
| 055 | Transitions / Übergänge | EXISTS `packages/cryo-motion/index.css` | No named receipt | Existing source check; further functional review as applicable |
| 056 | Gradient backgrounds / Farbverläufe | EXISTS `packages/cryo-motion/index.css` | No named receipt | New browser check |
| 057 | Neon borders / Neon-Ränder | EXISTS `packages/cryo-motion/index.css` | No named receipt | Existing source check; further functional review as applicable |
| 058 | Glass effect / Glaseffekt | EXISTS `packages/cryo-css-core/index.css` | No named receipt | Existing source check; further functional review as applicable |
| 059 | SVG morphing / SVG-Morphing | EXISTS `studio/advanced.mjs` | No named receipt | Existing source check; further functional review as applicable |
| 060 | Performance measurement / Leistungsmessung | EXISTS `studio/advanced.mjs` | No named receipt | Existing source check; further functional review as applicable |
| 061 | Module navigation / Modulnavigation | EXISTS `studio/studio.mjs` | No named receipt | Existing source check; further functional review as applicable |
| 062 | HTML playground / HTML-Labor | EXISTS `studio/studio.mjs` | No named receipt | Existing source check; further functional review as applicable |
| 063 | CSS playground / CSS-Labor | EXISTS `studio/studio.mjs` | No named receipt | Existing source check; further functional review as applicable |
| 064 | SVG icon factory / SVG-Icon-Fabrik | EXISTS `studio/studio.mjs` | No named receipt | New unit check |
| 065 | Theme builder / Theme-Builder | EXISTS `studio/studio.mjs` | No named receipt | Existing source check; further functional review as applicable |
| 066 | Motion builder / Animations-Builder | EXISTS `studio/studio.mjs` | PASS at baseline | Existing source check; further functional review as applicable |
| 067 | Gradient builder / Verlaufs-Builder | EXISTS `studio/studio.mjs` | No named receipt | New browser check |
| 068 | Layout builder / Layout-Builder | EXISTS `studio/studio.mjs` | PASS at baseline | Existing source check; further functional review as applicable |
| 069 | Source copy / Quelltext kopieren | EXISTS `studio/studio.mjs` | No named receipt | Existing source check; further functional review as applicable |
| 070 | Source download / Quelltext exportieren | EXISTS `studio/studio.mjs` | No named receipt | Existing source check; further functional review as applicable |
| 071 | Component gallery / Komponentengalerie | EXISTS `studio/index.html` | PASS at baseline | Existing source check; further functional review as applicable |
| 072 | Dashboard / Dashboard | EXISTS `studio/index.html` | No named receipt | New browser check |
| 073 | Game HUD / Spiel-HUD | EXISTS `studio/index.html` | No named receipt | New browser check |
| 074 | README badge / README-Badge | EXISTS `studio/index.html` | No named receipt | New unit check |
| 075 | README CTA linking / README-CTA-Verlinkung | EXISTS `studio/index.html` | No named receipt | New unit check |
| 076 | Landing page / Landingpage | EXISTS `studio/index.html` | PASS at baseline | Existing source check; further functional review as applicable |
| 077 | Portfolio / Portfolio | EXISTS `studio/index.html` | PASS at baseline | Existing source check; further functional review as applicable |
| 078 | Product template / Produktvorlage | EXISTS `studio/index.html` | PASS at baseline | Existing source check; further functional review as applicable |
| 079 | Accessibility inspector / Barrierefreiheitsprüfung | EXISTS `studio/index.html` | No named receipt | New browser check |
| 080 | Mobile review / Mobile Prüfung | EXISTS `tests/browser.mjs` | No named receipt | Existing source check; further functional review as applicable |
| 081 | Orchestrator / Orchestrator | EXISTS `AGENTS.md` | No named receipt | Existing source check; further functional review as applicable |
| 082 | HTML architect / HTML-Architekt | EXISTS `AGENTS.md` | No named receipt | Existing source check; further functional review as applicable |
| 083 | CSS engineer / CSS-Entwickler | EXISTS `AGENTS.md` | No named receipt | Existing source check; further functional review as applicable |
| 084 | SVG engineer / SVG-Entwickler | EXISTS `AGENTS.md` | No named receipt | Existing source check; further functional review as applicable |
| 085 | Theme engineer / Theme-Entwickler | EXISTS `AGENTS.md` | No named receipt | Existing source check; further functional review as applicable |
| 086 | Motion engineer / Motion-Entwickler | EXISTS `AGENTS.md` | No named receipt | Existing source check; further functional review as applicable |
| 087 | QA agent / QA-Agent | EXISTS `AGENTS.md` | No named receipt | Existing source check; further functional review as applicable |
| 088 | Documentation agent / Dokumentationsagent | EXISTS `AGENTS.md` | No named receipt | Existing source check; further functional review as applicable |
| 089 | Release agent / Release-Agent | EXISTS `AGENTS.md` | No named receipt | Existing source check; further functional review as applicable |
| 090 | Bilingual review / Zweisprachige Prüfung | EXISTS `docs/release-evidence.md` | No named receipt | Existing source check; further functional review as applicable |
| 091 | Unit tests / Unit-Tests | EXISTS `.github/workflows/ci.yml` | No named receipt | Existing source check; further functional review as applicable |
| 092 | Negative input tests / Negativtests | EXISTS `.github/workflows/ci.yml` | No named receipt | New unit check |
| 093 | Syntax checks / Syntaxprüfung | EXISTS `.github/workflows/ci.yml` | No named receipt | Existing source check; further functional review as applicable |
| 094 | Link checks / Linkprüfung | EXISTS `.github/workflows/ci.yml` | No named receipt | Existing source check; further functional review as applicable |
| 095 | HTTP smoke / HTTP-Kurztest | EXISTS `.github/workflows/ci.yml` | No named receipt | Existing source check; further functional review as applicable |
| 096 | Browser keyboard review / Browser-Tastaturprüfung | EXISTS `tests/browser.mjs` | No named receipt | Existing source check; further functional review as applicable |
| 097 | Cross-browser tests / Browserübergreifende Tests | EXISTS `.github/workflows/browser.yml` | No named receipt | Existing source check; further functional review as applicable |
| 098 | Visual regression / Visuelle Regression | EXISTS `docs/release-evidence.md` | No named receipt | Existing source check; further functional review as applicable |
| 099 | Pages deployment / Pages-Bereitstellung | EXISTS `.github/workflows/ci.yml` | No named receipt | Existing source check; further functional review as applicable |
| 100 | Release evidence / Release-Nachweis | EXISTS `docs/release-evidence.md` | No named receipt | Existing source check; further functional review as applicable |

DE: Strukturelle Existenzprüfung, einzelne funktionale Assertions und vollständige Abnahme sind getrennt. Manuelle Barrierefreiheit, Referenzbilder, reale Geräte, Deployment und Freigabe bleiben offen. [Unit tests](../../tests/workspace.test.mjs) · [Browser tests](../../tests/browser.mjs).
