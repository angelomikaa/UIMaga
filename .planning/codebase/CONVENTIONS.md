# Coding Conventions
**Analysis Date:** 2026-05-10

## Naming Patterns

**Files:**
- PascalCase for React components: `App.tsx`
- kebab-case for stylesheets: `App.css`, `index.css`, `showcase.css`
- TypeScript files use `.ts` extension, React components use `.tsx`

**Functions:**
- camelCase for utility functions: `isColorLight`, `getVar`, `getColorVar`
- PascalCase for React components: `App`, `AmbientArc`, `ColorSwatch`, `SpacingShowcase`
- Descriptive multi-word names: `primitiveScaleRow`, `typographyShowcase`

**Variables:**
- camelCase for local variables: `currentColors`, `activeSection`, `typoVariant`
- Constants use export const with camelCase keys: `colorLight`, `spacing`, `radius`
- Type names use PascalCase: `ColorToken`, `SpacingToken`, `Theme`, `TypoVariant`

**Types:**
- PascalCase for type definitions: `Theme`, `TypoVariant`, `ColorToken`
- TypeScript `as const` assertions for immutable token objects

## Code Style

**Formatting:**
- No Prettier configuration detected
- ESLint configured via `eslint.config.js`
- Indentation: 2 spaces (TypeScript default)
- Semicolons: Required (TypeScript strict mode)

**Linting:**
- ESLint v10.2.1 with:
  - `@eslint/js` recommended rules
  - `typescript-eslint` recommended rules
  - `eslint-plugin-react-hooks` for React Hooks validation
  - `eslint-plugin-react-refresh` for Vite HMR compatibility
- Files ignored: `dist/`
- Target files: `**/*.{ts,tsx}`

**Key ESLint Rules:**
```javascript
// eslint.config.js
extends: [
  js.configs.recommended,
  tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  reactRefresh.configs.vite,
]
```

## Import Organization

**Order:**
1. React hooks: `import { useState, useEffect } from 'react'`
2. React DOM: `import { createRoot } from 'react-dom/client'`
3. Design tokens: `import { ... } from './tokens'`
4. CSS imports: `import './App.css'`
5. Asset imports: `import logoUrl from './assets/LOGO.svg'`

**Path Aliases:**
- No path aliases configured (uses relative imports)
- Barrel export pattern in `src/tokens/index.ts`: `export * from './tokens'`

**Import Patterns:**
```typescript
// Named imports from tokens
import {
  colorLight,
  colorDark,
  primitivesColorScales,
  spacing,
  radius,
  opacity,
  blur,
  borderWidth,
  typography,
  typographyDesktop,
  typographyMobile,
} from './tokens'

// Default imports for components
import App from './App.tsx'

// CSS side-effects
import './index.css'
```

## Error Handling

**Patterns:**
- TypeScript strict mode catches type errors at compile time
- No explicit error boundaries detected in current codebase
- Optional chaining for DOM access: `document.getElementById('root')!`
- Non-null assertion operator (`!`) used for guaranteed DOM elements

## Logging

**Framework:** None detected (no console.log or logging libraries)

**Patterns:**
- No logging infrastructure in place
- Design token showcase app has no runtime error logging needs currently

## Comments

**When to Comment:**
- Auto-generated files marked with header comments:
```typescript
/* Design Tokens - Auto-generated from Figma */
/* Do not edit manually */
```

**JSDoc/TSDoc:**
- No JSDoc comments detected
- TypeScript types provide inline documentation
- Type exports serve as documentation: `export type ColorToken = keyof typeof colorLight`

## Function Design

**Size:**
- Small utility functions (5-10 lines): `isColorLight`
- Component functions vary by complexity (20-100+ lines)
- Helper functions for rendering patterns: `SpacingGroup`, `PrimitiveScaleRow`

**Parameters:**
- Destructured object params for multiple arguments:
```typescript
function SpacingGroup({ title, entries, shape }: { 
  title: string; 
  entries: [string, number][]; 
  shape: string 
})
```
- Single parameter for simple cases: `variant: TypoVariant`

**Return Values:**
- Explicit return types for functions returning primitives
- JSX return types inferred for React components
- Utility functions return inferred types

## Module Design

**Exports:**
- Named exports for constants and utilities:
```typescript
export const colorLight = { ... } as const
export function getVar(token: string): string { ... }
```
- Type exports: `export type ColorToken = keyof typeof colorLight`
- Default export for main component: `export default App`

**Barrel Files:**
- `src/tokens/index.ts` re-exports all from `./tokens`
- Pattern: `export * from './tokens'`

**Module Pattern:**
```typescript
// Token modules export:
// 1. Constant objects with 'as const'
// 2. Type aliases for keys
// 3. Utility functions for CSS variable generation
```

## CSS Conventions

**Class Naming:**
- BEM-like pattern: `.showcase-header`, `.showcase-brand`, `.showcase-title`
- Modifier pattern: `.toggle-btn.active`, `.nav-btn.active`
- Component-specific prefixes: `.spacing-`, `.typo-`, `.radius-`, `.opacity-`

**CSS Variables:**
- Design tokens mapped to CSS custom properties:
```css
--color-text-primary
--color-background-surface-primary
--spacing-inset-xl
--radius-md
```
- Theme attribute selector: `[data-theme='dark']`, `[data-theme='light']`

**Media Queries:**
- Nested within selectors (PostCSS feature):
```css
h1 {
  @media (max-width: 1024px) {
    font-size: 36px;
  }
}
```

## React Patterns

**Component Structure:**
```typescript
function ComponentName({ prop }: Props) {
  // Hooks first
  const [state, setState] = useState<Type>(initialValue)
  
  // Effects
  useEffect(() => {
    // side effect
  }, [dependencies])
  
  // Render
  return (...)
}
```

**State Management:**
- `useState` for local component state
- Theme state synced to DOM via useEffect:
```typescript
useEffect(() => {
  document.documentElement.setAttribute('data-theme', theme)
}, [theme])
```

---

*Convention analysis: 2026-05-10*
