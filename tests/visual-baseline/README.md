# Visual baseline / Visuelle Referenz

Browser CI uploads PNGs and SHA-256 hashes for each browser at 320, 768 and 1280 pixels plus the advanced lab. After explicit visual review, create approved.json with sourceSha (full reviewed SHA), reviewedBy (reviewer identifier), screenshots (the report's complete screenshots object). Future CI compares those hashes. Use the same pinned runner and browser versions. Do not silently refresh approved values.

DE: Referenzbilder erst nach Sichtprüfung freigeben. Ohne genehmigte Referenz ist kein historischer Vergleich bestanden. Keine erfundenen Hashes oder Reviewer-Namen.
