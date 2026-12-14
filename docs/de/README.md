# Deutsche Engineering-Anleitung

[Start](../../README.md) · [English](../en/README.md) · [Lehrplan](../../masterclass/README.md)

Installiere Node.js ab Version 22. Führe im Repository `npm test`, `npm run check` und `npm start` aus. Öffne http://localhost:4173/studio/. Wähle ein Modul, ändere die Regler und kopiere oder exportiere den Quelltext. HTML- und SVG-Texte werden maskiert; nur vorgegebene SVG-Formen werden angezeigt. Führe keinen beliebigen eingefügten Code aus.

## Labore

- **HTML:** Semantische Elemente und Formulare.
- **CSS:** Moderne Layouts und Gestaltung.
- **SVG:** Vektorformen und Icons.
- **Theme:** Design-Tokens und Farbsysteme.
- **Motion:** Animationen mit reduzierter Bewegung.
- **Components:** Komponentengalerie.
- **Gradient:** Hintergrundgenerator.
- **Layout:** Raster und responsive Layouts.
- **Dashboard:** Kennzahlen-Vorschau.
- **HUD:** Spielanzeigen.
- **README:** Badge-Generator.
- **Accessibility:** Farbkontrastprüfung.
- **Templates:** Website-Vorlagen.

## Prüfung

Führe die Tests aus und prüfe Fokusreihenfolge, Layout bei 320 Pixeln, reduzierte Bewegung und Tastaturbedienung manuell. Der Kontrastprüfer bewertet nur ein Farbpaar, keine vollständige WCAG-Konformität. Pages benötigt Konfiguration und einen manuellen Workflow-Aufruf auf main. Veröffentlichung erst nach Prüfung der CI und offenen Phasen.

## Erweiterte Labore

[Erweiterte CSS- und SVG-Demo](../../studio/advanced.html) · [Komponentenverträge](../component-contracts.md) · [Freigabenachweise](../release-evidence.md). Lokale Browserprüfung: `npm install --no-save --package-lock=false playwright@1.58.2`, `npx playwright install`, `node tests/browser.mjs`. Screenshots sind noch keine historischen Referenzbilder.


## Erweiterte Studios

[Path Studio](../../studio/path-studio.html) · [Design Token Studio](../../studio/token-studio.html) · [DE/EN Masterclass](../../masterclass/path-token.md)

## Website- und Animationswerkstatt

[Praxislektion DE/EN](../../masterclass/project-animation.md) — Projektbibliothek, Drag-and-drop, Keyframes, Vektor- und Token-Import.

[Erweiterte Projektwerkstatt DE/EN](../../masterclass/project-upgrade.md) — undo/redo, revision recovery, design packs, vector tools and animation easing.
