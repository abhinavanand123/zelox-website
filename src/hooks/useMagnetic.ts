import { useEffect } from 'react'

/**
 * Magnetic buttons: any [data-magnetic] element inside `root` gently follows the
 * pointer while hovered, springing back on leave.
 */
export function useMagnetic(root: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current
    if (!el) return
    const nodes = Array.from(el.querySelectorAll<HTMLElement>('[data-magnetic]'))
    const teardowns: (() => void)[] = []

    nodes.forEach((node) => {
      const move = (e: PointerEvent) => {
        const r = node.getBoundingClientRect()
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.22
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.32
        node.style.transform = `translate(${dx}px,${dy}px)`
      }
      const reset = () => { node.style.transform = 'translate(0,0)' }
      node.addEventListener('pointermove', move)
      node.addEventListener('pointerleave', reset)
      teardowns.push(() => {
        node.removeEventListener('pointermove', move)
        node.removeEventListener('pointerleave', reset)
      })
    })

    return () => teardowns.forEach((t) => t())
  }, [root])
}
