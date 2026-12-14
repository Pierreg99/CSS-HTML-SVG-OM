# Lesson: Vector composition / Lektion: Vektorkomposition

Open the [composer](../studio/composer.html) using the local server. / Den [Composer](../studio/composer.html) über den lokalen Server öffnen.

**Exercise / Übung:** Create a three-layer icon with a circle at (160,100), diamond at (160,100) and rectangle at (120,100). Vary size and color, remove one layer, undo, export JSON, reimport it, then export SVG. / Ein Icon aus drei Ebenen erstellen, Größen und Farben variieren, eine Ebene entfernen, rückgängig machen, JSON exportieren und erneut importieren, anschließend SVG exportieren.

**Acceptance / Abnahme:** Three shapes reappear after JSON round trip, exported SVG has a title and no script elements. Try invalid geometry and an unknown shape; import must fail without changing the preview. / Drei Formen bleiben erhalten, SVG enthält einen Titel und keine Skripte. Ungültige Geometrie und unbekannte Form müssen ohne Änderung der Vorschau abgelehnt werden.

[Engine implementation](../packages/cryo-svg-engine/composer.mjs) · [Negative tests](../tests/composer.test.mjs).
