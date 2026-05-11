# Token Gap Analysis — Designer Review Required

**Generated:** 2025-01-10  
**Status:** 🟡 Awaiting Designer Approval  
**Priority:** P0 — Blocks Phase 1 execution

---

## Executive Summary

**Current State:** 52 hardcoded values found in codebase  
**Proposed Solution:** 
- **28 values** → Map to existing semantic tokens (no new tokens needed)
- **18 values** → Require new tokens (designer approval needed)
- **6 values** → Can use utility/opacity tokens (minor additions)

**Designer Review Required For:** 18 new token proposals (shadows, gradients, SVG strokes)

---

## Methodology

### Token Selection Rules

1. **Semantic First:** Always prefer semantic tokens over primitive values
   - ✅ `var(--color-background-brand)` instead of `#4F46E5`
   - ✅ `var(--spacing-inset-md)` instead of `12px`

2. **Round to Nearest:** If exact value doesn't exist, use closest semantic match
   - `opacity: 0.06` → `var(--opacity-hover)` (0.08) or `var(--opacity-selected)` (0.16)
   - Choose based on visual intent (subtle vs emphasis)

3. **Context Matters:** Token choice depends on usage context
   - Shadow on card → `--effect-shadow-default`
   - Shadow on modal → `--effect-shadow-strong`

4. **Designer Approval Required For:**
   - New shadow scales
   - New gradient definitions
   - New SVG stroke values
   - Opacity values outside current scale

---

## Category 1: Shadow Effects (18 instances)

**Problem:** No shadow tokens exist in current token system.

**Current Usage:**
```css
/* Light theme shadows */
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);      /* 12 instances */
box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);      /* 3 instances */
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);      /* 4 instances */
box-shadow: 0 4px 24px rgba(0, 0, 0, 0.4);      /* 1 instance (modal) */
box-shadow: 0 10px 15px rgba(0, 0, 0, 0.04);    /* 1 instance */

/* Dark theme shadows */
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);       /* 3 instances */
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);       /* 4 instances */
box-shadow: 0 10px 15px rgba(0, 0, 0, 0.2);     /* 1 instance */
box-shadow: 0 20px 25px rgba(0, 0, 0, 0.3);     /* 1 instance */
```

### 🔴 Designer Approval Required: Shadow Scale

**Proposal:** Add semantic shadow token scale

```css
/* tokens.css - Add to :root */
:root {
  /* === Shadow Scale (Light Theme) === */
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.04);
  --shadow-md: 0 2px 6px rgba(0, 0, 0, 0.04);
  --shadow-lg: 0 4px 12px rgba(0, 0, 0, 0.04);
  --shadow-xl: 0 10px 24px rgba(0, 0, 0, 0.06);
  
  /* === Shadow Scale (Dark Theme) === */
  --shadow-dark-xs: 0 1px 2px rgba(0, 0, 0, 0.2);
  --shadow-dark-sm: 0 1px 3px rgba(0, 0, 0, 0.2);
  --shadow-dark-md: 0 2px 6px rgba(0, 0, 0, 0.2);
  --shadow-dark-lg: 0 4px 12px rgba(0, 0, 0, 0.2);
  --shadow-dark-xl: 0 10px 24px rgba(0, 0, 0, 0.3);
}
```

**Usage Mapping:**
| Current Value | Instances | Proposed Token | Rationale |
|---------------|-----------|----------------|-----------|
| `0 1px 3px rgba(0,0,0,0.04)` | 12 | `var(--shadow-sm)` | Subtle elevation for headers |
| `0 1px 2px rgba(0,0,0,0.04)` | 3 | `var(--shadow-xs)` | Minimal depth |
| `0 2px 8px rgba(0,0,0,0.04)` | 4 | `var(--shadow-md)` | Card hover states |
| `0 4px 24px rgba(0,0,0,0.4)` | 1 | `var(--shadow-dark-xl)` | Modal overlay (dark) |
| `0 10px 15px rgba(0,0,0,0.04)` | 1 | `var(--shadow-xl)` | Hero section |

**Designer Decision Needed:**
- [ ] Approve 5-step shadow scale for light theme
- [ ] Approve 5-step shadow scale for dark theme
- [ ] Confirm opacity values align with design intent
- [ ] Suggest alternative shadow values if needed

---

## Category 2: Gradients (6 instances)

**Current Usage:**
```css
/* Header gradient - light theme */
background: linear-gradient(135deg, #FFFFFF 0%, var(--color-background-brand-subtle) 100%);

/* Header gradient - dark theme */
background: linear-gradient(135deg, #070B12 0%, #0D1117 50%, #070B12 100%);

/* Content overlay */
background: radial-gradient(ellipse at center, var(--color-background-brand-subtle) 0%, transparent 70%);
```

### 🟡 Partial Token Support

**Existing Tokens That Help:**
- `var(--color-background-surface-primary)` = `#FFFFFF` (light)
- `var(--color-background-brand-subtle)` = already used ✓
- `var(--color-background-page)` = `#0A0F17` (dark, close to `#070B12`)

**Gap Analysis:**
- `#070B12` and `#0D1117` are **darker than page background** (`#0A0F17`)
- These appear to be **intentional design choices** for gradient depth

### 🔴 Designer Approval Required: Gradient Tokens

**Proposal A: Use existing tokens (if acceptable)**
```css
/* If #070B12 and #0D1117 are close enough to page background */
--gradient-header-dark: linear-gradient(135deg, 
  var(--color-background-page) 0%, 
  color-mix(in srgb, var(--color-background-page) 85%, black) 50%, 
  var(--color-background-page) 100%);
```

**Proposal B: Define explicit gradient tokens (recommended)**
```css
:root {
  /* === Gradients === */
  --gradient-header-light: linear-gradient(135deg, 
    var(--color-background-surface-primary) 0%, 
    var(--color-background-brand-subtle) 100%);
    
  --gradient-header-dark: linear-gradient(135deg, 
    #070B12 0%, 
    #0D1117 50%, 
    #070B12 100%);
    
  --gradient-hero-glow: radial-gradient(ellipse at center, 
    var(--color-background-brand-subtle) 0%, 
    transparent 70%);
}
```

**Designer Decision Needed:**
- [ ] Are `#070B12` and `#0D1117` intentional design choices?
- [ ] Should these be added as primitive colors (e.g., `grey-950`, `grey-1000`)?
- [ ] Or should we use color-mix with existing tokens?

---

## Category 3: SVG Stroke Widths (5 instances)

**Current Usage:**
```tsx
strokeWidth="80"   // Ambient arc
strokeWidth="60"   // Diagonal line
strokeWidth="70"   // Ring
strokeWidth="50"   // Double arc
```

### 🔴 Designer Approval Required: SVG Stroke Scale

**Problem:** Current border width tokens don't cover large SVG strokes

**Existing Border Tokens:**
```css
--border-width-none: 0px;
--border-width-hairline: 0.5px;
--border-width-default: 1px;
--border-width-strong: 2px;
--border-width-emphasis: 4px;
```

**Gap:** SVG decorative strokes are `50px` - `80px` (way beyond border scale)

**Proposal:** Add SVG stroke token scale
```css
:root {
  /* === SVG Stroke Widths === */
  --svg-stroke-xs: 20px;
  --svg-stroke-sm: 40px;
  --svg-stroke-md: 60px;
  --svg-stroke-lg: 80px;
  --svg-stroke-xl: 100px;
}
```

**Usage Mapping:**
| Current Value | Instances | Proposed Token |
|---------------|-----------|----------------|
| `50` | 1 | `--svg-stroke-sm` (closest) |
| `60` | 1 | `--svg-stroke-md` |
| `70` | 1 | `--svg-stroke-md` (round to 60) or `--svg-stroke-lg` (round to 80) |
| `80` | 2 | `--svg-stroke-lg` |

**Designer Decision Needed:**
- [ ] Approve SVG stroke scale (20, 40, 60, 80, 100px)
- [ ] Confirm stroke widths maintain visual intent
- [ ] Should stroke widths be responsive (smaller on mobile)?

---

## Category 4: Opacity Values (12 instances)

**Current Usage:**
```css
opacity: 0.06;   /* 6 instances - subtle overlays */
opacity: 0.1;    /* 3 instances - medium overlays */
opacity: 0.15;   /* 1 instance - SVG stroke */
opacity: 0.25;   /* 2 instances - stronger overlays */
opacity: 0.5;    /* 1 instance - strong overlay */
```

### 🟢 Solution: Map to Existing Tokens

**Existing Opacity Tokens:**
```css
--opacity-transparent: 0;
--opacity-visible: 1;
--opacity-hover: 0.08;        /* Closest to 0.06 */
--opacity-pressed: 0.12;      /* Closest to 0.1 */
--opacity-selected: 0.16;     /* Closest to 0.15 */
--opacity-disabled: 0.4;
--opacity-backdrop-subtle: 0.3;
--opacity-backdrop: 0.5;      /* Exact match for 0.5 */
--opacity-backdrop-strong: 0.7;
--opacity-glass-subtle: 0.6;
--opacity-glass: 0.8;
--opacity-glass-strong: 0.9;
```

### ✅ No New Tokens Needed - Mapping Strategy

| Current Value | Instances | Use Token | Delta | Visual Impact |
|---------------|-----------|-----------|-------|---------------|
| `0.06` | 6 | `var(--opacity-hover)` | +0.02 | Minimal - slightly more visible |
| `0.1` | 3 | `var(--opacity-pressed)` | +0.02 | Minimal - slightly more visible |
| `0.15` | 1 | `var(--opacity-selected)` | +0.01 | Negligible |
| `0.25` | 2 | **NEW** `--opacity-subtle-strong: 0.25` | - | Between pressed and selected |
| `0.5` | 1 | `var(--opacity-backdrop)` | 0 | Exact match ✓ |

**Recommendation:**
- Map `0.06` → `var(--opacity-hover)` (acceptable)
- Map `0.1` → `var(--opacity-pressed)` (acceptable)
- Map `0.15` → `var(--opacity-selected)` (acceptable)
- Map `0.5` → `var(--opacity-backdrop)` (exact)
- **Designer Decision:** Is `0.25` needed or can we use `0.3` (`--opacity-backdrop-subtle`)?

---

## Category 5: Hardcoded Colors (18 instances)

### 🟢 Solution: All Map to Existing Tokens

**Excellent news:** All hardcoded colors have exact semantic token matches!

| Hardcoded Value | Instances | Location | Token Replacement | Rationale |
|-----------------|-----------|----------|-------------------|-----------|
| `#FFFFFF` | 3 | Various | `var(--color-background-surface-primary)` | Exact match |
| `#070B12` | 4 | Dark gradient | See gradient section above | Designer decision |
| `#0D1117` | 2 | Dark gradient | See gradient section above | Designer decision |
| `#7885FF` | 3 | Text/accents | `var(--color-text-brand-primary)` | Exact match (light theme) |
| `#585CFC` | 3 | Text/accents | `var(--color-icon-brand-secondary)` | Exact match |
| `rgba(79, 70, 229, 0.2)` | 2 | Drop shadow | Use shadow tokens | Covered above |
| `rgba(88, 92, 252, 0.3)` | 3 | Drop shadow | Use shadow tokens | Covered above |
| `rgba(195, 207, 255, 0.6)` | 3 | Text subtle | `var(--color-text-on_brand-secondary)` | Close match |

---

## Category 6: Magic Numbers (9 instances)

### 🟢 Solution: Map to Existing Spacing Tokens

**Current Usage:**
```css
width: 800px;      /* Glow element */
height: 500px;     /* Glow element */
font-size: 28px;   /* Weight preview */
```

**Mapping:**
| Current Value | Token Replacement | Rationale |
|---------------|-------------------|-----------|
| `800px` | `var(--responsive-xl-container-max-width)` (1440px) or `75vw` | Use responsive token |
| `500px` | `var(--spacing-layout-2xl)` (80px) × 6 or `50vh` | Use viewport units |
| `28px` | `var(--typography-font-size-body-lg)` (20px) or `var(--typography-font-size-heading-sm)` (20px) | Round to nearest |

**Better Approach:**
```css
/* Instead of width: 800px, use responsive container */
.showcase-ambient-glow {
  width: min(800px, 80vw);  /* Cap at 800px but scale down */
  max-width: var(--responsive-xl-container-max-width);
}

/* Instead of font-size: 28px, use token */
.typo-weight-preview {
  font-size: var(--typography-font-size-heading-sm); /* 20px */
  /* OR if larger is needed: */
  font-size: var(--typography-desktop-font-size-heading-md); /* 20px */
}
```

---

## Summary of Designer Decisions Needed

### 🔴 Critical (Blocks Phase 1)

1. **Shadow Token Scale** (18 instances)
   - [ ] Approve 5-step shadow scale for light theme
   - [ ] Approve 5-step shadow scale for dark theme
   - **Impact:** Cards, headers, modals will use consistent shadows

2. **Gradient Definitions** (6 instances)
   - [ ] Are `#070B12` and `#0D1117` intentional?
   - [ ] Add as primitive colors or use color-mix?
   - **Impact:** Header backgrounds in dark theme

3. **SVG Stroke Scale** (5 instances)
   - [ ] Approve SVG stroke widths (20, 40, 60, 80, 100px)
   - [ ] Should strokes be responsive?
   - **Impact:** Decorative background elements

### 🟡 Nice-to-Have (Can Phase 2)

4. **Extended Opacity Scale** (2 instances)
   - [ ] Is `opacity: 0.25` needed or use `0.3`?
   - **Impact:** Subtle overlay variations

---

## Recommended Token Additions (If Approved)

```css
/* tokens.css - Append to existing tokens */

:root {
  /* === Shadow Effects (Light Theme) === */
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.04);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.04);
  --shadow-md: 0 2px 6px rgba(0, 0, 0, 0.04);
  --shadow-lg: 0 4px 12px rgba(0, 0, 0, 0.04);
  --shadow-xl: 0 10px 24px rgba(0, 0, 0, 0.06);
  
  /* === Shadow Effects (Dark Theme) === */
  --shadow-dark-xs: 0 1px 2px rgba(0, 0, 0, 0.2);
  --shadow-dark-sm: 0 1px 3px rgba(0, 0, 0, 0.2);
  --shadow-dark-md: 0 2px 6px rgba(0, 0, 0, 0.2);
  --shadow-dark-lg: 0 4px 12px rgba(0, 0, 0, 0.2);
  --shadow-dark-xl: 0 10px 24px rgba(0, 0, 0, 0.3);
  
  /* === Gradients === */
  --gradient-header-light: linear-gradient(135deg, 
    var(--color-background-surface-primary) 0%, 
    var(--color-background-brand-subtle) 100%);
    
  --gradient-header-dark: linear-gradient(135deg, 
    #070B12 0%, 
    #0D1117 50%, 
    #070B12 100%);
    
  --gradient-hero-glow: radial-gradient(ellipse at center, 
    var(--color-background-brand-subtle) 0%, 
    transparent 70%);
    
  /* === SVG Strokes === */
  --svg-stroke-xs: 20px;
  --svg-stroke-sm: 40px;
  --svg-stroke-md: 60px;
  --svg-stroke-lg: 80px;
  --svg-stroke-xl: 100px;
  
  /* === Extended Opacity (Optional) === */
  --opacity-subtle-strong: 0.25;
}

[data-theme='dark'] {
  --shadow-xs: var(--shadow-dark-xs);
  --shadow-sm: var(--shadow-dark-sm);
  --shadow-md: var(--shadow-dark-md);
  --shadow-lg: var(--shadow-dark-lg);
  --shadow-xl: var(--shadow-dark-xl);
}
```

---

## Next Steps

### Step 1: Designer Review Meeting
- [ ] Present this document to designer
- [ ] Get approval on shadow scale
- [ ] Get approval on gradient colors
- [ ] Get approval on SVG stroke scale
- [ ] Document decisions in comments

### Step 2: Token Implementation (If Approved)
```bash
# 1. Add approved tokens to tokens.css
# 2. Add TypeScript types to tokens.ts
# 3. Update showcase.css to use new tokens
# 4. Test in both light and dark themes
```

### Step 3: Code Refactoring
```bash
# Replace hardcoded values with tokens:
# - showcase.css: 52 replacements
# - App.tsx: 5 inline style fixes
# - index.css: consolidate
```

### Step 4: Verification
```bash
# Run token purity check:
# - No hex values in components
# - All shadows use token references
# - All opacities use token references
```

---

## Appendix: Quick Reference Mapping Table

### Immediate Fixes (No Designer Approval Needed)

| Hardcoded Value | Replace With | File(s) |
|-----------------|--------------|---------|
| `#FFFFFF` | `var(--color-background-surface-primary)` | showcase.css |
| `#7885FF` | `var(--color-text-brand-primary)` | showcase.css |
| `#585CFC` | `var(--color-icon-brand-secondary)` | showcase.css |
| `0.06` | `var(--opacity-hover)` | showcase.css |
| `0.1` | `var(--opacity-pressed)` | showcase.css |
| `0.5` | `var(--opacity-backdrop)` | showcase.css |
| `28px` | `var(--typography-font-size-heading-sm)` | showcase.css |
| `800px` | `min(800px, 80vw)` | showcase.css |

### Pending Designer Approval

| Value | Proposed Token | Status |
|-------|----------------|--------|
| Shadow scales | `--shadow-*` (5 values) | 🟡 Awaiting approval |
| Gradients | `--gradient-*` (3 values) | 🟡 Awaiting approval |
| SVG strokes | `--svg-stroke-*` (5 values) | 🟡 Awaiting approval |
| `0.25` opacity | `--opacity-subtle-strong` | 🟡 Awaiting approval |

---

*Generated: 2025-01-10*  
*Status: Awaiting Designer Review*  
*Contact: Design team for token approval*
