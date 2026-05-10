<!-- refreshed: 2026-05-10 -->
# Architecture

**Analysis Date:** 2026-05-10

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│ Presentation Layer (UI Components)                          │
│ ┌────────────────┐  ┌────────────────┐  ┌────────────────┐ │
│ │ App.tsx        │  │ showcase.css   │  │ App.css        │ │
│ │ `src/App.tsx`  │  │ `src/...css`   │  │ `src/App.css`  │ │
│ └────────────────┘  └────────────────┘  └────────────────┘ │
└─────────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────────┐
│ Design Tokens Layer (Single Source of Truth)                │
│ ┌────────────────┐  ┌────────────────┐  ┌────────────────┐ │
│ │ tokens.ts      │  │ tokens.css     │  │ index.ts       │ │
│ │ `src/tokens/`  │  │ `src/tokens/`  │ │ `src/tokens/`  │ │
│ └────────────────┘  └────────────────┘  └────────────────┘ │
└─────────────────────────────────────────────────────────────┘
│
▼
┌─────────────────────────────────────────────────────────────┐
│ Entry Point / Bootstrap                                     │
│ ┌────────────────┐  ┌────────────────┐                      │
│ │ main.tsx       │  │ index.html     │                      │
│ │ `src/main.tsx` │  │ `index.html`  │                      │
│ └────────────────┘  └────────────────┘                      │
└─────────────────────────────────────────────────────────────┘
```

## Component Responsibilities

| Component | Responsibility | File |
|-----------|----------------|------|
| `App` | Main application component, theme management, section navigation, showcases all design tokens | `src/App.tsx` |
| `AmbientArc`, `AmbientDiagonal`, `AmbientDoubleArc`, `AmbientRing`, `AmbientGlow` | Decorative SVG background elements | `src/App.tsx` |
| `ColorSwatch` | Displays individual color swatch with copy-to-clipboard functionality | `src/App.tsx` |
| `PrimitiveScaleRow` | Renders primitive color scale rows | `src/App.tsx` |
| `SemanticSection` | Groups semantic color tokens by category | `src/App.tsx` |
| `TypographyShowcase` | Displays typography scale with variant toggle (default/desktop/mobile) | `src/App.tsx` |
| `SpacingShowcase` | Renders spacing token visualization | `src/App.tsx` |
| `SpacingGroup`, `SpacingShape` | Visualizes spacing tokens (inset, gap, stack, layout) | `src/App.tsx` |
| `RadiusShowcase` | Displays border radius tokens | `src/App.tsx` |
| `OpacityShowcase` | Displays opacity tokens | `src/App.tsx` |
| `BorderWidthShowcase` | Displays border width tokens | `src/App.tsx` |
| `BlurShowcase` | Displays blur effect tokens | `src/App.tsx` |
| Token exports | Exports all design token definitions and utility functions | `src/tokens/tokens.ts` |

## Pattern Overview

**Overall:** Design Token System with Token-Driven Architecture

**Key Characteristics:**
- Single source of truth: `src/tokens/tokens.ts` auto-generated from Figma
- CSS custom properties (variables) for runtime theming
- TypeScript constants for compile-time type safety
- Dual light/dark theme support via `data-theme` attribute
- Component-based UI with functional React components

## Layers

**Presentation Layer:**
- Purpose: UI rendering and user interaction
- Location: `src/App.tsx`, `src/App.css`, `src/showcase.css`
- Contains: React components, CSS styles, SVG graphics
- Depends on: Design tokens layer
- Used by: End users viewing the design system documentation

**Design Tokens Layer:**
- Purpose: Centralized design token definitions
- Location: `src/tokens/tokens.ts`, `src/tokens/tokens.css`, `src/tokens/index.ts`
- Contains: Color scales, spacing, typography, radius, opacity, blur, border width tokens
- Depends on: None (base layer)
- Used by: All UI components

**Bootstrap Layer:**
- Purpose: Application initialization
- Location: `src/main.tsx`, `index.html`
- Contains: React root creation, global styles, font loading
- Depends on: Design tokens layer
- Used by: Browser runtime

## Data Flow

### Primary Request Path
1. **Entry point** — `index.html:14` loads `src/main.tsx`
2. **Bootstrap** — `src/main.tsx:7` creates React root and renders `<App />`
3. **Token import** — `src/App.tsx:3-14` imports tokens from `src/tokens/index.ts`
4. **Theme application** — `src/App.tsx:511` sets `data-theme` attribute on `<html>`
5. **Render** — Components render using CSS variables from tokens

### Theme Switching Flow
1. User clicks theme toggle button (`src/App.tsx:548-559`)
2. `setTheme` state update triggers `useEffect` (`src/App.tsx:510-512`)
3. `data-theme` attribute updated on document root
4. CSS custom properties resolve to new theme values
5. UI re-renders with new theme colors

**State Management:**
- React `useState` for theme (`light` | `dark`)
- React `useState` for active navigation section
- React `useState` for typography variant (default | desktop | mobile)
- No external state management library

## Key Abstractions

**Design Tokens:**
- Purpose: Platform-agnostic design decisions
- Examples: `src/tokens/tokens.ts:4-850`
- Pattern: TypeScript `const` objects with `as const` for literal typing

**CSS Custom Properties:**
- Purpose: Runtime theme switching and CSS variable references
- Examples: `src/tokens/tokens.css` (generated), `src/index.css:1-10`
- Pattern: `var(--token-name)` syntax

**Token Utility Functions:**
- Purpose: Helper functions to generate CSS variable references
- Examples: `src/tokens/tokens.ts:820-850`
- Pattern: `getColorVar('brand-primary')` → `var(--color-brand-primary)`

## Entry Points

**Browser Entry:**
- Location: `index.html:14`
- Triggers: Page load
- Responsibilities: Load fonts, set viewport, mount React app

**React Entry:**
- Location: `src/main.tsx:7`
- Triggers: DOM ready
- Responsibilities: Create root, render App with StrictMode

**Build Entry:**
- Location: `vite.config.ts:6`
- Triggers: `npm run dev` or `npm run build`
- Responsibilities: Configure Vite with React and Babel plugins

## Architectural Constraints

- **Threading:** Single-threaded React application (browser event loop)
- **Global state:** None beyond React component state; tokens are immutable constants
- **Circular imports:** None detected; tokens → components is unidirectional
- **Auto-generated tokens:** `src/tokens/tokens.ts` is auto-generated from Figma (do not edit manually per comments)

## Anti-Patterns

### Large Component File
**What happens:** `App.tsx` contains all showcase components (631 lines) in a single file
**Why it's wrong:** Hard to maintain, test, and reuse individual components
**Do this instead:** Extract showcase components to separate files in `src/components/` directory

### Inline SVG Components
**What happens:** Multiple SVG components defined inline in `App.tsx` (`src/App.tsx:22-111`)
**Why it's wrong:** Clutters main component, reduces reusability
**Do this instead:** Move to `src/components/svg/` directory as separate files

## Error Handling

**Strategy:** Minimal error handling (design system showcase app)

**Patterns:**
- React error boundaries: Not implemented
- Fallback values: CSS custom properties provide fallback via cascade
- Type safety: TypeScript strict mode catches errors at compile time

## Cross-Cutting Concerns

**Logging:** None implemented (showcase/debugging not required)

**Validation:** Token values validated at design-time in Figma; TypeScript provides type checking

**Authentication:** Not applicable (static design system documentation)

---

*Architecture analysis: 2026-05-10*
