# Angular Component Library and Showcase

A small library of accessible, themeable UI components for Angular 22 (standalone components, signals, no third-party UI dependencies) and a showcase application that documents the components and simulates two application screens.

## What is in the repository

```text
frontend/
├── src/lib/styles/     Design tokens (CSS custom properties), base styles, component styles
├── src/lib/ui/         Components: Button, Badge, Alert, Card, TextField, Checkbox, Switch, Tabs, Dialog, DataTable, ThemeService
├── src/app/            Showcase shell and pages: Foundations, Components, Screens
├── src/app/fixtures/   Static, fictional demo data (no real records)
└── e2e/                Playwright + axe-core browser accessibility tests
```

All demo data is static and fictional and lives in the Angular code. There is no backend and no database.

## Design tokens

Tokens follow the palette of the author's blog: dark by default, light through `prefers-color-scheme` or an explicit `data-theme` attribute (the header toggle sets it). Two reference values were adjusted to reach WCAG 4.5:1 text contrast: `--text-dim` in dark and `--terciary` in light. Inter and Merriweather web fonts are not bundled; the font stack falls back to system fonts.

## Components

| Component | Notes |
|---|---|
| `button[uiButton]`, `a[uiButton]` | variants, sizes, loading and disabled states, 44 px minimum target |
| `ui-badge`, `ui-alert`, `ui-card` | alert uses `role="status"` or `role="alert"`; card has header/footer slots |
| `ui-text-field`, `ui-checkbox`, `ui-switch` | `ControlValueAccessor`; label, hint and error are programmatically associated |
| `ui-tabs` / `ui-tab` | WAI-ARIA tabs pattern with arrow, Home and End keys |
| `ui-dialog` | native `<dialog>`: focus trap, Escape, focus return |
| `ui-data-table` | caption, sortable headers with `aria-sort`, empty state, horizontal scroll on narrow screens |

## Requirements

Node.js ^22.22.3, ^24.15.0 or >=26 (Angular 22).

## Commands

```bash
cd frontend
npm ci
npm start                          # showcase at http://localhost:4200
npx ng build
npx ng test --no-watch --coverage  # Vitest + jsdom + axe-core, coverage in coverage/
npx playwright install chromium    # once
npx playwright test                # real-browser WCAG 2.2 AA checks, contrast, reflow, keyboard
npm audit
```

## Testing and accessibility scope

- Component tests cover behavior, ARIA wiring, keyboard interaction and form integration, and run axe-core in jsdom (color contrast is excluded there).
- `tokens.spec.ts` calculates WCAG contrast for text/background token pairs in both themes.
- Playwright runs axe-core (WCAG 2.0/2.1/2.2 A and AA tags) in Chromium on every page at 320, 768 and 1440 px in dark and light, checks 320 px reflow and a keyboard scenario.
- Automated checks do not replace manual testing with screen readers; none has been done yet.

CI (`.github/workflows/ci.yml`) runs build, component tests with coverage, `npm audit`, the browser accessibility job, dependency review, and an informational Lighthouse report with read-only permissions.
