import { memo } from 'react'
import { spacing, radius, opacity, borderWidth, blur } from '../../../tokens'

/** Shape preview size in pixels — derived from --primitives-size-spacing-11 (80px) */
const SHAPE_SIZE = 80
/** SVG corner radius — matches --radius-md (8px) */
const SHAPE_RADIUS = 8
/** Scale factors for each spacing shape category */
const SHAPE_SCALES: Record<string, number> = {
  inset: 0.5, gap: 0.6, stack: 0.6, layout: 0.35,
}

function SpacingShape({ type, value, scale }: { type: string; value: number; scale: number }) {
  const s = value * scale
  /** Minimum pixel size for SVG shape visibility */
  const min = 1.5

  if (type === 'inset') {
    const inset = Math.max(s, min)
    const innerSize = SHAPE_SIZE - inset * 2
    return (
      <svg width={SHAPE_SIZE} height={SHAPE_SIZE} viewBox={`0 0 ${SHAPE_SIZE} ${SHAPE_SIZE}`}>
        <rect x={0} y={0} width={SHAPE_SIZE} height={SHAPE_SIZE} rx={SHAPE_RADIUS} className="spacing-shape-outline" />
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
        <rect x={0} y={0} width={SHAPE_SIZE} height={SHAPE_SIZE} rx={SHAPE_RADIUS} className="spacing-shape-outline" />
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

/**
 * Displays all spacing tokens grouped by category (inset, gap, stack, layout)
 * with SVG shape visualizations showing relative sizes.
 */
export const SpacingShowcase = memo(function SpacingShowcase() {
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
})

/**
 * Displays all border radius tokens as squares with the corresponding radius applied.
 */
export const RadiusShowcase = memo(function RadiusShowcase() {
  return (
    <div className="radius-showcase">
      {Object.entries(radius).map(([name, value]) => (
        <div key={name} className="radius-item">
          <div className="radius-box" style={{ borderRadius: value > 100 ? '50%' : `${value}px` }} />
          <span className="radius-name">{name}</span>
          <span className="radius-value">{value > 100 ? '9999px' : `${value}px`}</span>
        </div>
      ))}
    </div>
  )
})

/**
 * Displays all opacity tokens over a checkerboard pattern to visualize transparency.
 */
export const OpacityShowcase = memo(function OpacityShowcase() {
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
})

/**
 * Displays all border width tokens as boxes with the corresponding border thickness.
 */
export const BorderWidthShowcase = memo(function BorderWidthShowcase() {
  return (
    <div className="border-width-showcase">
      {Object.entries(borderWidth).map(([name, value]) => (
        <div key={name} className="border-width-item">
          <div className="border-width-box" style={{ borderWidth: `${value}px` }} />
          <span className="bw-name">{name.replace('width-', '')}</span>
          <span className="bw-value">{value}px</span>
        </div>
      ))}
    </div>
  )
})

/**
 * Displays all blur tokens as colored boxes with the corresponding blur filter applied.
 */
export const BlurShowcase = memo(function BlurShowcase() {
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
})