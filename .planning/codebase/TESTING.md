# Testing Patterns
**Analysis Date:** 2026-05-10

## Test Framework

**Runner:** Not configured

**Current Status:**
- No test runner installed (Vitest, Jest, etc.)
- No test configuration files present
- No test scripts in `package.json`

**Package.json Scripts:**
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  }
}
```

**Recommended Setup:**
```bash
# Install Vitest (recommended for Vite projects)
npm install -D vitest @testing-library/react @testing-library/jest-dom

# Add test script to package.json
"test": "vitest",
"test:ui": "vitest --ui",
"test:coverage": "vitest --coverage"
```

## Test File Organization

**Current State:**
- No test files detected
- No `__tests__` directory
- No `*.test.*` or `*.spec.*` files in `src/`

**Recommended Location:**
```
src/
├── __tests__/           # Test utilities and mocks
├── App.test.tsx         # Component tests
├── main.test.tsx        # Entry point tests
└── tokens/
    └── tokens.test.ts   # Token utility tests
```

**Naming Convention:**
- Test files: `*.test.ts`, `*.test.tsx`
- Co-located with source files or in `__tests__` directories

## Test Structure

**Recommended Pattern (Vitest + Testing Library):**
```typescript
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders the main heading', () => {
    render(<App />)
    expect(screen.getByText(/UI/i)).toBeInTheDocument()
  })
})
```

**Setup Pattern:**
```typescript
// src/__tests__/setup.ts
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => {
  cleanup()
})
```

## Fixtures and Factories

**Design Token Testing:**
```typescript
// src/tokens/__tests__/tokens.test.ts
import { describe, it, expect } from 'vitest'
import { colorLight, colorDark, spacing, getVar } from '../tokens'

describe('Design Tokens', () => {
  describe('colorLight', () => {
    it('should have all semantic color groups', () => {
      expect(colorLight).toHaveProperty('background-page')
      expect(colorLight).toHaveProperty('text-primary')
      expect(colorLight).toHaveProperty('border-default')
    })
  })

  describe('spacing', () => {
    it('should have spacing tokens for all categories', () => {
      expect(spacing).toHaveProperty('inset-none')
      expect(spacing).toHaveProperty('gap-none')
      expect(spacing).toHaveProperty('stack-none')
      expect(spacing).toHaveProperty('layout-none')
    })
  })
})
```

**Token Utility Functions:**
```typescript
describe('Utility Functions', () => {
  it('getVar should return CSS variable syntax', () => {
    expect(getVar('color-background-page')).toBe('var(--color-background-page)')
  })
})
```

## Component Testing Patterns

**Basic Component Test:**
```typescript
// src/__tests__/App.test.tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from '../App'

describe('App Component', () => {
  it('renders without crashing', () => {
    render(<App />)
    expect(screen.getByRole('main')).toBeInTheDocument()
  })

  it('displays theme toggle buttons', () => {
    render(<App />)
    expect(screen.getByRole('button', { name: /light/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /dark/i })).toBeInTheDocument()
  })
})
```

**Theme Toggle Test:**
```typescript
import { fireEvent } from '@testing-library/react'

describe('Theme Toggle', () => {
  it('should toggle between light and dark themes', async () => {
    render(<App />)
    
    const darkButton = screen.getByRole('button', { name: /dark/i })
    fireEvent.click(darkButton)
    
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })
})
```

## Mocking

**Current State:** No mocking infrastructure

**Recommended Mock Pattern:**
```typescript
// src/__tests__/__mocks__/clipboard.ts
export const mockClipboard = {
  writeText: vi.fn(),
}

Object.assign(navigator, { clipboard: mockClipboard })
```

**Component with Mock:**
```typescript
import { vi } from 'vitest'

// Mock clipboard API
const mockWriteText = vi.fn()
Object.assign(navigator, { 
  clipboard: { writeText: mockWriteText } 
})

it('copies CSS variable on button click', async () => {
  render(<ColorSwatch name="test" value="#fff" varRef="--color-test" />)
  
  const copyButton = screen.getByRole('button')
  fireEvent.click(copyButton)
  
  expect(mockWriteText).toHaveBeenCalledWith('--color-test')
})
```

**What to Mock:**
- External APIs (clipboard, localStorage)
- Network requests (if any are added)
- Complex dependencies

**What NOT to Mock:**
- Design token values (test with real tokens)
- Component rendering
- User interactions

## Coverage

**Requirements:** None enforced currently

**Recommended Configuration:**
```typescript
// vitest.config.ts
export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80,
      },
    },
  },
})
```

**View Coverage:**
```bash
npm run test:coverage
```

## Test Types

**Unit Tests:**
- Token value validation
- Utility function correctness
- Type safety checks

**Integration Tests:**
- Component rendering with real tokens
- Theme switching behavior
- CSS variable generation

**E2E Tests:** Not configured
- Consider Playwright or Cypress for visual regression testing
- Important for design system to catch visual regressions

## Recommended Test Strategy

**Priority 1: Token Tests**
```typescript
// Test that all token categories exist
// Test utility functions generate correct CSS
// Test type exports are correct
```

**Priority 2: Component Tests**
```typescript
// Test App renders without errors
// Test theme toggle functionality
// Test navigation between sections
```

**Priority 3: Visual Tests**
```typescript
// Consider Storybook for component documentation
// Chromatic or Percy for visual regression
```

## Common Patterns

**Async Testing:**
```typescript
import { waitFor } from '@testing-library/react'

it('loads and displays data', async () => {
  render(<Component />)
  
  await waitFor(() => {
    expect(screen.getByText(/loaded/i)).toBeInTheDocument()
  })
})
```

**Error Testing:**
```typescript
import { expect, vi } from 'vitest'

it('handles errors gracefully', () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  
  expect(() => {
    render(<BrokenComponent />)
  }).not.toThrow()
})
```

**Custom Render:**
```typescript
// src/__tests__/utils.tsx
import { render as baseRender } from '@testing-library/react'

export function render(ui: React.ReactNode) {
  return baseRender(ui, {
    wrapper: ({ children }) => (
      <div data-theme="light">{children}</div>
    ),
  })
}
```

---

*Testing analysis: 2026-05-10*
