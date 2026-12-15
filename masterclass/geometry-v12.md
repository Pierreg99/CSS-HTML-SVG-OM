# Geometry v12 / Geometrie v12

[Studio](../studio/geometry-v12.html) · [Region API](../packages/cryo-svg-engine/region-boolean.mjs) · [Curve refinement](../packages/cryo-svg-engine/curve-refinement.mjs) · [Paint v3](../packages/cryo-svg-engine/paint-v3.mjs) · [SDK v3](../packages/cryo-html-components/paint-sdk-v3.mjs)

EN: Start the local server with npm start. Evaluate the sample region with an inner ring: intersection area 1200, union 10000. Try a hole outside its outer polygon; it must be rejected. Find the quadratic-line tangent at local t=0.5 and move the line to y=80 for two crossings. Import a radial gradient, change its transform, stroke dash array and vector effect; export and restore the SDK snapshot. Version 2 snapshots can be migrated.

DE: Lokalen Server mit npm start starten. Beispielregion mit Innenring prüfen: Schnittfläche 1200, Vereinigung 10000. Einen außerhalb liegenden Innenring testen; er wird abgelehnt. Tangente zwischen quadratischer Kurve und Gerade bei lokalem t=0,5 berechnen; Gerade auf y=80 verschieben für zwei Kreuzungen. Radialen Verlauf importieren, Transformationsmatrix und Konturparameter ändern; SDK-Snapshot exportieren und wiederherstellen. Version-2-Snapshots lassen sich migrieren.

Limits / Grenzen: Simple outer and inner rings; hole subtraction is piece-based, not a general topology kernel. Numeric cubic-line roots include tangencies; cubic-cubic refinement uses transverse chord seeds and may miss tangencies, near-degenerate roots and overlaps. Stroke support delegates rendering to SVG, not an independent outline tessellator. Gradients are bounded objectBoundingBox definitions without inheritance or external URLs. Browser evidence and manual release acceptance are separate gates.
