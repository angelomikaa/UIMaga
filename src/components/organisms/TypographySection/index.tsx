import { memo } from 'react'
import {
  typography,
  typographyDesktop,
  typographyMobile,
} from '../../../tokens'

type TypoVariant = 'default' | 'desktop' | 'mobile'

/** Props for the TypographySection component. */
interface TypographySectionProps {
  /** Active typography variant to display. */
  variant: TypoVariant
  /** Callback when the user switches variants. */
  onVariantChange: (v: TypoVariant) => void
}

/**
 * Displays typography tokens organized into font families, type scale table, and font weights.
 * Supports switching between default, desktop, and mobile variant scales.
 *
 * @example
 * <TypographySection variant="desktop" onVariantChange={setVariant} />
 */
export const TypographySection = memo(function TypographySection({ variant, onVariantChange }: TypographySectionProps) {
  const typoMap = variant === 'desktop' ? typographyDesktop : variant === 'mobile' ? typographyMobile : typography

  const families: Record<string, string> = {}
  const sizes: Record<string, number> = {}
  const weights: Record<string, number> = {}

  for (const [k, v] of Object.entries(typoMap)) {
    if (k.startsWith('font-family-')) families[k.replace('font-family-', '')] = String(v)
    else if (k.startsWith('font-size-')) sizes[k.replace('font-size-', '')] = Number(v)
    else if (k.startsWith('font-weight-')) weights[k.replace('font-weight-', '')] = Number(v)
  }

  return (
    <div className="typography-section">
      <div className="typo-variant-toggle">
        {(['default', 'desktop', 'mobile'] as TypoVariant[]).map((v) => (
          <button
            key={v}
            className={`toggle-btn ${variant === v ? 'active' : ''}`}
            onClick={() => onVariantChange(v)}
          >
            {v.charAt(0).toUpperCase() + v.slice(1)}
          </button>
        ))}
      </div>
      <TypographyShowcase families={families} sizes={sizes} weights={weights} />
    </div>
  )
})

interface TypographyShowcaseProps {
  families: Record<string, string>
  sizes: Record<string, number>
  weights: Record<string, number>
}

const TypographyShowcase = memo(function TypographyShowcase({ families, sizes, weights }: TypographyShowcaseProps) {
  const typoCategories = ['display', 'heading', 'title', 'body', 'label', 'caption']
  const sizeTiers = ['2xl', 'xl', 'lg', 'md', 'sm', 'xs']

  const tableRows = typoCategories.map((cat) => {
    const family = families[cat] || families['heading'] || typography['font-family-heading']
    const weight = weights[cat] || weights[cat + '-strong'] || 400
    const cells = sizeTiers.map((tier) => {
      const size = sizes[cat + '-' + tier]
      return size != null ? { key: cat + '-' + tier, size, family, weight } as const : null
    }).filter(Boolean)
    return cells.length > 0 ? { cat, family, weight, cells } as const : null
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
              <span className="typo-family-value" style={{ fontFamily: 'var(--typography-font-family-body)' }}>{family}</span>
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
              <span className="typo-weight-preview" style={{ fontWeight: weight, fontFamily: 'var(--typography-font-family-heading)' }}>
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
})