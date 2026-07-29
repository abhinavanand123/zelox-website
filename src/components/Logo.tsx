type Props = {
  size?: number
  /** unique gradient id so multiple logos on one page don't collide */
  gid: string
  /** apply the pulsing bolt animation (used large on the Company page) */
  pulse?: boolean
}

/** The Zelox diamond-and-bolt mark, drawn with the accent → accent2 gradient. */
export default function Logo({ size = 26, gid, pulse = false }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      <defs>
        <linearGradient id={gid} x1="12" y1="10" x2="108" y2="110" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--zx-accent,#ff8a5c)" />
          <stop offset="1" stopColor="var(--zx-accent2,#ff5c8a)" />
        </linearGradient>
      </defs>
      <path d="M60 7 L110 60 L60 113 L10 60 Z" stroke={`url(#${gid})`} strokeWidth={pulse ? 7 : 9} strokeLinejoin="round" />
      <path
        d="M67 26 L40 64 L57 64 L50 94 L83 52 L64 52 Z"
        fill={`url(#${gid})`}
        style={pulse ? { animation: 'zx-boltpulse 2.6s ease-in-out infinite' } : undefined}
      />
    </svg>
  )
}
