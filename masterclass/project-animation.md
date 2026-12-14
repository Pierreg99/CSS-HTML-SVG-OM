# Website, vector and animation workshop / Website-, Vektor- und Animationswerkstatt

## EN — build a portfolio

1. Run npm start and open http://localhost:4173/studio/project.html. Load the portfolio template.
2. Add a card, edit its heading and text. Drag the component to another position; repeat with the Move up/down controls.
3. Set desktop columns to three; the exported page falls back to one column below 600px.
4. In Path Studio select a layer. Scale around its bounding-box center, rotate or translate it, optionally snap coordinates. Undo an unwanted transform. Reverse a path or delete a segment. Out-of-canvas transforms are rejected; deletion can change the curve.
5. Export the path document JSON, paste its contents into the Project Studio vector input and import. Add a vector component.
6. In Design Token Studio export JSON; import in the project. Verify text contrast before publishing.
7. Mark a block animated. Add a midpoint, edit opacity, translation and scale; scrub the timeline. Reduced-motion preferences disable exported page animations.
8. Save under a unique project name. Reload the browser and restore it from the library. Export a JSON backup and a standalone HTML file. Open the HTML locally.

## DE — ein Portfolio erstellen

1. Starte npm start und öffne http://localhost:4173/studio/project.html. Lade die Portfolio-Vorlage.
2. Füge eine Karte hinzu und bearbeite Überschrift und Text. Ziehe die Komponente an eine andere Position; wiederhole dies mit den Verschiebeschaltflächen.
3. Stelle drei Desktop-Spalten ein; unter 600 Pixeln nutzt die exportierte Seite eine Spalte.
4. Wähle im Path Studio eine Ebene. Skaliere um die Mitte ihres Begrenzungsrahmens, rotiere oder verschiebe sie und aktiviere optional das Raster. Mache eine unerwünschte Transformation rückgängig. Kehre einen Pfad um oder lösche ein Segment. Transformationen außerhalb der Zeichenfläche werden abgewiesen; das Löschen kann die Kurvenform verändern.
5. Exportiere das Pfaddokument als JSON, füge dessen Inhalt in den Vektorimport des Project Studio ein und importiere ihn. Ergänze eine Vektorkomponente.
6. Exportiere JSON im Design Token Studio und importiere es im Projekt. Prüfe den Textkontrast vor Veröffentlichung.
7. Aktiviere die Animation eines Blocks. Ergänze einen mittleren Keyframe, bearbeite Transparenz, Verschiebung und Skalierung; bewege den Zeitregler. Reduzierte Bewegung deaktiviert die exportierten Seitenanimationen.
8. Speichere unter einem eindeutigen Projektnamen, lade den Browser neu und stelle das Projekt wieder her. Exportiere eine JSON-Sicherung und eine eigenständige HTML-Datei. Öffne HTML lokal.

## Acceptance / Abnahme

- Project roundtrip preserves component order, validated tokens, vector document and timeline. / Der Projektrundlauf erhält Reihenfolge, validierte Tokens, Vektordokument und Timeline.
- Invalid imports do not replace the current project. / Ungültige Importe ersetzen das aktuelle Projekt nicht.
- Keyboard controls provide an alternative to drag-and-drop. / Tastaturbedienbare Schaltflächen ersetzen Drag-and-drop.
- Verify 320px and desktop viewports and reduced motion. / 320 Pixel, Desktop und reduzierte Bewegung prüfen.

Scope: single-page, preset component builder; no arbitrary HTML import, cloud synchronization, full vector boolean operations or unrestricted multi-track animation editor. Local storage can be cleared; keep JSON backups. / Umfang: Einzelseite mit vorgegebenen Komponenten; kein beliebiger HTML-Import, keine Cloud-Synchronisation, vollständigen Vektor-Booleschen Operationen oder uneingeschränkter Mehrspur-Editor. Lokaler Speicher kann gelöscht werden; JSON-Sicherungen behalten.

[Project Studio](../studio/project.html) · [Path Studio](../studio/path-studio.html) · [Token Studio](../studio/token-studio.html) · [Unit tests](../tests/project.test.mjs).
