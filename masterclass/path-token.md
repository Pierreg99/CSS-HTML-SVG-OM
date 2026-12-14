# Path and design token engineering / Pfad- und Tokenentwicklung

[Path Studio](../studio/path-studio.html) · [Token Studio](../studio/token-studio.html) · [Tests](../tests/path-token.test.mjs)

## EN
Start npm start and open the studio links on localhost:4173. Select a path, split a segment at its midpoint, edit the shared anchor with numeric controls or drag a node. Add or duplicate a layer; reorder, hide and lock it. Unlock before geometry editing, undo a change, export JSON and SVG. Hidden layers are omitted from SVG. In Token Studio, choose a preset, change spacing, radius and font size, inspect three contrast ratios, test the native toggle and export CSS/JSON. Import JSON to reproduce the design.

## DE
Mit npm start den lokalen Server starten und die Studio-Links auf localhost:4173 öffnen. Einen Pfad auswählen, Segment am Mittelpunkt teilen, gemeinsamen Knoten per Zahlenfeldern oder Ziehen bearbeiten. Ebene hinzufügen oder duplizieren, Reihenfolge ändern, ausblenden und sperren. Vor Geometriebearbeitung entsperren, Änderung rückgängig machen, JSON und SVG exportieren. Unsichtbare Ebenen fehlen im SVG. Im Token Studio ein Preset wählen, Abstände, Rundung und Schriftgröße ändern, drei Kontrastwerte prüfen, den nativen Umschalter testen und CSS/JSON exportieren. JSON importieren, um das Design wiederherzustellen.

## Limits / Grenzen
16 path layers, 16 cubic segments each, numeric and pointer editing, C0 continuity (not automatic tangent smoothing), no arbitrary SVG import, no boolean geometry, no native-device or full WCAG certification. Lock prevents geometry/style editing and removal, not visibility/reordering. / 16 Pfadebenen, je 16 kubische Segmente, Zahlen- und Zeigerbedienung, C0-Stetigkeit (keine automatische Tangentenglättung), kein beliebiger SVG-Import, keine boolesche Geometrie, keine vollständige WCAG- oder Geräteabnahme. Sperre verhindert Geometrie-/Stiländerungen und Löschen, nicht Sichtbarkeit/Reihenfolge.
