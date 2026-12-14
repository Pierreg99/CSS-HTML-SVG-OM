# Bézier and layout engineering / Bézier- und Layoutentwicklung

[Studio](../studio/bezier.html) · [Curve engine](../packages/cryo-svg-engine/bezier.mjs) · [CSS engine](../packages/cryo-css-core/layout.mjs) · [Components](../packages/cryo-html-components/widgets.mjs) · [Tests](../tests/bezier-layout.test.mjs)

## EN
Start the local server with npm start. Open http://localhost:4173/studio/bezier.html. Change P1 and P2; the cubic curve uses start P0, end P3 and two control points. Compare the midpoint readout to pointAt(curve, 0.5). Export the SVG. Next set three columns, 16 px gap and 160 px minimum width; resize the viewport and compare the generated CSS with the preview. Expand the native disclosure using the keyboard. Test invalid coordinate and grid values with npm test.

## DE
Den lokalen Server mit npm start starten. http://localhost:4173/studio/bezier.html öffnen. P1 und P2 ändern; die kubische Kurve verwendet Start P0, Ende P3 und zwei Kontrollpunkte. Mittelpunkt mit pointAt(curve, 0.5) vergleichen. SVG exportieren. Dann drei Spalten, 16 px Abstand und 160 px Mindestbreite wählen; Fenster verkleinern und CSS-Quelltext mit Vorschau vergleichen. Das native Aufklappelement per Tastatur bedienen. Ungültige Koordinaten und Rasterwerte mit npm test prüfen.

## Limits / Grenzen
One editable cubic segment; mathematical split helper is available in code, not in the UI. No general path parser, multi-segment editing, or full accessibility certification. / Ein editierbares kubisches Segment; mathematische Teilung im Code, nicht in der UI. Kein allgemeiner Pfadparser, keine Mehrsegment-Bearbeitung, keine vollständige Barrierefreiheitszertifizierung.
