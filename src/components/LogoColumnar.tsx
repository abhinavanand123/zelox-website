type Props = {
  size?: number
  /** unique id prefix so multiple logos on one page don't collide (gradients + clipPath) */
  gid: string
  /** enable the scanning highlight sweep (used large on the Company page) */
  pulse?: boolean
}

const BAR_X = [17, 28, 39, 50, 61, 72]

/**
 * Alternate "columnar Z" mark — a Z built from clipped vertical bars, evoking
 * columnar storage. Ported from a supplied SVG; delays are applied inline per
 * bar instead of the original's `:nth-of-type` CSS (which couldn't match,
 * since the 6 highlight rects are siblings 7–12 among all <rect> children,
 * not 1–6 — every bar would have flashed in sync instead of sweeping).
 */
export default function LogoColumnar({ size = 26, gid, pulse = false }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="Zelox">
      <defs>
        <linearGradient id={`${gid}-base`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#35d6ff" />
          <stop offset="1" stopColor="#8b6cff" />
        </linearGradient>
        <linearGradient id={`${gid}-hl`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8ef0ff" />
          <stop offset="1" stopColor="#c3aaff" />
        </linearGradient>
        <clipPath id={`${gid}-clip`}>
          <path transform="translate(12 0) skewX(-10)" d="M20 20 H80 V36 L46 64 H80 V80 H20 V64 L54 36 H20 V20 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${gid}-clip)`} transform="translate(12 0) skewX(-10)">
        {BAR_X.map((x) => (
          <rect key={x} x={x} y={0} width={8} height={100} fill={`url(#${gid}-base)`} />
        ))}
        {pulse &&
          BAR_X.map((x, i) => (
            <rect
              key={`hl-${x}`}
              x={x}
              y={0}
              width={8}
              height={100}
              fill={`url(#${gid}-hl)`}
              className="zx-logo-scan"
              style={{ animationDelay: `${i * 0.16}s` }}
            />
          ))}
      </g>
    </svg>
  )
}
