import { useState, useEffect } from 'react'

/** Light or dark theme variant. */
export type Theme = 'light' | 'dark'

/**
 * Hook for managing light/dark theme with localStorage persistence and system preference detection.
 *
 * @example
 * const { theme, setTheme } = useTheme()
 * // theme persists across reloads, respects prefers-color-scheme on first load
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('uimaga-theme')
    if (saved === 'light' || saved === 'dark') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    localStorage.setItem('uimaga-theme', theme)
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem('uimaga-theme')) {
        setTheme(e.matches ? 'dark' : 'light')
      }
    }
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return { theme, setTheme } as const
}