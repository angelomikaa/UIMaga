import { memo } from 'react'
import { ColorSwatch } from '../../atoms/ColorSwatch'

/** Props for the SemanticSection component. */
interface SemanticSectionProps {
  /** Section heading (e.g. "Background", "Text"). */
  title: string
  /** List of semantic token keys to display. */
  tokens: string[]
  /** Map of token key → hex value for the current theme. */
  colors: Record<string, string>
  /** Copy-to-clipboard handler. */
  onCopy: (text: string) => void
}

/**
 * Renders a group of semantic color tokens, automatically subgrouped by prefix.
 *
 * @example
 * <SemanticSection title="Background" tokens={['background-brand', 'background-error']} colors={colors} onCopy={copy} />
 */
export const SemanticSection = memo(function SemanticSection({ title, tokens, colors, onCopy }: SemanticSectionProps) {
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
                onCopy={onCopy}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
})

/** Props for the PrimitiveScaleRow component. */
interface PrimitiveScaleRowProps {
  /** Scale name (e.g. "grey", "brand"). */
  title: string
  /** Map of scale step → hex value. */
  entries: Record<string, string>
  /** Copy-to-clipboard handler. */
  onCopy: (text: string) => void
}

/**
 * Renders a row of primitive color scale swatches (e.g. grey-0 through grey-1000).
 *
 * @example
 * <PrimitiveScaleRow title="brand" entries={primitivesColorScales.brand} onCopy={copy} />
 */
export const PrimitiveScaleRow = memo(function PrimitiveScaleRow({ title, entries, onCopy }: PrimitiveScaleRowProps) {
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
            onCopy={onCopy}
          />
        ))}
      </div>
    </div>
  )
})