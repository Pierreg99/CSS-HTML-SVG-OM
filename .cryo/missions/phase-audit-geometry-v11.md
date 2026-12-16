# Geometry v11 evidence checkpoint

Baseline d1c724807a16c9910489e35404f4d9b125c5011e: all four [Node](https://github.com/Pierreg99/CSS-HTML-SVG-OM/actions/runs/49451253021) and [browser](https://github.com/Pierreg99/CSS-HTML-SVG-OM/actions/runs/49451253011) runs passed; 182 tests including 100 structural checks. Candidate adds six individually named tests, pending CI at authoring.

| Phase | Candidate assertion |
|---|---|
| 032 | Approximate transverse curve intersections |
| 033 | Nonconvex triangulation and Boolean areas |
| 034 | Matrix and stroke serialization |
| 036 | Rejection of external/unknown paint and duplicate IDs |
| 037 | Local linear gradients and opacity |
| 050 | Paint SDK snapshot, manifest and ZIP |

[Tests](../../tests/geometry-v11.test.mjs) · [Previous checkpoint](phase-audit-advanced-geometry.md). No blanket closure of remaining phases; these are isolated test assertions. Exact curved intersections, holes, manual accessibility, approved screenshot baseline and release remain open.
