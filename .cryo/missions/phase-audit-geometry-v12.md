# Geometry v12 evidence checkpoint

Baseline 5d55c50d2e03fefaf5c5ea082c368e3aba4f7d65: all four [Node](https://github.com/Pierreg99/CSS-HTML-SVG-OM/actions/runs/49452057310) and [browser](https://github.com/Pierreg99/CSS-HTML-SVG-OM/actions/runs/49452057296) runs passed. 188 tests include 100 structural checks. Six new candidate tests are pending at authoring.

| Phase | Candidate assertion |
|---|---|
| 032 | Cubic-line tangency and transverse roots; refined cubic-cubic residual |
| 033 | Interior rings and four Boolean area identities |
| 034 | Stroke dash, miter and non-scaling effect |
| 037 | Radial gradients and transform preservation |
| 050 | SDK v3 migration, snapshots and fork |

[Tests](../../tests/geometry-v12.test.mjs) · [Prior checkpoint](phase-audit-geometry-v11.md). These are limited individual assertions, not full phase acceptance. General tangency, overlapping curves, topology, independent stroke tessellation, manual accessibility and release gates remain open.
