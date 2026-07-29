import { useEffect } from 'react'

/**
 * Scroll-reveal: watches every [data-reveal] element inside `root` and adds the
 * `is-in` class (with optional per-element data-reveal-delay) when it enters the
 * viewport. Optionally fires `onBars` the first time a [data-reveal-bars] element
 * reveals, used to trigger the benchmark bar-fill animation.
 */
export function useReveal(
  root: React.RefObject<HTMLElement | null>,
  onBars?: () => void,
) {
  useEffect(() => {
    const el = root.current
    if (!el) return

    const id = window.setTimeout(() => {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (!en.isIntersecting) return
            const target = en.target as HTMLElement
            const delay = Number(target.getAttribute('data-reveal-delay')) || 0
            window.setTimeout(() => target.classList.add('is-in'), delay)
            if (target.getAttribute('data-reveal-bars') !== null) onBars?.()
            io.unobserve(target)
          })
        },
        { threshold: 0.14, rootMargin: '0px 0px -8% 0px' },
      )
      el.querySelectorAll<HTMLElement>('[data-reveal]').forEach((n) => io.observe(n))
      cleanup = () => io.disconnect()
    }, 60)

    let cleanup = () => {}
    return () => {
      window.clearTimeout(id)
      cleanup()
    }
  }, [root, onBars])
}
