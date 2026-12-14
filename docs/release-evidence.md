# Release evidence / Freigabenachweise

Status: NOT_RUN until observed for the exact proposed commit.

| Gate | Command / evidence | Status |
|---|---|---|
| Unit tests | npm test | NOT_RUN |
| Syntax and links | npm run check | NOT_RUN |
| HTTP smoke | Lab quality workflow | NOT_RUN |
| Keyboard, mobile, reduced motion | Browser engineering evidence | NOT_RUN |
| Chromium, Firefox, WebKit | Browser engineering evidence | NOT_RUN |
| Screenshots | workflow artifact + deterministic repeat check | NOT_RUN |
| Historical visual baseline | human-approved reference screenshots | OPEN |
| Pages | manual deployment from main after configuration | NOT_RUN |
| Release | reviewer approval, exact SHA, CI evidence | OPEN |

A screenshot repeat is not a historical visual regression comparison. Obtain approved baselines before making that claim. The benchmark button measures synchronous DOM and serialization time only. Document actual environment and performance values before closing the performance phase.

DE: Erst nach beobachteter CI, Browserprüfung, freigegebenen Referenzbildern und Review abschließen. Keine automatische Veröffentlichung.
