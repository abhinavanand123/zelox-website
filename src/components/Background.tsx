/**
 * The fixed, layered animated background shared across every page: base radial
 * wash, two drifting accent blooms, a pointer-following spotlight (--mx/--my),
 * and a masked, panning grid.
 */
export default function Background() {
  return (
    <>
      <div style={{ position: 'fixed', inset: 0, zIndex: -3, background: 'radial-gradient(120% 90% at 50% -10%,var(--bg-deep) 0%,var(--bg) 60%)' }} />
      <div style={{ position: 'fixed', inset: '-25%', zIndex: -2, pointerEvents: 'none', background: 'radial-gradient(38% 34% at 30% 20%,color-mix(in srgb,var(--zx-accent2) 20%,transparent),transparent 70%)', animation: 'zx-drift 22s ease-in-out infinite', filter: 'blur(30px)' }} />
      <div style={{ position: 'fixed', inset: '-25%', zIndex: -2, pointerEvents: 'none', background: 'radial-gradient(34% 30% at 72% 12%,color-mix(in srgb,var(--zx-accent) 22%,transparent),transparent 70%)', animation: 'zx-drift2 26s ease-in-out infinite', filter: 'blur(24px)' }} />
      <div style={{ position: 'fixed', inset: 0, zIndex: -2, pointerEvents: 'none', background: 'radial-gradient(560px circle at var(--mx) var(--my),color-mix(in srgb,var(--zx-accent) 12%,transparent),transparent 60%)', transition: 'background .12s linear' }} />
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, pointerEvents: 'none', opacity: 0.55, backgroundImage: 'linear-gradient(var(--fill) 1px,transparent 1px),linear-gradient(90deg,var(--fill) 1px,transparent 1px)', backgroundSize: '64px 64px', animation: 'zx-gridpan 8s linear infinite', WebkitMaskImage: 'radial-gradient(circle at 50% 16%,#000,transparent 76%)', maskImage: 'radial-gradient(circle at 50% 16%,#000,transparent 76%)' }} />
    </>
  )
}
