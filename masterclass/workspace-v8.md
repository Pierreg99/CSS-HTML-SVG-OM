# Workspace v8 — practical masterclass / Praxis-Masterclass

## EN
1. Run npm start and open http://localhost:4173/studio/workspace.html. Add a page with a unique lowercase slug. Each exported page links to all other pages.
2. Select a group and add a card. Drag a leaf onto a group to nest it, or use the destination group selector and move buttons. Cycles, invalid parents and excessive depth are rejected.
3. Save a leaf to the design library and insert a copy on another page. Export/import library JSON to share tokens, vector document and reusable leaves without replacing the pages.
4. Assign a timeline to a component; assign another timeline to a second component with a delay. Use the global time slider to inspect track values and release the slider for a scrubbed preview. Replay CSS animations respects reduced motion.
5. Save a named workspace twice. Reload and load it from IndexedDB. Restore a previous revision into the editor; save to create a new revision. Ten prior revisions are retained.
6. Import a Path Studio document. Close the first path, or join the first two if their endpoint, stroke and visibility match. Exact cubic curve bounds exclude off-curve control-point extremes. This is not a general boolean geometry engine.
7. Download the website ZIP, extract into a folder, open index.html and check navigation. The archive includes every page, style.css, artwork.svg and workspace.json. No server runtime is necessary for the exported static site.

## DE
1. Starte npm start und öffne http://localhost:4173/studio/workspace.html. Ergänze eine Seite mit eindeutigem kleingeschriebenem Slug. Jede exportierte Seite verlinkt alle übrigen.
2. Wähle eine Gruppe und ergänze eine Karte. Ziehe eine Komponente auf eine Gruppe oder nutze Zielgruppenauswahl und Verschiebeschaltflächen. Zyklen, ungültige Eltern und zu tiefe Verschachtelung werden abgewiesen.
3. Speichere eine einzelne Komponente in der Designbibliothek und füge eine Kopie auf einer anderen Seite ein. Exportiere/importiere die Bibliothek als JSON, um Tokens, Vektor und wiederverwendbare Komponenten ohne Überschreiben der Seiten auszutauschen.
4. Weise zwei Komponenten getrennte Animationsspuren mit unterschiedlichen Verzögerungen zu. Prüfe Werte mit dem globalen Zeitregler und lasse ihn für eine zeitpunktgenaue Vorschau los. CSS-Wiedergabe respektiert reduzierte Bewegung.
5. Speichere einen benannten Workspace zweimal. Lade ihn nach Browserneustart aus IndexedDB. Stelle eine Vorversion im Editor wieder her; erneutes Speichern erzeugt eine neue Revision. Zehn Vorversionen bleiben erhalten.
6. Importiere ein Path-Studio-Dokument. Schließe den ersten Pfad oder verbinde die ersten beiden bei übereinstimmenden Endpunkten, Kontur und Sichtbarkeit. Exakte kubische Kurvengrenzen schließen außerhalb der Kurve liegende Kontrollpunkte aus. Keine allgemeine boolesche Geometrie-Engine.
7. Exportiere ZIP, entpacke und öffne index.html. Prüfe Navigation und CSS. Das Archiv enthält alle Seiten, style.css, artwork.svg und workspace.json. Die exportierte statische Website benötigt keine Server-Runtime.

## Limits / Grenzen
12 pages, 64 components per page, four parent levels, 32 independent tracks, 24 reusable leaves, 10 previous IndexedDB revisions, uncompressed ZIP. No cloud synchronization, arbitrary HTML import or general polygon boolean operations. / Keine Cloud-Synchronisierung, beliebiger HTML-Import oder allgemeinen booleschen Polygonoperationen. Browser storage can be cleared; keep JSON and ZIP backups.

[Workspace](../studio/workspace.html) · [Tests](../tests/workspace.test.mjs) · [Phase evidence](../.cryo/missions/phase-audit-v8.md).

## Page lifecycle and quality gate / Seitenverwaltung und Qualitätsprüfung

EN: Select a page, enter its new slug and title and apply the change. Verify navigation and animation targets follow the new slug. Remove a non-home page after confirmation; export the ZIP and verify the removed page is absent. The index slug cannot change and the home page cannot be removed. Use Tab to navigate the workspace controls, verify visible focus and run the complete browser audit. A passing isolated assertion does not supersede a failed full accessibility gate.

DE: Wähle eine Seite, gib neuen Slug und Titel ein und übernimm die Änderung. Prüfe Navigation und Animationsziele. Entferne nach Bestätigung eine Unterseite, exportiere die ZIP und prüfe, dass die entfernte Seite fehlt. Der Index-Slug und die Startseite bleiben geschützt. Navigiere mit Tab, prüfe sichtbaren Fokus und führe den vollständigen Browser-Audit aus. Ein einzelner erfolgreicher Test ersetzt keinen fehlgeschlagenen Barrierefreiheits-Audit.

[Evidence ledger](../.cryo/missions/phase-audit-v8-followup.md).

## Integration verification / Integrationsabnahme

EN: Separate the first vector path at interior anchor 1, inspect the two resulting paths, then join them. Original cubic control points must roundtrip exactly. Drag a nested component before the hero and back into its group; the moved node stays selected. Assign independent tracks with a 600ms delay to the second track, then scrub to 600ms and compare both samples. Save, reload and restore a revision. Export ZIP and verify both HTML pages, CSS, SVG and workspace JSON, including relative navigation. The browser test additionally checks CRC32 for downloaded entries and concurrent IndexedDB write ordering. No general boolean geometry or cloud sync is implied.

DE: Trenne den ersten Vektorpfad am inneren Anker 1 und verbinde die beiden Pfade wieder. Die kubischen Kontrollpunkte müssen exakt erhalten bleiben. Ziehe eine verschachtelte Komponente vor den Hero und zurück in die Gruppe; das verschobene Element bleibt ausgewählt. Weise unabhängige Spuren zu, verzögere die zweite um 600 ms und prüfe beide Werte bei 600 ms. Speichere, lade neu und stelle eine Revision wieder her. Exportiere ZIP und prüfe beide HTML-Seiten, CSS, SVG, Projekt-JSON und relative Navigation. Der Browsertest prüft zusätzlich CRC32 der tatsächlich heruntergeladenen Einträge und parallele IndexedDB-Schreibvorgänge. Allgemeine boolesche Geometrie und Cloud-Synchronisierung sind nicht enthalten.

[Observed evidence](../.cryo/missions/phase-audit-v8-verified.md).

## Drag recovery, page duplication and reverse joining / Ziehgriff, Seitenduplikation und gegenläufige Pfade

EN: Drag the grip next to a component rather than its selection button; use the existing move controls with a keyboard. Duplicate the active page to a unique slug and verify the cloned component tree and animation tracks; edits to the copy do not alter the original. Separate a path, reverse the second layer in the JSON document, and use the reverse-join operation to restore matching endpoints and cubic controls. The original Firefox failure was a timeout at the first drag state assertion; new tests must pass without skipping this assertion. The HTTP checks exercise the local server and its CSP, method restrictions and allowed routes.

DE: Ziehe den Griff neben der Komponente statt der Auswahl-Schaltfläche; nutze per Tastatur die vorhandenen Verschiebeschaltflächen. Dupliziere die aktive Seite mit eindeutigem Slug und prüfe Komponentenbaum und Animationsspuren; Änderungen der Kopie verändern das Original nicht. Trenne einen Pfad, kehre die Kontrollpunktreihenfolge der zweiten Ebene im JSON um und nutze die gegenläufige Verbindung. Der ursprüngliche Firefox-Fehler ist ein Timeout beim ersten Drag-Zustandscheck; neue Tests müssen ohne Überspringen dieser Prüfung bestehen. HTTP-Tests prüfen lokalen Server, CSP, Methoden und zugelassene Routen.

[Recovery evidence](../.cryo/missions/phase-audit-v8-recovery.md).

## Quality gates / Qualitätsprüfungen

EN: Verify the CSS cascade by adding a conflicting base-layer rule; the component layer must win. Load each of the seven icon SVGs and inspect its title, dimensions and successful decode. Copy generated HTML with the Studio copy button and compare the actual clipboard in Chromium. In a touch-capable emulated viewport, tap a card and move it to root; verify no horizontal overflow and a 44px control height. These checks do not substitute for physical-device testing or manual accessibility review. The previous Firefox recovery passed on both the PR and main; new candidate CI remains separate.

DE: Prüfe die CSS-Kaskade mit einer konkurrierenden Base-Layer-Regel; die Komponentenebene muss Vorrang haben. Lade alle sieben SVG-Icons und prüfe Titel, Abmessungen und Dekodierung. Kopiere erzeugtes HTML und vergleiche die echte Chromium-Zwischenablage. Tippe in einer Touch-Emulation eine Karte an und verschiebe sie auf die Hauptebene; prüfe horizontalen Überlauf und 44px Bedienhöhe. Dies ersetzt weder physische Geräte noch manuelle Barrierefreiheitsprüfung. Die Firefox-Reparatur ist am PR und Main bestätigt; die neue CI bleibt separat.

[Quality evidence](../.cryo/missions/phase-audit-v8-quality.md).
