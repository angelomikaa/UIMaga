# Technology Stack

**Analysis Date:** 2026-05-10

## Languages

**Primary:**
- TypeScript 6.0.2 - Primary language for all source code
- JavaScript (ES6+) - Configuration files and runtime

**Secondary:**
- CSS3 - Styling with custom properties (CSS variables)
- SVG - Vector graphics for design token visualization

## Runtime

**Environment:**
- Browser-based (client-side only)
- No server-side runtime detected

**Package Manager:**
- npm (inferred from package-lock.json)
- Lockfile: present (`package-lock.json`)

## Frameworks

**Core:**
- React 19.2.5 - UI library for component-based architecture
- Vite 8.0.10 - Build tool and dev server

**Testing:**
- Not configured - No test framework detected

**Build/Dev:**
- TypeScript 6.0.2 - Type checking and compilation
- Babel 7.29.0 - JavaScript compilation with React Compiler preset
- @rolldown/plugin-babel 0.2.3 - Babel integration for Vite
- ESLint 10.2.1 - Code linting

## Key Dependencies

**Critical:**
- react 19.2.5 - Core React library
- react-dom 19.2.5 - DOM rendering
- typescript 6.0.2 - Type system
- vite 8.0.10 - Build tooling

**Infrastructure:**
- @vitejs/plugin-react 6.0.1 - React support for Vite
- babel-plugin-react-compiler 1.0.0 - React Compiler for automatic memoization
- typescript-eslint 8.58.2 - TypeScript linting rules
- eslint-plugin-react-hooks 7.1.1 - React Hooks linting rules
- eslint-plugin-react-refresh 0.5.2 - Vite Fast Refresh support
- globals 17.5.0 - Global variables definitions
- @types/node 24.12.2 - Node.js type definitions
- @types/react 19.2.14 - React type definitions
- @types/react-dom 19.2.3 - React DOM type definitions

## Configuration

**Environment:**
- No environment variables configured
- No `.env` files present
- Pure client-side application with no backend integration

**Build:**
- `vite.config.ts` - Vite configuration with React and Babel plugins
- `tsconfig.json` - TypeScript project references
- `tsconfig.app.json` - Application TypeScript configuration
- `tsconfig.node.json` - Node/Build TypeScript configuration
- `eslint.config.js` - ESLint flat config with TypeScript and React rules

## Platform Requirements

**Development:**
- Node.js (version not specified, likely 18+)
- npm or compatible package manager
- Modern web browser with DevTools support

**Production:**
- Static file hosting (any HTTP server)
- No server-side runtime required
- Browser with ES6+ support

---

*Stack analysis: 2026-05-10*
