# Codebase Concerns

**Analysis Date:** 2026-05-10

## Tech Debt

**Massive monolithic component file:**
- Issue: `src/App.tsx` contains 631 lines combining UI components, design token showcase logic, theme switching, and rendering logic all in one file
- Files: `src/App.tsx` (631 lines), `src/tokens/tokens.ts` (850 lines)
- Impact: Difficult to maintain, test, or extend. Any change to the showcase UI requires navigating a 600+ line file. The tokens file is auto-generated but the App file has no clear separation of concerns
- Fix approach: Extract individual showcase components (`ColorSwatch`, `PrimitiveScaleRow`, `SemanticSection`, `TypographyShowcase`, `SpacingShowcase`, `RadiusShowcase`, `OpacityShowcase`, `BorderWidthShowcase`, `BlurShowcase`) into separate files under `src/components/showcase/`

**Auto-generated tokens file not actually auto-generated:**
- Issue: `src/tokens/tokens.ts` has comment "Auto-generated from Figma" and "Do not edit manually" but there's no evidence of an actual generation pipeline
- Files: `src/tokens/tokens.ts`
- Impact: Manual edits will be overwritten if generation is ever implemented. Conversely, if generation is intended, the pipeline is missing
- Fix approach: Either implement the Figma sync pipeline (e.g., `@figma/tokens` or Style Dictionary) or remove the auto-generated comment and treat as a manual design token file

**Empty CSS file:**
- Issue: `src/App.css` exists but is empty (0 lines), suggesting incomplete cleanup or placeholder
- Files: `src/App.css`
- Impact: Unused import in `src/App.tsx` (line 16: `import './App.css'`) adds unnecessary bundle size and confusion
- Fix approach: Either remove the file and the import, or populate with needed styles

## Known Bugs

**No test coverage:**
- Symptoms: No test files found in the project. Test files exist only in `node_modules` (third-party libraries)
- Files: Entire codebase has zero test files
- Trigger: Any code change has no automated verification
- Workaround: Manual testing only

**No type exports for tokens:**
- Issue: Token types are defined but not exported from the main index, making type-safe token usage difficult
- Files: `src/tokens/tokens.ts`, `src/tokens/index.ts`
- Trigger: Importing token types requires deep imports
- Workaround: Import types directly from `tokens.ts`

## Security Considerations

**No apparent security risks:**
- This is a design token showcase application with no authentication, no API calls, no user input handling
- Risk: Low - static showcase app
- Current mitigation: N/A - no sensitive operations
- Recommendations: If this evolves to consume tokens from an external source, implement CSP headers and validate any external data

## Performance Bottlenecks

**Large component re-renders:**
- Problem: `App.tsx` renders all showcase sections with complex nested components. The entire component tree re-renders on theme toggle or section navigation
- Files: `src/App.tsx`
- Cause: No memoization (`React.memo`, `useMemo`, `useCallback`) used anywhere. State changes trigger full re-render of all 500+ lines of JSX
- Improvement path: Add `React.memo` to pure functional components like `AmbientArc`, `AmbientDiagonal`, `ColorSwatch`, etc. Consider `useMemo` for computed values like `currentColors`

**Large CSS file:**
- Problem: `src/showcase.css` is 1001 lines of CSS with no apparent optimization
- Files: `src/showcase.css`
- Cause: Monolithic CSS file with all styles inline
- Improvement path: Consider CSS modules or styled-components for better tree-shaking, or use CSS custom properties more extensively to reduce repetition

## Fragile Areas

**`src/App.tsx` - Single point of failure:**
- Files: `src/App.tsx`
- Why fragile: Contains all UI logic, theme state, navigation, and all showcase components. Any refactor risks breaking the entire showcase
- Safe modification: Extract components one at a time, starting with the simplest (e.g., `AmbientArc`, `AmbientGlow`) into separate files
- Test coverage: None - high risk

**`src/tokens/tokens.ts` - Auto-generated but not:**
- Files: `src/tokens/tokens.ts`
- Why fragile: 850 lines of manually-maintained tokens with "do not edit" comment. If tokens need updating, developers may be confused about whether to edit manually or via Figma
- Safe modification: Clarify the token generation strategy. If manual, remove auto-generated comment
- Test coverage: None

## Scaling Limits

**Component count:**
- Current capacity: 1 main component file with ~10 internal components
- Limit: As more design token types are added, `App.tsx` will grow unmanageably large
- Scaling path: Establish component extraction pattern now before the file grows further

**Token count:**
- Current capacity: ~300+ tokens across color, spacing, typography, etc.
- Limit: Manual token management becomes error-prone beyond ~500 tokens
- Scaling path: Implement token generation pipeline from Figma or Style Dictionary

## Dependencies at Risk

**React 19:**
- Risk: React 19 is very new (released 2025). Some ecosystem libraries may not be fully compatible
- Impact: Potential issues with React Compiler (babel-plugin-react-compiler is version 1.0.0, which is early stage)
- Migration plan: Monitor React ecosystem compatibility. Consider pinning to React 18 LTS if stability is needed

**Vite 8:**
- Risk: Vite 8 is cutting-edge (current stable as of analysis date)
- Impact: May encounter bugs or breaking changes
- Migration plan: Pin to specific Vite 8.x version in production

## Missing Critical Features

**No documentation:**
- Problem: No README beyond basic template, no component documentation, no token usage guide
- Blocks: New developers cannot quickly understand how to use tokens or extend the showcase
- Priority: High - this is a design token showcase that should document itself

**No storybook or component playground:**
- Problem: Design tokens are meant to be consumed by components, but there's no interactive way to preview token combinations
- Blocks: Designers and developers cannot easily explore token values
- Priority: Medium - would enhance the showcase significantly

**No dark mode persistence:**
- Problem: Theme toggle in `App.tsx` (line 506-512) uses local state only. Refresh resets to light mode
- Files: `src/App.tsx:506-512`
- Blocks: Poor UX for users who prefer dark mode
- Priority: Low - use `localStorage` or `prefers-color-scheme`

## Test Coverage Gaps

**Entire codebase:**
- What's not tested: Zero test coverage for any functionality
- Files: All source files
- Risk: Any refactoring or token changes have no automated safety net
- Priority: Critical - start with unit tests for utility functions (`getVar`, `getColorVar`, etc.) and component rendering tests

---

*Concerns audit: 2026-05-10*
