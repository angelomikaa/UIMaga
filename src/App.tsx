import { useState, useCallback } from 'react'
import { colorLight, colorDark, primitivesColorScales } from './tokens'
import { useTheme, type Theme } from './hooks/useTheme'
import { useClipboard } from './hooks/useClipboard'
import { AmbientBackgrounds } from './components/atoms/AmbientBackgrounds'
import { SemanticSection, PrimitiveScaleRow } from './components/organisms/ColorSection'
import { TypographySection } from './components/organisms/TypographySection'
import { SpacingShowcase, RadiusShowcase, OpacityShowcase, BorderWidthShowcase, BlurShowcase } from './components/organisms/TokenShowcase'
import './showcase.css'
import logoUrl from './assets/LOGO.svg'

type TypoVariant = 'default' | 'desktop' | 'mobile'
type SectionId = 'colors' | 'typography' | 'spacing' | 'radius' | 'opacity' | 'border' | 'blur'

const semanticGroups = [
  { prefix: 'background', label: 'Background' },
  { prefix: 'text', label: 'Text' },
  { prefix: 'icon', label: 'Icon' },
  { prefix: 'border', label: 'Border' },
  { prefix: 'shape', label: 'Shape' },
  { prefix: 'effect', label: 'Effect' },
  { prefix: 'chart', label: 'Chart' },
]

const scaleOrder = ['grey', 'brand', 'red', 'green', 'yellow', 'blue', 'purple']

const navItems: { id: SectionId; label: string }[] = [
  { id: 'colors', label: 'Colors' },
  { id: 'typography', label: 'Typography' },
  { id: 'spacing', label: 'Spacing' },
  { id: 'radius', label: 'Radius' },
  { id: 'opacity', label: 'Opacity' },
  { id: 'border', label: 'Border' },
  { id: 'blur', label: 'Blur' },
]

/** Light/dark theme toggle button group. */
function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: (t: Theme) => void }) {
  return (
    <div className="theme-toggle">
      <button className={`toggle-btn ${theme === 'light' ? 'active' : ''}`} onClick={() => onToggle('light')}>
        Light
      </button>
      <button className={`toggle-btn ${theme === 'dark' ? 'active' : ''}`} onClick={() => onToggle('dark')}>
        Dark
      </button>
    </div>
  )
}

/** Toast notification shown briefly after copying a token value. */
function Toast({ message }: { message: string }) {
  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="toast-icon">✓</span>
      {message}
    </div>
  )
}

/**
 * Root showcase application — renders token sections with navigation, theme toggle, and copy-to-clipboard.
 */
export default function App() {
  const { theme, setTheme } = useTheme()
  const { copied, copy } = useClipboard()
  const [activeSection, setActiveSection] = useState<SectionId>('colors')
  const [typoVariant, setTypoVariant] = useState<TypoVariant>('default')

  const currentColors = theme === 'light' ? colorLight : colorDark
  const colors = currentColors as unknown as Record<string, string>

  const handleCopy = useCallback((text: string) => {
    copy(text)
  }, [copy])

  return (
    <div className="showcase">
      <AmbientBackgrounds />

      <header className="showcase-header">
        <div className="showcase-brand">
          <img src={logoUrl} alt="" className="showcase-logo" />
          <div className="showcase-title-group">
            <h1 className="showcase-title">
              <span className="showcase-title-ui">UI</span><span className="showcase-title-maga">Maga</span>
            </h1>
            <p className="showcase-subtitle">Design Tokens</p>
          </div>
        </div>
        <ThemeToggle theme={theme} onToggle={setTheme} />
      </header>

      <nav className="showcase-nav" role="tablist">
        {navItems.map(({ id, label }) => (
          <button
            key={id}
            className={`nav-btn ${activeSection === id ? 'active' : ''}`}
            onClick={() => setActiveSection(id)}
            role="tab"
            aria-selected={activeSection === id}
          >
            {label}
          </button>
        ))}
      </nav>

      <main className="showcase-content">
        {activeSection === 'colors' && (
          <div className="colors-section">
            <h2 className="section-heading">Semantic Colors</h2>
            {semanticGroups.map((g) => {
              const tokens = Object.keys(currentColors).filter((k) => k.startsWith(g.prefix + '-'))
              if (tokens.length === 0) return null
              return (
                <SemanticSection key={g.prefix} title={g.label} tokens={tokens} colors={colors} onCopy={handleCopy} />
              )
            })}

            <h2 className="section-heading section-heading--spaced">
              Primitive Color Scales
            </h2>
            {scaleOrder.map((scaleName) => {
              const entries = primitivesColorScales[scaleName as keyof typeof primitivesColorScales]
              if (!entries) return null
              return <PrimitiveScaleRow key={scaleName} title={scaleName} entries={entries} onCopy={handleCopy} />
            })}
          </div>
        )}

        {activeSection === 'typography' && (
          <TypographySection variant={typoVariant} onVariantChange={setTypoVariant} />
        )}

        {activeSection === 'spacing' && <SpacingShowcase />}
        {activeSection === 'radius' && <RadiusShowcase />}
        {activeSection === 'opacity' && <OpacityShowcase />}
        {activeSection === 'border' && <BorderWidthShowcase />}
        {activeSection === 'blur' && <BlurShowcase />}
      </main>

      {copied && <Toast message="CSS variable copied!" />}
    </div>
  )
}