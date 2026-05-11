import { memo } from 'react'
import './style.css'

function isColorLight(hex: string): boolean {
  const c = hex.replace('#', '')
  const r = parseInt(c.substring(0, 2), 16)
  const g = parseInt(c.substring(2, 4), 16)
  const b = parseInt(c.substring(4, 6), 16)
  return (r * 299 + g * 587 + b * 114) / 1000 > 160
}

/** Props for the ColorSwatch component. */
interface ColorSwatchProps {
  /** Display name of the token (e.g. "background-brand"). */
  name: string
  /** Hex color value (e.g. "#4F46E5"). */
  value: string
  /** CSS variable reference (e.g. "var(--color-background-brand)"). */
  varRef: string
  /** Callback invoked when the user copies the varRef. */
  onCopy?: (text: string) => void
}

/**
 * Displays a color swatch with contrast-aware label and copy-to-clipboard functionality.
 * Text color automatically switches between light/dark based on the background luminance.
 *
 * @example
 * <ColorSwatch name="brand" value="#4F46E5" varRef="var(--color-brand)" onCopy={handleCopy} />
 */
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