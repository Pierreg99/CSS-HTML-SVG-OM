# Vector Composer / Vektor-Editor

[Studio source](../studio/composer.html) · [Engine](../packages/cryo-svg-engine/composer.mjs) · [Tests](../tests/composer.test.mjs)

## English
Run npm start and open http://localhost:4173/studio/composer.html. Add a circle, rectangle or diamond, set center coordinates, color and size; remove layers or undo/redo. Download SVG or JSON. Paste JSON into the scene field and select Import JSON. The canvas is 320 × 200; shapes can extend past its edges. The engine allows at most 64 layers, 64 undo steps and 32 KiB JSON input (character limit). Unknown attributes are discarded. No arbitrary SVG/XML import, Bézier editing or external resources are supported.

## Deutsch
Mit npm start den lokalen Server starten und http://localhost:4173/studio/composer.html öffnen. Kreis, Rechteck oder Raute hinzufügen, Mittelpunkt, Größe und Farbe einstellen. Ebenen entfernen oder Änderungen rückgängig machen/wiederholen. SVG und JSON exportieren. JSON in das Szenenfeld einfügen und importieren. Die Zeichenfläche ist 320 × 200; Formen dürfen über den Rand hinausragen. Maximal 64 Ebenen und 64 Rückgängig-Schritte; JSON-Eingabe maximal 32768 Zeichen. Unbekannte Attribute werden verworfen. Kein beliebiger SVG/XML-Import, keine Bézier-Bearbeitung, keine externen Ressourcen.

## Acceptance / Abnahme
Unit tests cover bounds, escaping, round trip and history. Browser evidence is required for interaction, export and accessibility. Manual screen reader and visual baseline approval remain open. No production release is claimed.
