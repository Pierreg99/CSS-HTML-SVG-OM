# Advanced project workshop / Erweiterte Projektwerkstatt

## EN
1. Open Project Studio. Add a native details component or quote. Set its column span; mobile layout remains one column.
2. Duplicate the block, move it with drag-and-drop or move buttons, then undo and redo. History retains up to 32 changes in memory.
3. Save a named project twice with different content. Restore the previous saved revision into the editor; save explicitly to persist it. The previous revision is one backup, not version control; export JSON backups.
4. Export a design pack. Import it in another project: only tokens and vector artwork change; page content is retained.
5. Set easing, add a keyframe, scrub, play and pause. Reduced motion disables automatic playback; exported CSS respects the same preference.
6. In Path Studio mirror or center a selected layer. Its displayed bounds are control-point bounds, not exact Bézier extrema. Undo to restore geometry.
7. Run npm test, npm run check, npm run audit:phases and npm run build. Inspect CI and the individual evidence ledger before release.

## DE
1. Öffne Project Studio. Füge eine native Details-Komponente oder ein Zitat hinzu und stelle die Spaltenbreite ein; mobil bleibt das Layout einspaltig.
2. Dupliziere den Block, verschiebe ihn per Drag-and-drop oder Schaltflächen und nutze Undo/Redo. Der Arbeitsspeicher hält bis zu 32 Änderungen.
3. Speichere ein benanntes Projekt zweimal mit verschiedenen Inhalten. Lade die vorherige Speicherrevision in den Editor; speichere ausdrücklich, um sie dauerhaft zu übernehmen. Eine Vorversion ersetzt keine Versionsverwaltung; sichere JSON-Dateien.
4. Exportiere ein Design-Paket. Importiere es in ein anderes Projekt: Nur Tokens und Vektorzeichnung ändern sich, der Seiteninhalt bleibt bestehen.
5. Wähle Easing, ergänze einen Keyframe, nutze den Zeitregler und Wiedergabe/Pause. Reduzierte Bewegung deaktiviert automatische Wiedergabe; exportiertes CSS respektiert dieselbe Einstellung.
6. Spiegele oder zentriere im Path Studio eine Ebene. Angezeigte Grenzen sind Kontrollpunktgrenzen, keine exakten Bézier-Extrema. Undo stellt die Geometrie wieder her.
7. Führe npm test, npm run check, npm run audit:phases und npm run build aus. Prüfe CI und Einzelnachweise vor Freigabe.

[Project Studio](../studio/project.html) · [Path Studio](../studio/path-studio.html) · [Upgrade tests](../tests/project-upgrade.test.mjs) · [Phase ledger](../.cryo/missions/phase-audit-v7.md).

Limitations / Grenzen: single-page builder, one animation track, local browser storage, no cloud synchronization, no arbitrary markup import. / Einzelseiten-Builder, eine Animationsspur, lokaler Browserspeicher, keine Cloud-Synchronisierung oder beliebiger Markup-Import.
