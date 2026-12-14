# Component contracts / Komponentenverträge

| Component | Input | Accessibility | Rejection / Fallback |
|---|---|---|---|
| Card | title, text | article, visible heading | render text, never raw HTML |
| Button | label | native keyboard operation | action must be wired by consumer |
| Progress | label, 0–100 | native progress, accessible name | constrain to valid range |
| Icon | known shape, hex color, size, label | SVG title and image alt | invalid color or shape rejected |
| Theme | known name, bounded radius | visible focus, contrast check | unknown theme rejected |
| Motion | built-in preset and duration | reduced-motion disables animation | no arbitrary executable input |
| Responsive cluster | content, spacing tokens | preserves DOM order | wraps at small widths |

EN: Consumer must validate focus order, zoom, labels and contrast in context. DE: Verbraucher müssen Fokusreihenfolge, Zoom, Beschriftungen und Kontrast im jeweiligen Kontext prüfen.
