---
phase: 01-foundation
reviewed: 2026-05-11T00:00:00Z
depth: standard
files_reviewed: 18
files_reviewed_list:
  - src/App.tsx
  - src/App.css
  - src/components/atoms/AmbientBackgrounds.tsx
  - src/components/atoms/ColorSwatch/index.tsx
  - src/components/atoms/ColorSwatch/style.css
  - src/components/organisms/ColorSection/index.tsx
  - src/components/organisms/TokenShowcase/index.tsx
  - src/components/organisms/TypographySection/index.tsx
  - src/components/primitives/ErrorBoundary/index.tsx
  - src/components/primitives/ErrorBoundary/style.css
  - src/hooks/useClipboard.ts
  - src/hooks/useTheme.ts
  - src/index.css
  - src/main.tsx
  - src/showcase.css
  - src/tokens/index.ts
  - src/tokens/tokens.css
  - src/tokens/tokens.ts
findings:
  critical: 2
  warning: 9
  info: 4
  total: 15
status: issues_found
---

# Phase 1: Code Review Report

**Reviewed:** 2026-05-11T00:00:00Z
**Depth:** standard
**Files Reviewed:** 18
**Status:** issues_found

## Summary

Phase 1 establishes the token-driven design system showcase with theme toggle, color swatches, typography display, and token visualizations. The architecture is well-structured with clear separation between token definitions, atomic components, and organisms. However, two critical bugs were found: a broken CSS grid template using a custom property without the `var()` wrapper, and a persistent typo in the ErrorBoundary component's class name. Nine warnings cover token purity violations (hardcoded values where tokens should be used), and four info items flag minor quality issues.

## Critical Issues

### CR-01: CSS Custom Property Used Without `var()` Wrapper in Grid Template

**File:** `src/components/organisms/TypographySection/index.tsx:98`
**Issue:** The inline style sets `--typo-cols` as a CSS custom property, but the CSS in `showcase.css:453` references it without the `var()` function: `grid-template-columns: var(--spacing-layout-2xl) repeat(--typo-cols, 1fr)`. The `repeat()` function receives the literal string `--typo-cols` instead of its numeric value. This produces invalid CSS — the grid template is malformed and columns don't render correctly.

**Affected CSS:** `src/showcase.css:453`
```css
grid-template-columns: var(--spacing-layout-2xl) repeat(var(--typo-cols), 1fr);
```
**Fix:** Add `var()` wrapper in `showcase.css`:
```css
.typo-table {
  grid-template-columns: var(--spacing-layout-2xl) repeat(var(--typo-cols), 1fr);
}
```

### CR-02: Typo in ErrorBoundary Class Name — `boundry` vs `boundary`

**File:** `src/components/primitives/ErrorBoundary/index.tsx:36`
**Issue:** The heading uses `className="error-boundry-title"` (misspelling of "boundary"). While the CSS class `.error-boundry-title` in `style.css:21` matches the typo, this creates an inconsistency with every other class in the component (`error-boundary`, `error-boundary-content`, `error-boundary-message`, `error-boundary-retry`). Any future developer searching for `boundary` classes will miss this one.

**Fix:** Correct both the JSX and CSS:
```tsx
// index.tsx:36
<h2 className="error-boundary-title">Something went wrong</h2>
```
```css
/* style.css:21 */
.error-boundary-title { ... }
```

## Warnings

### WR-01: Hardcoded Brand-Tinted `rgba` Color in Dark Theme Header

**File:** `src/showcase.css:118`
**Issue:** The dark theme header box-shadow appends `0 0 80px rgba(88, 92, 252, 0.1)` — a hardcoded brand-tinted glow that doesn't reference any design token. The value `rgb(88, 92, 252)` (`#585CFC`) is the brand-400 primitive color, but it's written as a magic number rather than using the token system.

**Fix:** Define a new CSS variable for the brand glow or use an existing token:
```css
[data-theme='dark'] .showcase-header {
  box-shadow: var(--shadow-dark-lg), 0 0 80px var(--color-effect-glow-brand);
  /* Or add a new --shadow-dark-header-glow token */
}
```

### WR-02: Dark Theme Gradient Uses Hardcoded Hex Values

**File:** `src/tokens/tokens.css:21`
**Issue:** `--gradient-header-dark: linear-gradient(135deg, #070B12 0%, #0D1117 50%, #070B12 100%)` uses hardcoded hex colors that don't correspond to any primitive token. These should reference existing grey-scale tokens or be formally defined as new tokens.

**Fix:** Either reference existing primitive tokens or add formal token definitions:
```css
--gradient-header-dark: linear-gradient(135deg, var(--primitives-color-grey-950) 0%, var(--color-background-surface-primary) 50%, var(--primitives-color-grey-950) 100%);
```

### WR-03: Responsive Breakpoints Hardcoded Instead of Using Token Values

**File:** `src/showcase.css:865,894`
**Issue:** Media queries use hardcoded `767px` and `1023px` breakpoints, while the token system defines `--responsive-xs-breakpoint-max-width: 767px` and `--responsive-sm-breakpoint-max-width: 1023px`. CSS media queries cannot use `var()`, but the values should be documented as derived from tokens to prevent drift.

**Fix:** Add comments referencing the source tokens:
```css
/* Derived from --responsive-xs-breakpoint-max-width (767px) */
@media (max-width: 767px) { ... }

/* Derived from --responsive-sm-breakpoint-max-width (1023px) */
@media (min-width: 768px) and (max-width: 1023px) { ... }
```

### WR-04: Hardcoded `letter-spacing: 0.5px` Across 6 Locations

**File:** `src/showcase.css:168,440,467,494,566` and `src/components/atoms/ColorSwatch/style.css:35`
**Issue:** Six instances of `letter-spacing: 0.5px` are hardcoded rather than using a design token. While no letter-spacing token currently exists, this violates the token-purity mandate and creates maintenance risk if the value needs to change.

**Fix:** Add a letter-spacing token to `tokens.css` / `tokens.ts`:
```css
--typography-letter-spacing-uppercase: 0.5px;
```
Then reference it in all locations:
```css
letter-spacing: var(--typography-letter-spacing-uppercase);
```

### WR-05: Inline Styles for Token Value Display Instead of CSS Variables

**File:** `src/components/organisms/TokenShowcase/index.tsx:121,139,157,174` and `src/components/organisms/TypographySection/index.tsx:88,90,119-122,141`
**Issue:** Multiple components apply token values via inline `style` attributes (e.g., `style={{ borderRadius: ... }}`, `style={{ opacity: value }}`, `style={{ filter: 'blur(...)' }}`, `style={{ fontFamily: ... }}`). While these are dynamic computed values from the TypeScript token constants, the project mandate requires CSS variables. For the visual showcase, consider using CSS variables set via `style={{ '--display-value': value + 'px' }}` and referencing them in CSS.

**Fix example for RadiusShowcase:**
```tsx
// Instead of: style={{ borderRadius: `${value}px` }}
// Use: style={{ '--radius-preview': `${value}px` }}
// Then in CSS: .radius-box { border-radius: var(--radius-preview); }
```

### WR-06: `rgba(255, 255, 255, 0.06)` Used for Inset Highlights

**File:** `src/showcase.css:432,545`
**Issue:** Two instances of `inset 0 1px 0 rgba(255, 255, 255, 0.06)` are hardcoded in box-shadow declarations. This white highlight effect should use a token or be formally defined.

**Fix:** Use an existing alpha token or define a new one:
```css
/* Use the existing alpha-light token */
box-shadow: var(--shadow-md), inset 0 1px 0 var(--primitives-color-alpha-light-8-pct);
```
Note: `rgba(255, 255, 255, 0.06)` is approximately 6% white, and `--primitives-color-alpha-light-8-pct` is 8% white — close but not exact. A dedicated token would be more precise.

### WR-07: Magic Numbers in TokenShowcase Component

**File:** `src/components/organisms/TokenShowcase/index.tsx:4-7,11,18`
**Issue:** Several unexplained numeric constants:
- `SHAPE_SIZE = 80` — should reference `--primitives-size-spacing-11` (80px)
- `SHAPE_SCALES` values (`0.5`, `0.6`, `0.35`) — undocumented scale factors
- `min = 1.5` — minimum rendering threshold
- `rx={8}` — SVG corner radius, should reference `--radius-md` (8px)

**Fix:** Extract constants with JSDoc comments and use token values where possible:
```tsx
/** Derived from --primitives-size-spacing-11 (80px) */
const SHAPE_SIZE = 80

/** Minimum pixel size for SVG shape visibility */
const MIN_SHAPE_PX = 1.5

/** SVG corner radius — matches --radius-md */
const SHAPE_RADIUS = 8
```

### WR-08: Hardcoded Font Family Fallback in Typography Section

**File:** `src/components/organisms/TypographySection/index.tsx:67,90,141`
**Issue:** Font family strings are hardcoded as `'Inter'` rather than using token references. Line 67 falls back to `families['heading'] || 'Inter'`, line 90 uses `fontFamily: 'Inter'` inline, and line 141 uses `fontFamily: 'Inter'`.

**Fix:** Import and use the token constant:
```tsx
import { typography } from '../../../tokens'

// Line 67
const family = families[cat] || families['heading'] || typography['font-family-heading']

// Lines 90, 141 — use CSS variable instead of inline style
style={{ fontFamily: 'var(--typography-font-family-body)' }}
```

### WR-09: Silent Failure in `useClipboard` Hook

**File:** `src/hooks/useClipboard.ts:24-25`
**Issue:** The `catch` block is empty — it silently swallows clipboard API errors and returns `false`. In insecure contexts (HTTP) or when clipboard permission is denied, the user gets no feedback that the copy failed. The `copied` state stays `false`, but the toast simply doesn't appear, which could be confused with "not yet triggered."

**Fix:** Add error feedback or at minimum log the error:
```ts
try {
  await navigator.clipboard.writeText(text)
  setCopied(true)
  clearTimeout(timerRef.current)
  timerRef.current = setTimeout(() => setCopied(false), timeout)
  return true
} catch (err) {
  console.warn('[useClipboard] Copy failed:', err)
  return false
}
```

## Info

### IN-01: Empty `App.css` File

**File:** `src/App.css`
**Issue:** This file is completely empty (0 lines). It appears to be a leftover from the Vite scaffold. While it doesn't cause bugs, it's dead code that adds noise to the codebase.

**Fix:** Delete the file. No imports reference it.

### IN-02: Unused Stroke Utility Classes

**File:** `src/showcase.css:94-98`
**Issue:** CSS classes `.stroke-xs` through `.stroke-xl` are defined but never used in any component. The `AmbientBackgrounds` component applies stroke widths directly via SVG `strokeWidth` attributes using `var(--svg-stroke-*)` tokens.

**Fix:** Either remove the unused classes or refactor `AmbientBackgrounds` to use them:
```tsx
// Option A: Remove unused classes from showcase.css
// Option B: Use className in AmbientBackgrounds
<svg className="showcase-ambient-arc stroke-lg" ...>
```

### IN-03: `console.error` in ErrorBoundary Component

**File:** `src/components/primitives/ErrorBoundary/index.tsx:24`
**Issue:** `console.error('[ErrorBoundary]', error, info.componentStack)` is present in the component. While error boundary logging is a common pattern, this should be gated behind a development check or routed to an error reporting service for production.

**Fix:** Gate behind environment check:
```ts
componentDidCatch(error: Error, info: React.ErrorInfo): void {
  if (import.meta.env.DEV) {
    console.error('[ErrorBoundary]', error, info.componentStack)
  }
  // TODO: Send to error reporting service in production
}
```

### IN-04: `primitivesColor` Export Is Unused

**File:** `src/tokens/tokens.ts:580-684`
**Issue:** The `primitivesColor` constant is exported but never imported by any file in the codebase. Only `primitivesColorScales` (which reorganizes the same data by scale) is used. This 104-line export is dead code.

**Fix:** Remove the unused export, or if it's intended for future use, add a comment indicating that.

---

_Reviewed: 2026-05-11T00:00:00Z_
_Reviewer: OpenCode (gsd-code-reviewer)_
_Depth: standard_
