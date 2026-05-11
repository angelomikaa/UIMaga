import { memo } from 'react'
import { ColorSwatch } from '../../atoms/ColorSwatch'

interface SemanticSectionProps {
  title: string
  tokens: string[]
  colors: Record<string, string>
  onCopy: (text: string) => void
}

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

interface PrimitiveScaleRowProps {
  title: string
  entries: Record<string, string>
  onCopy: (text: string) => void
}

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