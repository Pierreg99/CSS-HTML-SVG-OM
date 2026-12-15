# Geometry v13 evidence checkpoint

Baseline 9126f2537f33b6b71b3ef0450612fbed8c7d38c5: both Node workflows passed 194 tests (100 structural checks). [Browser run](https://github.com/Pierreg99/CSS-HTML-SVG-OM/actions/runs/49452804784) passed; duplicate run was still active during preflight. Candidate has seven new named tests, pending CI at authoring.

| Phase | Candidate assertion |
|---|---|
| 032 | Nonlinear tangent, equal/reversed cubic and partial collinear overlap |
| 033 | Outer/hole boundary reconstruction and area |
| 034 | Polyline stroke mesh caps and joins |
| 036 | Definition ID and reference rejection |
| 038 | Local mask and clip serialization |
| 050 | SDK v4 migration and roundtrip |

[Tests](../../tests/geometry-v13.test.mjs) · [Prior checkpoint](phase-audit-geometry-v12.md). Isolated assertions are not full phase acceptance. General coincidence, topology degeneracies, full stroke fidelity, manual accessibility, visual baseline and release remain open.
