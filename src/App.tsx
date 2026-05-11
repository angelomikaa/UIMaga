import { useState, useEffect } from 'react'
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
import './App.css'
import './showcase.css'
import logoUrl from './assets/LOGO.svg'

type Theme = 'light' | 'dark'
type TypoVariant = 'default' | 'desktop' | 'mobile'

function AmbientArc() {
  return (
    <svg
      className="showcase-ambient-arc"
      viewBox="0 0 800 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ '--stroke-width': 'var(--svg-stroke-lg)' } as React.CSSProperties}
    >
      <path
        d="M560 800C493.1 800 427.4 786.9 365.3 761.3C303.2 735.7 246.9 698.2 199.3 650.7C151.8 603.1 114.3 546.8 88.7 484.7C63.1 422.6 50 356.9 50 290C50 223.1 63.1 157.4 88.7 95.3C114.3 33.2 151.8 -23.1 199.3 -70.7C246.9 -118.2 303.2 -155.7 365.3 -181.3C427.4 -206.9 493.1 -220 560 -220"
        stroke="var(--color-background-brand-subtle)"
        strokeWidth="var(--svg-stroke-lg)"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

function AmbientDiagonal() {
  return (
    <svg
      className="showcase-ambient-diagonal"
      viewBox="0 0 800 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <line
        x1="100"
        y1="800"
        x2="700"
        y2="0"
        stroke="var(--color-background-brand-subtle)"
        className="stroke-md"
        strokeLinecap="round"
      />
    </svg>
  )
}

function AmbientDoubleArc() {
  return (
    <svg
      className="showcase-ambient-double-arc"
      viewBox="0 0 800 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M-100 700L700-100"
        stroke="var(--color-background-brand-subtle)"
        className="stroke-lg"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M0 800L800 0"
        stroke="var(--color-background-brand-subtle)"
        className="stroke-sm"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

function AmbientRing() {
  return (
    <svg
      className="showcase-ambient-ring"
      viewBox="0 0 800 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle
        cx="400"
        cy="400"
        r="320"
        stroke="var(--color-background-brand-subtle)"
        className="stroke-md"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

function AmbientGlow() {
  return (
    <div className="showcase-ambient-glow" aria-hidden="true" />
  )
}

function isColorLight(hex: string): boolean {
  const c = hex.replace('#', '')
  const r = parseInt(c.substring(0, 2), 16)
  const g = parseInt(c.substring(2, 4), 16)
  const b = parseInt(c.substring(4, 6), 16)
  return (r * 299 + g * 587 + b * 114) / 1000 > 160
}

function ColorSwatch({ name, value, varRef }: { name: string; value: string; varRef: string }) {
  const light = isColorLight(value)
  return (
    <div className="swatch" style={{ background: value }}>
      <span className={`swatch-label ${light ? 'dark-text' : 'light-text'}`}>
        <span className="swatch-name">{name}</span>
        <span className="swatch-value">{value}</span>
      </span>
      <button
        className={`swatch-copy ${light ? 'dark-text' : 'light-text'}`}
        onClick={() => navigator.clipboard.writeText(varRef)}
        title="Copy CSS variable"
      >
        {varRef}
      </button>
    </div>
  )
}

function PrimitiveScaleRow({
  title,
  entries,
}: {
  title: string
  entries: Record<string, string>
}) {
  return (
    <div className="scale-row">
      <h3 className="scale-title">{title}</h3>
      <div className="scale-swatches">
        {Object.entries(entries).map(([step, value]) => (
          <ColorSwatch
            key={step}
            name={step}
            value={value}
            varRef={`var(--primitives-color-${title.toLowerCase()}-${step})`}
          />
        ))}
      </div>
    </div>
  )
}

function SemanticSection({
  title,
  tokens,
  colors,
}: {
  title: string
  tokens: string[]
  colors: Record<string, string>
}) {
  const grouped: Record<string, Record<string, string>> = {}
  for (const token of tokens) {
    const parts = token.split('-')
    const group = parts[0]
    if (!grouped[group]) grouped[group] = {}
    grouped[group][parts.slice(1).join('-')] = colors[token]
  }
  return (
    <div className="semantic-section">
      <h3 className="section-title">{title}</h3>
      {Object.entries(grouped).map(([group, entries]) => (
        <div key={group} className="semantic-group">
          <div className="semantic-swatches">
            {Object.entries(entries).map(([name, value]) => (
              <ColorSwatch
                key={name}
                name={`${group}-${name}`}
                value={value}
                varRef={`var(--color-${group}-${name})`}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function TypographyShowcase({ variant }: { variant: TypoVariant }) {
  const typoMap =
    variant === 'desktop' ? typographyDesktop : variant === 'mobile' ? typographyMobile : typography

  const families: Record<string, string> = {}
  const sizes: Record<string, number> = {}
  const weights: Record<string, number> = {}

  for (const [k, v] of Object.entries(typoMap)) {
    if (k.startsWith('font-family-')) families[k.replace('font-family-', '')] = String(v)
    else if (k.startsWith('font-size-')) sizes[k.replace('font-size-', '')] = Number(v)
    else if (k.startsWith('font-weight-')) weights[k.replace('font-weight-', '')] = Number(v)
  }

  const typoCategories = ['display', 'heading', 'title', 'body', 'label', 'caption']
  const sizeTiers = ['2xl', 'xl', 'lg', 'md', 'sm', 'xs']

  const allTierSizes: Record<string, number> = {}
  for (const [k, v] of Object.entries(sizes)) {
    allTierSizes[k] = v
  }

  const tableRows = typoCategories.map((cat) => {
    const family = families[cat] || families['heading'] || 'Inter'
    const weight = weights[cat] || weights[cat + '-strong'] || 400
    const cells = sizeTiers.map((tier) => {
      const size = allTierSizes[cat + '-' + tier]
      return size != null ? { key: cat + '-' + tier, size, family, weight } : null
    }).filter(Boolean)
    return cells.length > 0 ? { cat, family, weight, cells } : null
  }).filter(Boolean)

  const hasTier = (tier: string) => tableRows.some((row) => row!.cells.some((c) => c!.key.endsWith('-' + tier)))
  const activeTiers = sizeTiers.filter(hasTier)

  return (
    <div className="typography-showcase">
      <span className="typo-brace typo-brace--open" aria-hidden="true">{'{'}</span>
      <span className="typo-brace typo-brace--close" aria-hidden="true">{'}'}</span>

      <div className="typo-families">
        <h3 className="section-title">Font Families</h3>
        <div className="typo-family-list">
          {Object.entries(families).map(([name, family]) => (
            <div key={name} className="typo-family-item" style={{ fontFamily: family }}>
              <span className="typo-family-name">{name}</span>
              <span className="typo-family-value" style={{ fontFamily: 'Inter' }}>{family}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="typo-scales">
        <h3 className="section-title">Type Scale</h3>
        <div className="typo-table" style={{ '--typo-cols': activeTiers.length } as React.CSSProperties}>
          <div className="typo-table-head">
            <div className="typo-table-corner" />
            {activeTiers.map((tier) => (
              <div key={tier} className="typo-table-th">{tier}</div>
            ))}
          </div>
          {tableRows.map((row) => (
            <div key={row!.cat} className="typo-table-row">
              <div className="typo-table-cat">
                <span className="typo-table-cat-name">{row!.cat}</span>
              </div>
              {activeTiers.map((tier) => {
                const cell = row!.cells.find((c) => c!.key.endsWith('-' + tier))
                if (!cell) return <div key={tier} className="typo-table-cell typo-table-cell--empty" />
                const previewSize = Math.min(cell.size, 40)
                return (
                  <div key={tier} className="typo-table-cell">
                    <span
                      className="typo-preview"
                      style={{
                        fontSize: `${previewSize}px`,
                        fontFamily: cell.family,
                        fontWeight: cell.weight,
                        lineHeight: 1.2,
                      }}
                    >
                      Aa
                    </span>
                    <span className="typo-size-value">{cell.size}px</span>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="typo-weights">
        <h3 className="section-title">Font Weights</h3>
        <div className="typo-weight-list">
          {Object.entries(weights).map(([name, weight]) => (
            <div key={name} className="typo-weight-item">
              <span className="typo-weight-preview" style={{ fontWeight: weight, fontFamily: 'Inter' }}>
                Aa
              </span>
              <span className="typo-weight-meta">
                <span className="typo-weight-name">{name}</span>
                <span className="typo-weight-val">{weight}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SpacingShowcase() {
  const insetEntries = Object.entries(spacing).filter(([k]) => k.startsWith('inset-'))
  const gapEntries = Object.entries(spacing).filter(([k]) => k.startsWith('gap-'))
  const stackEntries = Object.entries(spacing).filter(([k]) => k.startsWith('stack-'))
  const layoutEntries = Object.entries(spacing).filter(([k]) => k.startsWith('layout-'))

  return (
    <div className="spacing-showcase">
      <SpacingGroup title="Inset" entries={insetEntries} shape="inset" />
      <SpacingGroup title="Gap" entries={gapEntries} shape="gap" />
      <SpacingGroup title="Stack" entries={stackEntries} shape="stack" />
      <SpacingGroup title="Layout" entries={layoutEntries} shape="layout" />
    </div>
  )
}

const SHAPE_SIZE = 80
const SHAPE_SCALES: Record<string, number> = {
  inset: 0.5,
  gap: 0.6,
  stack: 0.6,
  layout: 0.35,
}

function SpacingGroup({ title, entries, shape }: { title: string; entries: [string, number][]; shape: string }) {
  const scale = SHAPE_SCALES[shape] ?? 0.6
  return (
    <div className="spacing-group">
      <h3 className="section-title">{title}</h3>
      <div className="spacing-grid">
        {entries.map(([name, value]) => {
          const label = name.replace(title.toLowerCase() + '-', '')
          return (
            <div key={name} className="spacing-item">
              <div className="spacing-shape">
                <SpacingShape type={shape} value={value} scale={scale} />
              </div>
              <span className="spacing-name">{label}</span>
              <span className="spacing-value">{value}px</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function SpacingShape({ type, value, scale }: { type: string; value: number; scale: number }) {
  const s = value * scale
  const min = 1.5

  if (type === 'inset') {
    const inset = Math.max(s, min)
    const innerSize = SHAPE_SIZE - inset * 2
    return (
      <svg width={SHAPE_SIZE} height={SHAPE_SIZE} viewBox={`0 0 ${SHAPE_SIZE} ${SHAPE_SIZE}`}>
        <rect x={0} y={0} width={SHAPE_SIZE} height={SHAPE_SIZE} rx={8} className="spacing-shape-outline" />
        {value > 0 && <rect x={inset} y={inset} width={Math.max(innerSize, 2)} height={Math.max(innerSize, 2)} rx={4} className="spacing-shape-indicator" />}
        <rect x={inset} y={inset} width={Math.max(innerSize, 2)} height={Math.max(innerSize, 2)} rx={4} className="spacing-shape-fill" />
      </svg>
    )
  }

  if (type === 'gap') {
    const gap = Math.max(s, min)
    const squareSize = (SHAPE_SIZE - gap) / 2
    return (
      <svg width={SHAPE_SIZE} height={SHAPE_SIZE} viewBox={`0 0 ${SHAPE_SIZE} ${SHAPE_SIZE}`}>
        <rect x={0} y={(SHAPE_SIZE - squareSize) / 2} width={Math.max(squareSize, 2)} height={squareSize} rx={4} className="spacing-shape-fill" />
        {value > 0 && <rect x={squareSize} y={(SHAPE_SIZE - squareSize) / 2} width={gap} height={squareSize} rx={2} className="spacing-shape-indicator" />}
        <rect x={squareSize + gap} y={(SHAPE_SIZE - squareSize) / 2} width={Math.max(squareSize, 2)} height={squareSize} rx={4} className="spacing-shape-fill" />
      </svg>
    )
  }

  if (type === 'stack') {
    const gap = Math.max(s, min)
    const barHeight = (SHAPE_SIZE - gap) / 2
    return (
      <svg width={SHAPE_SIZE} height={SHAPE_SIZE} viewBox={`0 0 ${SHAPE_SIZE} ${SHAPE_SIZE}`}>
        <rect x={0} y={0} width={SHAPE_SIZE} height={Math.max(barHeight, 2)} rx={4} className="spacing-shape-fill" />
        {value > 0 && <rect x={0} y={barHeight} width={SHAPE_SIZE} height={gap} rx={2} className="spacing-shape-indicator" />}
        <rect x={0} y={barHeight + gap} width={SHAPE_SIZE} height={Math.max(barHeight, 2)} rx={4} className="spacing-shape-fill" />
      </svg>
    )
  }

  if (type === 'layout') {
    const margin = Math.max(s, min)
    const innerW = SHAPE_SIZE - margin * 2
    const innerH = SHAPE_SIZE - margin * 2
    return (
      <svg width={SHAPE_SIZE} height={SHAPE_SIZE} viewBox={`0 0 ${SHAPE_SIZE} ${SHAPE_SIZE}`}>
        <rect x={0} y={0} width={SHAPE_SIZE} height={SHAPE_SIZE} rx={8} className="spacing-shape-outline" />
        {value > 0 && <>
          <rect x={0} y={0} width={margin} height={SHAPE_SIZE} rx={4} className="spacing-shape-indicator" />
          <rect x={SHAPE_SIZE - margin} y={0} width={margin} height={SHAPE_SIZE} rx={4} className="spacing-shape-indicator" />
          <rect x={margin} y={0} width={Math.max(innerW, 0)} height={margin} className="spacing-shape-indicator" />
          <rect x={margin} y={SHAPE_SIZE - margin} width={Math.max(innerW, 0)} height={margin} className="spacing-shape-indicator" />
        </>}
        <rect x={margin} y={margin} width={Math.max(innerW, 2)} height={Math.max(innerH, 2)} rx={4} className="spacing-shape-fill" />
      </svg>
    )
  }

  return null
}

function RadiusShowcase() {
  return (
    <div className="radius-showcase">
      {Object.entries(radius).map(([name, value]) => (
        <div key={name} className="radius-item">
          <div
            className="radius-box"
            style={{
              borderRadius: value > 100 ? '50%' : `${value}px`,
            }}
          />
          <span className="radius-name">{name}</span>
          <span className="radius-value">{value > 100 ? '9999px' : `${value}px`}</span>
        </div>
      ))}
    </div>
  )
}

function OpacityShowcase() {
  return (
    <div className="opacity-showcase">
      {Object.entries(opacity).map(([name, value]) => (
        <div key={name} className="opacity-item">
          <div className="opacity-checkerboard">
            <div className="opacity-bar" style={{ opacity: value }} />
          </div>
          <span className="opacity-name">{name}</span>
          <span className="opacity-value">{value}</span>
        </div>
      ))}
    </div>
  )
}

function BorderWidthShowcase() {
  return (
    <div className="border-width-showcase">
      {Object.entries(borderWidth).map(([name, value]) => (
        <div key={name} className="border-width-item">
          <div
            className="border-width-box"
            style={{ borderWidth: `${value}px`, borderStyle: 'solid' }}
          />
          <span className="bw-name">{name.replace('width-', '')}</span>
          <span className="bw-value">{value}px</span>
        </div>
      ))}
    </div>
  )
}

function BlurShowcase() {
  return (
    <div className="blur-showcase">
      {Object.entries(blur).map(([name, value]) => (
        <div key={name} className="blur-item">
          <div className="blur-box" style={{ filter: `blur(${value}px)` }} />
          <span className="blur-name">{name}</span>
          <span className="blur-value">{value}px</span>
        </div>
      ))}
    </div>
  )
}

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

function App() {
  const [theme, setTheme] = useState<Theme>('light')
  const [activeSection, setActiveSection] = useState<string>('colors')
  const [typoVariant, setTypoVariant] = useState<TypoVariant>('default')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light')
  }, [theme])

  const currentColors = theme === 'light' ? colorLight : colorDark

  const sections = [
    { id: 'colors', label: 'Colors' },
    { id: 'typography', label: 'Typography' },
    { id: 'spacing', label: 'Spacing' },
    { id: 'radius', label: 'Radius' },
    { id: 'opacity', label: 'Opacity' },
    { id: 'border', label: 'Border' },
    { id: 'blur', label: 'Blur' },
  ]

  return (
    <div className="showcase">
      <div className="showcase-ambient" aria-hidden="true">
        <AmbientArc />
        <AmbientDiagonal />
        <AmbientDoubleArc />
        <AmbientRing />
        <AmbientGlow />
      </div>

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
        <div className="showcase-controls">
          <div className="theme-toggle">
            <button
              className={`toggle-btn ${theme === 'light' ? 'active' : ''}`}
              onClick={() => setTheme('light')}
            >
              Light
            </button>
            <button
              className={`toggle-btn ${theme === 'dark' ? 'active' : ''}`}
              onClick={() => setTheme('dark')}
            >
              Dark
            </button>
          </div>
        </div>
      </header>

      <nav className="showcase-nav">
        {sections.map((s) => (
          <button
            key={s.id}
            className={`nav-btn ${activeSection === s.id ? 'active' : ''}`}
            onClick={() => setActiveSection(s.id)}
          >
            {s.label}
          </button>
        ))}
      </nav>

      <main className="showcase-content">
        {activeSection === 'colors' && (
          <div className="colors-section">
            <h2 className="section-heading">Semantic Colors</h2>
            {semanticGroups.map((g) => {
              const tokens = Object.keys(currentColors).filter((k) =>
                k.startsWith(g.prefix + '-')
              )
              if (tokens.length === 0) return null
              return (
                <SemanticSection
                  key={g.prefix}
                  title={g.label}
                  tokens={tokens}
                  colors={currentColors as unknown as Record<string, string>}
                />
              )
            })}

            <h2 className="section-heading" style={{ marginTop: 'var(--spacing-layout-lg)' }}>Primitive Color Scales</h2>
            {scaleOrder.map((scaleName) => {
              const entries = primitivesColorScales[scaleName as keyof typeof primitivesColorScales]
              if (!entries) return null
              return <PrimitiveScaleRow key={scaleName} title={scaleName} entries={entries} />
            })}
          </div>
        )}

        {activeSection === 'typography' && (
          <div className="typography-section">
            <div className="typo-variant-toggle">
              {(['default', 'desktop', 'mobile'] as TypoVariant[]).map((v) => (
                <button
                  key={v}
                  className={`toggle-btn ${typoVariant === v ? 'active' : ''}`}
                  onClick={() => setTypoVariant(v)}
                >
                  {v.charAt(0).toUpperCase() + v.slice(1)}
                </button>
              ))}
            </div>
            <TypographyShowcase variant={typoVariant} />
          </div>
        )}

        {activeSection === 'spacing' && <SpacingShowcase />}
        {activeSection === 'radius' && <RadiusShowcase />}
        {activeSection === 'opacity' && <OpacityShowcase />}
        {activeSection === 'border' && <BorderWidthShowcase />}
        {activeSection === 'blur' && <BlurShowcase />}
      </main>
    </div>
  )
}

export default App

