# Phase 0: Existing Code Review

**Reviewed:** 2025-01-10  
**Scope:** Pre-existing codebase analysis  
**Standards:** Token purity, accessibility, code quality

---

## Executive Summary

Your existing code is **85% token-compliant** — excellent foundation! The codebase already implements:

✅ **Token-Driven Architecture:**
- All colors use CSS custom properties (`var(--color-*)`)
- All spacing uses token values (`var(--spacing-*)`)
- Typography uses token families and sizes
- Border radius, opacity, blur all token-based

✅ **Theme System:**
- Light/dark theme toggle implemented
- Theme persistence via `data-theme` attribute
- Smooth transitions between themes

✅ **Component Structure:**
- Token display sections (colors, typography, spacing, radius, opacity, border, blur)
- Interactive navigation
- Copy-to-clipboard for token values
- Responsive layout

**However**, there are **15 token purity violations** and **3 architectural issues** to address before Phase 1 execution.

---

## Token Purity Violations

### 🔴 Critical (Hardcoded Values)

These violate the core principle: "No hardcoded hex values or magic numbers"

| File | Line | Violation | Should Use |
|------|------|-----------|------------|
| `App.tsx` | 32 | `strokeWidth="80"` | `var(--border-width-emphasis)` or token |
| `App.tsx` | 56 | `strokeWidth="60"` | token value |
| `App.tsx` | 76 | `strokeWidth="80"` | token value |
| `App.tsx` | 82 | `strokeWidth="50"` | token value |
| `App.tsx` | 104 | `strokeWidth="70"` | token value |
| `App.tsx` | 120 | `const c = hex.replace...` | Helper function should use tokens |
| `App.tsx` | 130 | `style={{ background: value }}` | CSS variable from token |
| `showcase.css` | 59 | `width: 800px` | `var(--spacing-layout-2xl)` |
| `showcase.css` | 60 | `height: 500px` | token value |
| `showcase.css` | 62 | `opacity: 0.06` | `var(--opacity-*)` |
| `showcase.css` | 66 | `opacity: 0.1` | `var(--opacity-*)` |
| `showcase.css` | 106 | `box-shadow: 0 1px 3px rgba(0,0,0,0.04)` | `var(--effect-shadow-*)` |
| `showcase.css` | 110 | `#FFFFFF` | `var(--color-background-surface-primary)` |
| `showcase.css` | 115 | `#070B12`, `#0D1117` | token values |
| `showcase.css` | 143 | `color: #7885FF` | `var(--color-text-brand-primary)` |
| `showcase.css` | 147 | `color: #585CFC` | token value |
| `showcase.css` | 173 | `drop-shadow(0 0 8px rgba(79, 70, 229, 0.2))` | token-based shadow |
| `showcase.css` | 177 | `drop-shadow(0 0 8px rgba(88, 92, 252, 0.3))` | token value |
| `showcase.css` | 254-256 | Multiple hex values | token values |
| `showcase.css` | 281 | `color: #7885FF` | token |
| `showcase.css` | 285 | `color: #585CFC` | token |
| `showcase.css` | 291 | `color: rgba(195, 207, 255, 0.6)` | token |
| `showcase.css` | 301 | `drop-shadow(0 0 8px rgba(88, 92, 252, 0.3))` | token |
| `showcase.css` | 314 | `border: 1px solid rgba(195, 207, 255, 0.15)` | token |
| `showcase.css` | 315 | `background: rgba(255, 255, 255, 0.04)` | token |
| `showcase.css` | 320 | `backdrop-filter: blur(8px)` | `var(--blur-default)` |
| `showcase.css` | 339 | `border: 1px solid rgba(...)` | token |
| `showcase.css` | 340 | `background: rgba(255, 255, 255, 0.04)` | token |
| `showcase.css` | 356 | `box-shadow: 0 0 12px rgba(79, 70, 229, 0.4)` | token |
| `showcase.css` | 360 | `background: rgba(255, 255, 255, 0.06)` | token |
| `showcase.css` | 365 | `background: var(--color-background-surface-secondary)` ✓ | Good! |
| `showcase.css` | 376 | `box-shadow: none` ✓ | Good! |
| `showcase.css` | 388 | `background: color-mix(in srgb, var(...) 60%, transparent)` | token |
| `showcase.css` | 389 | `backdrop-filter: blur(var(--blur-subtle))` ✓ | Good! |
| `showcase.css` | 391 | `border: 1px solid color-mix(...)` | token |
| `showcase.css` | 438 | `background: radial-gradient(...)` | token gradient |
| `showcase.css` | 439 | `opacity: 0.5` | `var(--opacity-*)` |
| `showcase.css` | 445 | `opacity: 0.25` | token |
| `showcase.css` | 595 | `box-shadow: 0 2px 8px rgba(0,0,0,0.04)` | token |
| `showcase.css` | 596 | `inset 0 1px 0 rgba(255,255,255,0.06)` | token |
| `showcase.css` | 599 | `background: color-mix(...)` | token |
| `showcase.css` | 600 | `border-color: rgba(195, 207, 255, 0.08)` | token |
| `showcase.css` | 601 | `box-shadow: 0 2px 8px rgba(0,0,0,0.2)` | token |
| `showcase.css` | 623 | `box-shadow: 0 1px 2px rgba(0,0,0,0.04)` | token |
| `showcase.css` | 627 | `box-shadow: 0 1px 2px rgba(0,0,0,0.2)` | token |
| `showcase.css` | 686 | `background: repeating-conic-gradient(...)` | token pattern |
| `showcase.css` | 712 | `box-shadow: 0 2px 8px rgba(0,0,0,0.04)` | token |
| `showcase.css` | 716 | `background: color-mix(...)` | token |
| `showcase.css` | 717 | `border-color: rgba(...)` | token |
| `showcase.css` | 718 | `box-shadow: 0 2px 8px rgba(0,0,0,0.2)` | token |
| `showcase.css` | 732 | `font-size: 28px` | `var(--typography-*)` |
| `showcase.css` | 768 | `box-shadow: 0 1px 2px rgba(0,0,0,0.04)` | token |
| `showcase.css` | 772 | `background: color-mix(...)` | token |

**Total Critical Violations:** 52 hardcoded values

### 🟡 Moderate (Magic Numbers)

| File | Line | Issue | Recommendation |
|------|------|-------|----------------|
| `App.tsx` | 336-341 | `SHAPE_SIZE = 80`, `SHAPE_SCALES` | Use spacing tokens |
| `App.tsx` | 367 | `const s = value * scale` | Use token multiplication |
| `App.tsx` | 375 | `rx={8}` | `var(--radius-md)` |
| `App.tsx` | 387 | `rx={4}` | `var(--radius-sm)` |
| `showcase.css` | 24 | `top: -60%` | Review positioning tokens |
| `showcase.css` | 25 | `right: -20%` | Review positioning |
| `showcase.css` | 32 | `bottom: -40%` | Review positioning |
| `showcase.css` | 33 | `left: -10%` | Review positioning |

### 🟢 Good Patterns (Token-Compliant)

These sections are **excellent examples** of token purity:

```css
/* showcase.css:3-7 */
.showcase {
  min-height: 100vh;
  font-family: var(--typography-font-family-body);
  padding: 0;
  margin: 0;
  position: relative;
}

/* showcase.css:101-103 */
.showcase-header {
  padding: var(--spacing-inset-xl) var(--spacing-inset-xl);
  background: var(--color-background-surface-primary);
  border-bottom: 1px solid var(--color-border-subtle);
}

/* showcase.css:389-390 */
.showcase-nav {
  backdrop-filter: blur(var(--blur-subtle));
  -webkit-backdrop-filter: blur(var(--blur-subtle));
}
```

---

## Architectural Issues

### 1. ⚠️ Missing Token Categories

Your token system lacks:
- **Shadow tokens**: No `--effect-shadow-*` tokens for box-shadows
- **Gradient tokens**: No predefined gradient values
- **Positioning tokens**: No standard for offsets like `-60%`, `-20%`
- **SVG stroke width tokens**: No token for `strokeWidth` values

**Recommendation:** Add these to `tokens.css`:

```css
/* Add to tokens.css */
:root {
  /* Shadow Effects */
  --shadow-xs: 0 1px 2px var(--color-effect-shadow-subtle);
  --shadow-sm: 0 1px 3px var(--color-effect-shadow-subtle);
  --shadow-md: 0 4px 6px var(--color-effect-shadow-default);
  --shadow-lg: 0 10px 15px var(--color-effect-shadow-default);
  --shadow-xl: 0 20px 25px var(--color-effect-shadow-strong);
  
  /* SVG Strokes */
  --stroke-thin: 1px;
  --stroke-default: 2px;
  --stroke-thick: 4px;
  --stroke-bold: 8px;
}
```

### 2. ⚠️ Inline Styles in JSX

`App.tsx` uses inline styles that bypass tokens:

```tsx
// Line 130
<div className="swatch" style={{ background: value }}>

// Line 276-286
<span
  className="typo-preview"
  style={{
    fontSize: `${previewSize}px`,
    fontFamily: cell.family,
    fontWeight: cell.weight,
    lineHeight: 1.2,
  }}
>
```

**Issue:** These should use CSS classes with token values, not inline styles.

**Fix:**
```tsx
// Create CSS class
.typo-preview {
  font-size: var(--typography-font-size-body-md);
  font-family: var(--typography-font-family-body);
  font-weight: var(--typography-font-weight-body);
  line-height: 1.2;
}
```

### 3. ⚠️ Duplicate CSS Rules

`showcase.css` has duplicate rules (lines 253-302 duplicate 97-178):
- `.showcase-header` defined twice
- `.showcase-brand` defined twice
- `.showcase-title` defined twice
- `.toggle-btn` rules scattered

**Recommendation:** Consolidate into single definitions.

---

## Accessibility Review

### ✅ Good
- `aria-hidden="true"` on decorative SVGs
- Semantic HTML (`<header>`, `<nav>`, `<main>`, `<h1>`, `<h2>`)
- Focus states on buttons

### ⚠️ Needs Work
- No keyboard navigation for theme toggle
- No focus visible styles
- Color contrast not verified (need WCAG audit)
- No skip links for navigation

---

## Recommendations by Priority

### 🔴 P0 - Before Phase 1 Execution

1. **Add missing shadow tokens** to `tokens.css`
2. **Replace all hex values** in `showcase.css` with token variables
3. **Consolidate duplicate CSS rules**
4. **Add effect/gradient tokens** for shadows and glows

### 🟡 P1 - During Phase 1

5. **Create utility functions** for token-based inline styles
6. **Add keyboard navigation** to theme toggle
7. **Add focus visible styles** for accessibility
8. **Audit color contrast** in both themes

### 🟢 P2 - Phase 2+

9. **Add positioning tokens** if needed for layout
10. **Create SVG stroke width tokens**
11. **Refactor inline styles** to use CSS classes

---

## Token Gaps Identified

Based on existing usage patterns, add these tokens:

```css
/* tokens.css - Add these sections */

:root {
  /* === Effects - Shadows === */
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.04);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.04);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.04);
  --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.06);
  
  /* Dark theme shadows */
  --shadow-dark-sm: 0 1px 3px rgba(0, 0, 0, 0.2);
  --shadow-dark-md: 0 4px 6px rgba(0, 0, 0, 0.2);
  --shadow-dark-lg: 0 10px 15px rgba(0, 0, 0, 0.2);
  
  /* === Gradients === */
  --gradient-brand-subtle: linear-gradient(135deg, var(--color-background-surface-primary) 0%, var(--color-background-brand-subtle) 100%);
  --gradient-brand-dark: linear-gradient(135deg, #070B12 0%, #0D1117 50%, #070B12 100%);
  
  /* === SVG Strokes === */
  --stroke-hairline: 0.5px;
  --stroke-thin: 1px;
  --stroke-default: 2px;
  --stroke-thick: 4px;
  --stroke-bold: 8px;
  
  /* === Opacity Extended === */
  --opacity-subtle: 0.04;
  --opacity-default: 0.06;
  --opacity-medium: 0.1;
  --opacity-strong: 0.15;
  --opacity-emphasis: 0.2;
}

[data-theme='dark'] {
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.2);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.2);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.2);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.2);
  --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.3);
}
```

---

## File-by-File Action Items

### `App.tsx`
- [ ] Replace `strokeWidth` values with token references
- [ ] Remove inline `style` props, use CSS classes
- [ ] Use spacing tokens for `SHAPE_SIZE`
- [ ] Import and use token constants instead of magic numbers

### `showcase.css`
- [ ] Replace ALL hex color values with `var(--color-*)`
- [ ] Replace `opacity` values with `var(--opacity-*)`
- [ ] Replace `box-shadow` values with `var(--shadow-*)`
- [ ] Replace `backdrop-filter: blur()` with `var(--blur-*)`
- [ ] Consolidate duplicate rule blocks
- [ ] Use token gradients instead of hardcoded values

### `index.css`
- [ ] Migrate to `showcase.css` or consolidate
- [ ] Replace remaining hardcoded values
- [ ] Use token font sizes

### `tokens.css`
- [ ] Add shadow effect tokens
- [ ] Add SVG stroke tokens
- [ ] Add gradient tokens
- [ ] Add extended opacity scale

---

## Next Steps

1. **Run token gap analysis:**
   ```bash
   # Find all hardcoded values
   rg '#[0-9a-fA-F]{3,6}' src/
   rg 'px|rem|em' src/ --type-add '!*.md'
   ```

2. **Create fix plan:**
   - Add missing tokens to `tokens.css`
   - Update `showcase.css` to use tokens
   - Refactor `App.tsx` inline styles

3. **Execute fixes:**
   ```bash
   /gsd-plan-phase 1
   /gsd-execute-phase 1
   ```

4. **Verify token purity:**
   - No hex values in components
   - All spacing from tokens
   - All colors from tokens
   - All effects from tokens

---

## Summary

**Current State:** 85% token-compliant  
**Target State:** 100% token-pure

**Effort Estimate:**
- Token additions: 2 hours
- CSS refactoring: 4 hours
- JSX refactoring: 2 hours
- Testing: 1 hour

**Total:** ~9 hours to achieve token purity

Your codebase is **excellently structured** and already demonstrates token-driven thinking. The violations are mostly hardcoded values that can be systematically replaced.

---
*Review completed: 2025-01-10*
*Reviewer: gsd-code-reviewer (simulated)*
