# v8 cross-browser recovery / Browser-Wiederherstellung

Observed PR #7 commit 0563a218613c683f3af6fa207c1ae589600b2efe: [Node 22 job](https://github.com/Pierreg99/CryoPG-CSS-LAB-HTML-SVG/actions/runs/49415699720/job/152102527701) reports 166 tests passed, zero failed, 100 structural checks. [PR browser job](https://github.com/Pierreg99/CryoPG-CSS-LAB-HTML-SVG/actions/runs/49415699734/job/152102528851) and [push browser job](https://github.com/Pierreg99/CryoPG-CSS-LAB-HTML-SVG/actions/runs/49415691417/job/152102497549) both failed at Firefox drag/drop (line 187: expected parent null; timeout 30000ms). Chromium and WebKit completed the ZIP byte/CRC, nested drag/drop, SVG split/join, timeline sampling and concurrent IndexedDB sequence. Firefox did not reach subsequent assertions. Four new named phase checks 023, 057, 058, 065 passed on all three engines. Phase 029 retains its earlier green baseline receipt at 7d93cfa; it was not reached on Firefox at 0563a218. Thus 67 distinct phases have limited observed functional assertions, 33 lack named receipts. PR #7 was externally merged; recovery branch starts from main f6ca101e09a704afe841f06f6849a3660cec65ae. PR #8 remains untouched.

Candidate 34c79544f2588cae94a2d827eda9bf13d2b91a4e uses separate native drag grips, explicit drop effect and multi-move pointer sequence without bypassing drag/drop. Root cause of Firefox event delivery is not independently reproduced locally. Adds page duplication and reverse-oriented join, two unit tests, four named browser checks (007/008/095/096). All 100 source targets checked against candidate tree. New CI pending at authoring. No release or merge approval implied.

| Phase | Objective | Source checked | Observed named assertion | Candidate |
|---|---|---|---|---|
| 001 | Repository baseline / Repository-Basis | EXISTS `README.md` | No named receipt | Existing evidence / further review |
| 002 | Branch policy / Branch-Regeln | EXISTS `README.md` | No named receipt | Existing evidence / further review |
| 003 | Runtime selection / Laufzeitwahl | EXISTS `README.md` | No named receipt | Existing evidence / further review |
| 004 | Directory architecture / Verzeichnisstruktur | EXISTS `README.md` | No named receipt | Existing evidence / further review |
| 005 | Package contracts / Paketverträge | EXISTS `README.md` | No named receipt | Existing evidence / further review |
| 006 | Coding rules / Codierregeln | EXISTS `README.md` | No named receipt | Existing evidence / further review |
| 007 | Local server / Lokaler Server | EXISTS `README.md` | No named receipt | New browser check; pending |
| 008 | Security model / Sicherheitsmodell | EXISTS `README.md` | No named receipt | New browser check; pending |
| 009 | Link audit / Linkprüfung | EXISTS `README.md` | No named receipt | Existing evidence / further review |
| 010 | Initial integration / Erste Integration | EXISTS `README.md` | No named receipt | Existing evidence / further review |
| 011 | Document structure / Dokumentstruktur | EXISTS `packages/cryo-html-components/index.mjs` | PASS — unit | Existing evidence / further review |
| 012 | Semantic landmarks / Semantische Bereiche | EXISTS `packages/cryo-html-components/index.mjs` | PASS — unit | Existing evidence / further review |
| 013 | Headings / Überschriften | EXISTS `packages/cryo-html-components/index.mjs` | PASS — unit | Existing evidence / further review |
| 014 | Lists / Listen | EXISTS `studio/advanced.html` | PASS — unit | Existing evidence / further review |
| 015 | Forms / Formulare | EXISTS `packages/cryo-html-components/index.mjs` | PASS — three browser engines | Existing evidence / further review |
| 016 | Labels / Beschriftungen | EXISTS `packages/cryo-html-components/index.mjs` | PASS — three browser engines | Existing evidence / further review |
| 017 | Native details / Native Details | EXISTS `packages/cryo-html-components/index.mjs` | PASS — unit | Existing evidence / further review |
| 018 | Native buttons / Native Buttons | EXISTS `packages/cryo-html-components/index.mjs` | PASS — unit | Existing evidence / further review |
| 019 | Progress indicators / Fortschritt | EXISTS `packages/cryo-html-components/index.mjs` | PASS — three browser engines | Existing evidence / further review |
| 020 | HTML source export / HTML-Export | EXISTS `packages/cryo-html-components/index.mjs` | PASS — unit | Existing evidence / further review |
| 021 | Reset / Reset | EXISTS `packages/cryo-css-core/index.css` | PASS — three browser engines | Existing evidence / further review |
| 022 | Cascade layers / Kaskadenebenen | EXISTS `packages/cryo-css-core/index.css` | No named receipt | Existing evidence / further review |
| 023 | Custom properties / CSS-Variablen | EXISTS `packages/cryo-css-core/index.css` | PASS — three browser engines | Existing evidence / further review |
| 024 | Grid / Grid | EXISTS `packages/cryo-css-core/index.css` | PASS — unit | Existing evidence / further review |
| 025 | Flexbox / Flexbox | EXISTS `packages/cryo-css-core/index.css` | PASS — three browser engines | Existing evidence / further review |
| 026 | Container queries / Container-Abfragen | EXISTS `packages/cryo-css-core/index.css` | PASS — three browser engines | Existing evidence / further review |
| 027 | Logical properties / Logische Eigenschaften | EXISTS `packages/cryo-css-core/index.css` | PASS — three browser engines | Existing evidence / further review |
| 028 | Responsive units / Responsive Einheiten | EXISTS `packages/cryo-css-core/index.css` | PASS — unit | Existing evidence / further review |
| 029 | Focus styling / Fokusgestaltung | EXISTS `packages/cryo-css-core/index.css` | PASS — earlier green baseline | Existing evidence / further review |
| 030 | CSS export / CSS-Export | EXISTS `packages/cryo-css-core/index.css` | PASS — unit | Existing evidence / further review |
| 031 | ViewBox / ViewBox | EXISTS `packages/cryo-svg-engine/index.mjs` | PASS — unit | Existing evidence / further review |
| 032 | Paths / Pfade | EXISTS `packages/cryo-svg-engine/index.mjs` | PASS — unit | Existing evidence / further review |
| 033 | Shapes / Formen | EXISTS `packages/cryo-svg-engine/index.mjs` | PASS — unit | Existing evidence / further review |
| 034 | Stroke / Konturen | EXISTS `packages/cryo-svg-engine/index.mjs` | PASS — unit | Existing evidence / further review |
| 035 | Accessible titles / Zugängliche Titel | EXISTS `packages/cryo-svg-engine/index.mjs` | PASS — unit | Existing evidence / further review |
| 036 | XML escaping / XML-Escaping | EXISTS `packages/cryo-svg-engine/index.mjs` | PASS — unit | Existing evidence / further review |
| 037 | Gradients / Verläufe | EXISTS `packages/cryo-svg-engine/index.mjs` | PASS — three browser engines | Existing evidence / further review |
| 038 | Masks and filters / Masken und Filter | EXISTS `studio/advanced.html` | PASS — three browser engines | Existing evidence / further review |
| 039 | Icon inventory / Icon-Inventar | EXISTS `packages/cryo-svg-engine/index.mjs` | No named receipt | Existing evidence / further review |
| 040 | SVG export / SVG-Export | EXISTS `packages/cryo-svg-engine/index.mjs` | PASS — unit | Existing evidence / further review |
| 041 | Color tokens / Farb-Tokens | EXISTS `packages/cryo-design-tokens/index.mjs` | PASS — unit | Existing evidence / further review |
| 042 | Typography / Typografie | EXISTS `packages/cryo-design-tokens/index.mjs` | PASS — unit | Existing evidence / further review |
| 043 | Spacing / Abstände | EXISTS `packages/cryo-css-core/index.css` | PASS — unit | Existing evidence / further review |
| 044 | Radius / Rundungen | EXISTS `packages/cryo-design-tokens/index.mjs` | PASS — unit | Existing evidence / further review |
| 045 | Theme adapters / Theme-Adapter | EXISTS `packages/cryo-design-tokens/index.mjs` | PASS — unit | Existing evidence / further review |
| 046 | Dark palette / Dunkle Palette | EXISTS `packages/cryo-design-tokens/index.mjs` | PASS — unit | Existing evidence / further review |
| 047 | Light palette / Helle Palette | EXISTS `packages/cryo-design-tokens/index.mjs` | PASS — unit | Existing evidence / further review |
| 048 | Contrast calculation / Kontrastberechnung | EXISTS `packages/cryo-design-tokens/index.mjs` | PASS — unit | Existing evidence / further review |
| 049 | Component contracts / Komponentenverträge | EXISTS `docs/component-contracts.md` | PASS — unit | Existing evidence / further review |
| 050 | Token serialization / Token-Export | EXISTS `packages/cryo-design-tokens/index.mjs` | PASS — unit | Existing evidence / further review |
| 051 | Pulse / Puls | EXISTS `packages/cryo-motion/index.css` | PASS — three browser engines | Existing evidence / further review |
| 052 | Slide / Verschiebung | EXISTS `packages/cryo-motion/index.css` | PASS — three browser engines | Existing evidence / further review |
| 053 | Timing / Zeitsteuerung | EXISTS `packages/cryo-motion/index.css` | PASS — unit | Existing evidence / further review |
| 054 | Reduced motion / Reduzierte Bewegung | EXISTS `packages/cryo-motion/index.css` | PASS — unit | Existing evidence / further review |
| 055 | Transitions / Übergänge | EXISTS `packages/cryo-motion/index.css` | PASS — three browser engines | Existing evidence / further review |
| 056 | Gradient backgrounds / Farbverläufe | EXISTS `packages/cryo-motion/index.css` | PASS — three browser engines | Existing evidence / further review |
| 057 | Neon borders / Neon-Ränder | EXISTS `packages/cryo-motion/index.css` | PASS — three browser engines | Existing evidence / further review |
| 058 | Glass effect / Glaseffekt | EXISTS `packages/cryo-css-core/index.css` | PASS — three browser engines | Existing evidence / further review |
| 059 | SVG morphing / SVG-Morphing | EXISTS `studio/advanced.mjs` | PASS — three browser engines | Existing evidence / further review |
| 060 | Performance measurement / Leistungsmessung | EXISTS `studio/advanced.mjs` | PASS — three browser engines | Existing evidence / further review |
| 061 | Module navigation / Modulnavigation | EXISTS `studio/studio.mjs` | PASS — three browser engines | Existing evidence / further review |
| 062 | HTML playground / HTML-Labor | EXISTS `studio/studio.mjs` | PASS — three browser engines | Existing evidence / further review |
| 063 | CSS playground / CSS-Labor | EXISTS `studio/studio.mjs` | PASS — three browser engines | Existing evidence / further review |
| 064 | SVG icon factory / SVG-Icon-Fabrik | EXISTS `studio/studio.mjs` | PASS — unit | Existing evidence / further review |
| 065 | Theme builder / Theme-Builder | EXISTS `studio/studio.mjs` | PASS — three browser engines | Existing evidence / further review |
| 066 | Motion builder / Animations-Builder | EXISTS `studio/studio.mjs` | PASS — unit | Existing evidence / further review |
| 067 | Gradient builder / Verlaufs-Builder | EXISTS `studio/studio.mjs` | PASS — three browser engines | Existing evidence / further review |
| 068 | Layout builder / Layout-Builder | EXISTS `studio/studio.mjs` | PASS — unit | Existing evidence / further review |
| 069 | Source copy / Quelltext kopieren | EXISTS `studio/studio.mjs` | No named receipt | Existing evidence / further review |
| 070 | Source download / Quelltext exportieren | EXISTS `studio/studio.mjs` | PASS — three browser engines | Existing evidence / further review |
| 071 | Component gallery / Komponentengalerie | EXISTS `studio/index.html` | PASS — unit | Existing evidence / further review |
| 072 | Dashboard / Dashboard | EXISTS `studio/index.html` | PASS — three browser engines | Existing evidence / further review |
| 073 | Game HUD / Spiel-HUD | EXISTS `studio/index.html` | PASS — three browser engines | Existing evidence / further review |
| 074 | README badge / README-Badge | EXISTS `studio/index.html` | PASS — unit | Existing evidence / further review |
| 075 | README CTA linking / README-CTA-Verlinkung | EXISTS `studio/index.html` | PASS — unit | Existing evidence / further review |
| 076 | Landing page / Landingpage | EXISTS `studio/index.html` | PASS — unit | Existing evidence / further review |
| 077 | Portfolio / Portfolio | EXISTS `studio/index.html` | PASS — unit | Existing evidence / further review |
| 078 | Product template / Produktvorlage | EXISTS `studio/index.html` | PASS — unit | Existing evidence / further review |
| 079 | Accessibility inspector / Barrierefreiheitsprüfung | EXISTS `studio/index.html` | PASS — three browser engines | Existing evidence / further review |
| 080 | Mobile review / Mobile Prüfung | EXISTS `tests/browser.mjs` | No named receipt | Existing evidence / further review |
| 081 | Orchestrator / Orchestrator | EXISTS `AGENTS.md` | No named receipt | Existing evidence / further review |
| 082 | HTML architect / HTML-Architekt | EXISTS `AGENTS.md` | No named receipt | Existing evidence / further review |
| 083 | CSS engineer / CSS-Entwickler | EXISTS `AGENTS.md` | No named receipt | Existing evidence / further review |
| 084 | SVG engineer / SVG-Entwickler | EXISTS `AGENTS.md` | No named receipt | Existing evidence / further review |
| 085 | Theme engineer / Theme-Entwickler | EXISTS `AGENTS.md` | No named receipt | Existing evidence / further review |
| 086 | Motion engineer / Motion-Entwickler | EXISTS `AGENTS.md` | No named receipt | Existing evidence / further review |
| 087 | QA agent / QA-Agent | EXISTS `AGENTS.md` | No named receipt | Existing evidence / further review |
| 088 | Documentation agent / Dokumentationsagent | EXISTS `AGENTS.md` | No named receipt | Existing evidence / further review |
| 089 | Release agent / Release-Agent | EXISTS `AGENTS.md` | No named receipt | Existing evidence / further review |
| 090 | Bilingual review / Zweisprachige Prüfung | EXISTS `docs/release-evidence.md` | No named receipt | Existing evidence / further review |
| 091 | Unit tests / Unit-Tests | EXISTS `.github/workflows/ci.yml` | No named receipt | Existing evidence / further review |
| 092 | Negative input tests / Negativtests | EXISTS `.github/workflows/ci.yml` | PASS — unit | Existing evidence / further review |
| 093 | Syntax checks / Syntaxprüfung | EXISTS `.github/workflows/ci.yml` | No named receipt | Existing evidence / further review |
| 094 | Link checks / Linkprüfung | EXISTS `.github/workflows/ci.yml` | No named receipt | Existing evidence / further review |
| 095 | HTTP smoke / HTTP-Kurztest | EXISTS `.github/workflows/ci.yml` | No named receipt | New browser check; pending |
| 096 | Browser keyboard review / Browser-Tastaturprüfung | EXISTS `tests/browser.mjs` | No named receipt | New browser check; pending |
| 097 | Cross-browser tests / Browserübergreifende Tests | EXISTS `.github/workflows/browser.yml` | No named receipt | Existing evidence / further review |
| 098 | Visual regression / Visuelle Regression | EXISTS `docs/release-evidence.md` | No named receipt | Existing evidence / further review |
| 099 | Pages deployment / Pages-Bereitstellung | EXISTS `.github/workflows/ci.yml` | No named receipt | Existing evidence / further review |
| 100 | Release evidence / Release-Nachweis | EXISTS `docs/release-evidence.md` | No named receipt | Existing evidence / further review |

DE: 67 begrenzte funktionale Einzelnachweise, 33 ohne Einzelnachweis; vier weitere Prüfungen eingerichtet. Die vollständige Browser-Abnahme von 0563a218 ist fehlgeschlagen. Keine vollständige Phasenabnahme, kein Deployment und keine Freigabe visueller Referenzen.
