# UI Design System Showcase — Project Guide

**Project:** UI Design System Showcase  
**Core Value:** Every UI element must be built exclusively from design tokens, ensuring that changing a single token value updates the entire system consistently.

---

## Project Context

This is an interactive showcase that demonstrates a token-driven design system built with React and Vite. The showcase displays design primitives (colors, spacing, typography) and atomic components (buttons, inputs, cards) that consume tokens exclusively — no hardcoded values.

**Current Phase:** Phase 1 — Foundation & Token Display

**Token System:**
- CSS Variables: `src/tokens/tokens.css` (766 lines)
- TypeScript Constants: `src/tokens/tokens.ts` (850 lines)
- Light and dark theme variants
- Categories: colors (primitive + semantic), spacing, border radius, icon sizes, opacity, blur, border width, typography (mobile/desktop/responsive)

---

## GSD Workflow Enforcement

This project uses the Get Shit Done (GSD) workflow for structured, phase-based development.

### Workflow Commands

**Planning & Execution:**
- `/gsd-discuss-phase [N]` — Gather context and clarify approach for phase N
- `/gsd-plan-phase [N]` — Create detailed plan for phase N
- `/gsd-ui-phase [N]` — Generate UI design contract for phase N (if UI-heavy)
- `/gsd-execute-phase [N]` — Execute plan for phase N
- `/gsd-verify-work [N]` — Verify phase N deliverables

**Progression:**
- `/gsd-transition` — Move to next phase (updates STATE.md)
- `/gsd-complete-milestone [M]` — Complete milestone M

**Code Quality:**
- `/gsd-code-review` — Review code for bugs and quality issues
- `/gsd-code-review-fix` — Apply fixes from review findings

**Project Management:**
- `/gsd-progress` — Show current phase progress
- `/gsd-audit-milestone` — Audit milestone completion

---

## Phase Structure

**Phase 1: Foundation & Token Display** (Current)
- Display all token categories with visual examples
- Theme toggle (light/dark) with persistence
- Copy-to-clipboard for token values
- Token value auto-updates

**Phase 2: Atomic Components - Interactive Elements**
- Buttons (6 color variants, 3 sizes, states)
- Inputs (text, textarea, select, checkbox, radio)

**Phase 3: Atomic Components - Feedback & Layout**
- Feedback (badges, alerts, spinners, progress bars)
- Layout (cards, hero banners)

**Phase 4: Organisms - Composite Structures**
- Navigation bar
- Grid system
- Forms
- Modals

**Phase 5: Visual Polish & Space Theme**
- Space-themed background (stars, planets)
- Glassmorphism effects
- Smooth animations
- Responsive layout

**Phase 6: Developer Experience**
- Token value display
- Source code preview
- Component search
- Documentation

---

## Token Purity Rules

**MANDATORY:** All components must use ONLY token values from `tokens.css` / `tokens.ts`:

- ❌ No hardcoded hex values (`#3732A8`)
- ❌ No magic numbers (`16px`, `24px`)
- ❌ No inline styles
- ✅ Use CSS variables: `var(--color-brand-primary)`
- ✅ Use token constants: `colorLight['brand-primary']`
- ✅ Use spacing tokens: `var(--spacing-inset-md)`
- ✅ Use typography tokens: `var(--typography-font-size-body-md)`

**Extensibility:** New tokens can be added to `tokens.css` / `tokens.ts` without breaking existing components.

---

## Technical Stack

- **Framework:** React 18 with Vite
- **Language:** TypeScript
- **Styling:** CSS Modules or styled-components (token-driven)
- **Deployment:** Static site (Vite build)
- **State:** React Context for theme, local state for UI

---

## Development Principles

1. **Token First:** Every style decision starts with "which token?"
2. **Atomic Hierarchy:** Primitives → Atoms → Organisms
3. **Interactive Documentation:** Show, don't just tell
4. **Theme Consistency:** Light/dark must be pixel-perfect mirrors
5. **Performance:** GPU-accelerated animations, lazy loading
6. **Accessibility:** WCAG contrast compliance in both themes

---

## File Structure

```
UIMaga/
├── .planning/
│   ├── PROJECT.md
│   ├── REQUIREMENTS.md
│   ├── ROADMAP.md
│   ├── STATE.md
│   └── codebase/
├── src/
│   ├── assets/
│   ├── tokens/
│   │   ├── tokens.css
│   │   └── tokens.ts
│   ├── components/
│   │   ├── primitives/
│   │   ├── atoms/
│   │   └── organisms/
│   ├── App.tsx
│   └── main.tsx
├── public/
└── AGENTS.md
```

---

## Next Steps

**To start Phase 1:**
1. Run `/gsd-discuss-phase 1` — Clarify approach and gather context
2. Run `/gsd-plan-phase 1` — Create detailed execution plan
3. Run `/gsd-execute-phase 1` — Build token display components

**To review progress:**
- Check `.planning/STATE.md` for current phase status
- Check `.planning/REQUIREMENTS.md` for requirement traceability
- Check `.planning/ROADMAP.md` for phase goals

---

*Generated: 2025-01-10*
*Last updated: 2025-01-10 after project initialization*
