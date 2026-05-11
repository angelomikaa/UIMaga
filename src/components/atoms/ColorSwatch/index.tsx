import { memo } from 'react'
import './style.css'

function isColorLight(hex: string): boolean {
  const c = hex.replace('#', '')
  const r = parseInt(c.substring(0, 2), 16)
  const g = parseInt(c.substring(2, 4), 16)
  const b = parseInt(c.substring(4, 6), 16)
  return (r * 299 + g * 587 + b * 114) / 1000 > 160
}

interface ColorSwatchProps {
  name: string
  value: string
  varRef: string
  onCopy?: (text: string) => void
}

export const ColorSwatch = memo(function ColorSwatch({ name, value, varRef, onCopy }: ColorSwatchProps) {
  const light = isColorLight(value)

  return (
    <div className="swatch" style={{ background: value }}>
      <span className={`swatch-label ${light ? 'swatch-label--dark' : 'swatch-label--light'}`}>
        <span className="swatch-name">{name}</span>
        <span className="swatch-value">{value}</span>
      </span>
      <button
        className={`swatch-copy ${light ? 'swatch-label--dark' : 'swatch-label--light'}`}
        onClick={() => onCopy?.(varRef)}
        title="Copy CSS variable"
      >
        {varRef}
      </button>
    </div>
  )
})