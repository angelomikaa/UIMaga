# Codebase Structure

**Analysis Date:** 2026-05-10

## Directory Layout

```
uimaga/
├── .planning/           # Planning and analysis artifacts
├── dist/                # Production build output (generated)
├── node_modules/        # Dependencies (managed by package manager)
├── public/              # Static assets served directly
│   ├── favicon.svg      # Browser favicon
│   └── icons.svg        # Icon sprite sheet
├── src/                 # Source code
│   ├── assets/          # Image and SVG assets
│   │   ├── file cover.svg
│   │   ├── Frame.svg
│   │   ├── LOGO.svg
│   │   └── Profile banner.svg
│   ├── tokens/          # Design tokens (auto-generated from Figma)
│   │   ├── index.ts     # Barrel export
│   │   ├── tokens.ts    # Token definitions (TypeScript)
│   │   └── tokens.css   # Token definitions (CSS custom properties)
│   ├── App.css          # App-specific styles (empty)
│   ├── App.tsx          # Main application component
│   ├── index.css        # Global styles and CSS variables
│   ├── main.tsx         # React entry point
│   └── showcase.css     # Showcase-specific styles
├── index.html           # HTML entry point
├── package.json         # Project metadata and dependencies
├── tsconfig.json        # TypeScript configuration (solution)
├── tsconfig.app.json    # TypeScript app configuration
├── tsconfig.node.json   # TypeScript node configuration
├── eslint.config.js     # ESLint configuration
└── vite.config.ts       # Vite build configuration
```

## Directory Purposes

**`src/`:**
- Purpose: Main source code directory
- Contains: All TypeScript/TSX source files, CSS stylesheets, assets, and tokens
- Key files: `src/main.tsx` (entry), `src/App.tsx` (root component), `src/tokens/` (design tokens)

**`src/tokens/`:**
- Purpose: Design token definitions (single source of truth from Figma)
- Contains: TypeScript constants and CSS custom properties for colors, spacing, typography, etc.
- Key files: `src/tokens/tokens.ts` (auto-generated), `src/tokens/index.ts` (exports)
- **Note:** Auto-generated from Figma — do not edit manually

**`src/assets/`:**
- Purpose: Static image and SVG assets imported into the application
- Contains: Logo, icons, and decorative graphics
- Key files: `src/assets/LOGO.svg` (brand logo)

**`public/`:**
- Purpose: Static assets served directly without bundling
- Contains: Favicon and icon sprites
- Key files: `public/favicon.svg`, `public/icons.svg`

**`dist/`:**
- Purpose: Production build output
- Generated: Yes (by Vite build process)
- Committed: No (typically in `.gitignore`)

**`.planning/`:**
- Purpose: GSD planning and codebase analysis documents
- Generated: Yes (by GSD commands)
- Committed: Yes (part of planning workflow)

## Key File Locations

**Entry Points:**
- `index.html:14` — HTML entry point, loads `src/main.tsx`
- `src/main.tsx:7` — React entry point, renders `<App />`
- `src/App.tsx:505` — Root React component

**Configuration:**
- `vite.config.ts:6` — Vite build configuration with React and Babel plugins
- `tsconfig.json:1` — TypeScript solution configuration (references app and node configs)
- `tsconfig.app.json:1` — TypeScript app configuration (ES2023, React JSX, strict linting)
- `eslint.config.js:8` — ESLint flat config with TypeScript and React hooks rules
- `package.json:1` — Project metadata, scripts, and dependencies

**Core Logic:**
- `src/tokens/tokens.ts:4` — Design token definitions (colors, spacing, typography, etc.)
- `src/tokens/index.ts:1` — Barrel export for tokens
- `src/App.tsx:22` — All showcase components and main application logic

**Testing:**
- No test files currently present (design system showcase app)

## Naming Conventions

**Files:**
- Components: PascalCase (e.g., `App.tsx`, `ColorSwatch` component in `src/App.tsx:127`)
- Utilities: camelCase (e.g., `tokens.ts`, `main.tsx`)
- Styles: kebab-case or component-matched (e.g., `App.css`, `showcase.css`)
- Assets: descriptive with spaces preserved (e.g., `file cover.svg`, `Profile banner.svg`)

**Directories:**
- Source directories: lowercase (e.g., `src/`, `assets/`, `tokens/`)
- Build directories: lowercase (e.g., `dist/`, `node_modules/`)

**Components:**
- Functional components: PascalCase, named by purpose (e.g., `AmbientArc`, `SpacingShowcase`)
- Component files: Match component name when extracted (currently all in `App.tsx`)

## Where to Add New Code

**New Feature (e.g., new token category showcase):**
- Primary code: `src/App.tsx` (currently all-in-one) or extract to `src/components/`
- Styles: `src/showcase.css` (or component-scoped CSS)
- Tests: Not configured

**New Component/Module:**
- Implementation: `src/components/ComponentName.tsx` (create directory if needed)
- Styles: `src/components/ComponentName.css` (or CSS modules)
- Types: `src/components/ComponentName.types.ts` (if complex)

**Utilities:**
- Shared helpers: `src/utils/helperName.ts` (create directory if needed)
- Token utilities: `src/tokens/tokens.ts` (auto-generated, do not edit manually)

**Design Tokens:**
- Source: Edit in Figma (auto-generates to `src/tokens/tokens.ts`)
- Do NOT manually edit `src/tokens/tokens.ts` or `src/tokens/tokens.css`

## Special Directories

**`src/tokens/`:**
- Purpose: Design token definitions (auto-generated from Figma)
- Generated: Yes (from Figma via design token pipeline)
- Committed: Yes (but regenerated on Figma sync)
- **Warning:** Manual edits will be overwritten

**`dist/`:**
- Purpose: Production build output
- Generated: Yes (by `npm run build`)
- Committed: No (in `.gitignore`)
- Contents: Bundled JavaScript, CSS, and static assets

**`node_modules/`:**
- Purpose: Third-party dependencies
- Generated: Yes (by `npm install`)
- Committed: No (in `.gitignore`)
- Contents: All npm packages

**`.planning/`:**
- Purpose: GSD planning documents and codebase analysis
- Generated: Yes (by GSD commands)
- Committed: Yes (part of planning workflow)
- Contents: `ARCHITECTURE.md`, `STRUCTURE.md`, etc.

---

*Structure analysis: 2026-05-10*
