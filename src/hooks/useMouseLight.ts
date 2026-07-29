import { useEffect } from 'react'

/**
 * Mouse-reactive lighting: tracks the pointer and updates the --mx / --my CSS
 * custom properties on <html>, throttled to one write per animation frame.
 */
export function useMouseLight() {
  useEffect(() => {
    let pending = false
    const onMove = (e: PointerEvent) => {
      if (pending) return
      pending = true
      requestAnimationFrame(() => {
        const s = document.documentElement.style
        s.setProperty('--mx', e.clientX + 'px')
        s.setProperty('--my', e.clientY + 'px')
        pending = false
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
}
