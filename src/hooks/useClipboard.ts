import { useState, useCallback, useRef } from 'react'

/**
 * Hook for copying text to the clipboard with temporary "copied" feedback state.
 *
 * @param timeout - Duration in ms the `copied` flag stays true (default 2000)
 * @returns `{ copied, copy }` — `copied` is true briefly after a successful copy
 *
 * @example
 * const { copied, copy } = useClipboard(1500)
 * <button onClick={() => copy('var(--color-brand)')}>{copied ? 'Copied!' : 'Copy'}</button>
 */
export function useClipboard(timeout = 2000) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopied(false), timeout)
      return true
 } catch (err) {
 console.warn('[useClipboard] Copy failed:', err)
 return false
 }
  }, [timeout])

  return { copied, copy }
}