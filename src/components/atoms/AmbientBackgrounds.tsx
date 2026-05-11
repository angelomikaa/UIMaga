import { memo } from 'react'

function Arc() {
  return (
    <svg className="showcase-ambient-arc" viewBox="0 0 800 800" fill="none" aria-hidden="true">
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

function Diagonal() {
  return (
    <svg className="showcase-ambient-diagonal" viewBox="0 0 800 800" fill="none" aria-hidden="true">
      <line
        x1="100" y1="800" x2="700" y2="0"
        stroke="var(--color-background-brand-subtle)"
        strokeWidth="var(--svg-stroke-md)"
        strokeLinecap="round"
      />
    </svg>
  )
}

function DoubleArc() {
  return (
    <svg className="showcase-ambient-double-arc" viewBox="0 0 800 800" fill="none" aria-hidden="true">
      <path d="M-100 700L700-100" stroke="var(--color-background-brand-subtle)" strokeWidth="var(--svg-stroke-lg)" strokeLinecap="round" fill="none" />
      <path d="M0 800L800 0" stroke="var(--color-background-brand-subtle)" strokeWidth="var(--svg-stroke-md)" strokeLinecap="round" fill="none" />
    </svg>
  )
}

function Ring() {
  return (
    <svg className="showcase-ambient-ring" viewBox="0 0 800 800" fill="none" aria-hidden="true">
      <circle cx="400" cy="400" r="320" stroke="var(--color-background-brand-subtle)" strokeWidth="var(--svg-stroke-lg)" strokeLinecap="round" fill="none" />
    </svg>
  )
}

function Glow() {
  return <div className="showcase-ambient-glow" aria-hidden="true" />
}

/**
 * Decorative SVG backgrounds (arcs, diagonals, rings, glow) rendered behind the showcase content.
 * Uses only token-based colors and stroke widths. Purely visual — marked `aria-hidden`.
 */
export const AmbientBackgrounds = memo(function AmbientBackgrounds() {
  return (
    <div className="showcase-ambient" aria-hidden="true">
      <Arc />
      <Diagonal />
      <DoubleArc />
      <Ring />
      <Glow />
    </div>
  )
})