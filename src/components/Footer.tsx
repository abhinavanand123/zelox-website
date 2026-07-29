import { Link } from 'react-router-dom'
import Logo from './Logo'
import Hover from './Hover'

const COLS = [
  { title: 'Product', links: [{ label: 'Overview', href: '/' }, { label: 'Architecture', href: '/docs' }, { label: 'Validation', href: '/#validation' }] },
  { title: 'Build', links: [{ label: 'About', href: '/company' }, { label: 'Direction', href: '/company#direction' }, { label: 'Technology overview', href: '/docs' }] },
] as const

function FooterLink({ href, label }: { href: string; label: string }) {
  return <Hover as={Link} to={href} style={{ fontSize: 14, color: 'var(--text-dim)' }} hoverStyle={{ color: 'var(--text)' }}>{label}</Hover>
}

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--hairline)', background: 'var(--footer-bg)', marginTop: 40 }}>
      <div className="zx-footer-grid" style={{ maxWidth: 1200, margin: '0 auto', padding: '56px 34px 40px', display: 'grid', gridTemplateColumns: '1.8fr 1fr 1fr', gap: 40 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 16 }}><Logo gid="zxftg" size={16} /><span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 17, color: 'var(--text)' }}>Zelox</span></div>
          <div style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text-mute)', maxWidth: '34ch' }}>A Rust-native execution platform for the next generation of batch and streaming data workloads.</div>
          <div style={{ fontFamily: 'var(--zx-mono)', fontSize: 12, color: 'var(--text-faint)', marginTop: 18 }}>In active development</div>
        </div>
        {COLS.map((c) => <div key={c.title}><div style={{ fontFamily: 'var(--zx-mono)', fontSize: 11.5, fontWeight: 600, letterSpacing: '.06em', color: 'var(--text-faint)', textTransform: 'uppercase', marginBottom: 16 }}>{c.title}</div><div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>{c.links.map((l) => <FooterLink key={l.label} {...l} />)}</div></div>)}
      </div>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '22px 34px', borderTop: '1px solid var(--hairline)', display: 'flex', alignItems: 'center', gap: 14, fontSize: 13, color: 'var(--text-faint)', flexWrap: 'wrap' }}><span>© 2026 Zelox</span><span style={{ marginLeft: 'auto' }}>Built for modern data platforms</span></div>
    </footer>
  )
}
