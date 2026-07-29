import { Link, useLocation } from 'react-router-dom'
import Logo from './Logo'
import Hover from './Hover'
import ThemeToggle from './ThemeToggle'

const LINKS = [
  { label: 'Product', to: '/#product', key: 'product' },
  { label: 'Architecture', to: '/docs', key: 'technology' },
  { label: 'Validation', to: '/#validation', key: 'validation' },
  { label: 'About', to: '/company', key: 'about' },
] as const

export default function Nav() {
  const { pathname } = useLocation()
  const active = pathname === '/docs' ? 'technology' : pathname === '/company' ? 'about' : 'product'

  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 60, backdropFilter: 'blur(16px)', background: 'var(--nav-bg)', borderBottom: '1px solid var(--hairline)' }}>
      <div className="zx-nav" style={{ maxWidth: 1200, margin: '0 auto', padding: '15px 34px', display: 'flex', alignItems: 'center', gap: 36, flexWrap: 'wrap' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 11, color: 'var(--text)' }}>
          <Logo gid="zxnavg" size={26} />
          <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 20, letterSpacing: '-.02em' }}>Zelox</span>
        </Link>

        <div className="zx-nav-links" style={{ display: 'flex', gap: 32, marginLeft: 10, fontSize: 14.5, flexWrap: 'wrap' }}>
          {LINKS.map((l) => (
            <Hover key={l.key} as={Link} to={l.to} style={{ fontSize: 14.5, fontWeight: 500, transition: 'color .15s', color: active === l.key ? 'var(--zx-accent)' : 'var(--text-mute)' }} hoverStyle={{ color: 'var(--text)' }}>
              {l.label}
            </Hover>
          ))}
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 18 }}>
          <ThemeToggle />
          <Hover as={Link} to="/company" style={{ background: 'var(--zx-accent)', color: '#04121a', fontWeight: 600, fontSize: 14, padding: '9px 18px', borderRadius: 10, boxShadow: '0 0 24px color-mix(in srgb,var(--zx-accent) 34%,transparent)' }} hoverStyle={{ boxShadow: '0 0 34px color-mix(in srgb,var(--zx-accent) 55%,transparent)' }}>
            About Zelox
          </Hover>
        </div>
      </div>
    </nav>
  )
}
