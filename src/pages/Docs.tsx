import { useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Hover from '../components/Hover'
import { useReveal } from '../hooks/useReveal'

const scope = ['Spark-compatible developer path', 'Native columnar execution', 'Batch workload validation', 'Streaming workload validation', 'Enterprise deployment model', 'Ongoing compatibility tracking']

export default function Docs() {
  const root = useRef<HTMLDivElement>(null)
  useReveal(root)
  return <div ref={root}>
    <header style={{ maxWidth: 1000, margin: '0 auto', padding: '80px 34px 30px', textAlign: 'center' }}>
      <div style={{ fontFamily: 'var(--zx-mono)', fontSize: 13, color: 'var(--zx-accent)', letterSpacing: '.05em', marginBottom: 14 }}>// ARCHITECTURE</div>
      <h1 className="zx-h1" style={{ fontFamily: 'var(--zx-display)', fontWeight: 700, fontSize: 60, lineHeight: 1.02, letterSpacing: '-.035em', margin: '0 0 18px' }}>One engine, from your code to storage.</h1>
      <p style={{ fontSize: 19, lineHeight: 1.55, color: 'var(--text-dim)', maxWidth: 660, margin: '0 auto' }}>Your Spark and PySpark jobs enter over Spark Connect, run batch and streaming together on a single Rust-native core, and land in your lakehouse tables. Here is the shape of the system at a glance.</p>
    </header>

    {/* ── the diagram is the page ─────────────────────────────────── */}
    <section style={{ maxWidth: 1200, margin: '0 auto', padding: '30px 34px 20px' }}>
      <div data-reveal className="reveal" style={{ maxWidth: 760, margin: '0 auto', border: '1px solid var(--border)', borderRadius: 22, padding: '40px 32px', background: 'var(--panel-2)' }}>
        <ArchLayer tag="Your code" chips={['PySpark', 'Spark SQL', 'DataFrames']} />
        <ArrowDown label="Spark Connect · gRPC, JWT / mTLS" />
        <ArchLayer active tag="Zelox engine" title="Rust + Arrow execution core" chips={['Spark plan resolver', 'Vectorized columnar execution', 'Python UDFs · PyO3']} badge="Batch + streaming · one core" />
        <ArrowDown label="native Arrow · no serialization tax, no JVM hop" />
        <ArchLayer tag="Tables & storage" chips={['Parquet', 'Delta Lake', 'Iceberg']} caption="on S3 · GCS · ADLS" />
        <ArrowDown label="one static binary" />
        <ArchLayer tag="Run anywhere" chips={['Local', 'Container · Apple Silicon', 'Kubernetes']} />
      </div>
    </section>

    {/* ── compact framing: scope + validation stance ──────────────── */}
    <section style={{ maxWidth: 1200, margin: '0 auto', padding: '50px 34px 40px' }}>
      <div className="zx-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, alignItems: 'start' }}>
        <div data-reveal className="reveal zx-card-hover" style={{ border: '1px solid var(--border)', borderRadius: 18, padding: '30px 30px 32px', background: 'var(--panel)' }}>
          <div style={{ fontFamily: 'var(--zx-mono)', fontSize: 12, color: 'var(--zx-accent)', marginBottom: 8 }}>// WHAT WE SHARE PUBLICLY</div>
          <div style={{ fontFamily: 'var(--zx-display)', fontWeight: 600, fontSize: 22, letterSpacing: '-.02em', marginBottom: 20 }}>The direction, not the private implementation.</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {scope.map((item) => <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 11, fontSize: 14, color: 'var(--text-soft)' }}><span style={{ color: 'var(--zx-emerald)' }}>✓</span>{item}</div>)}
          </div>
        </div>

        <div data-reveal className="reveal zx-card-hover" style={{ border: '1px solid var(--border)', borderRadius: 18, padding: '30px 30px 32px', background: 'var(--panel)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontFamily: 'var(--zx-mono)', fontSize: 12, color: 'var(--zx-accent)', marginBottom: 8 }}>// VALIDATION STANCE</div>
          <div style={{ fontFamily: 'var(--zx-display)', fontWeight: 600, fontSize: 22, letterSpacing: '-.02em', marginBottom: 20 }}>Evidence with context, not broad claims.</div>
          <div className="code-dark" style={{ marginTop: 'auto', background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: 12, padding: '20px 22px', fontFamily: 'var(--zx-mono)', fontSize: 12.5, lineHeight: 1.9, color: 'var(--text-soft)' }}>
            <div><span style={{ color: 'var(--zx-accent)' }}>validation</span> = defined scope + measured environment + context</div>
            <div><span style={{ color: 'var(--zx-emerald)' }}>principle</span> = evidence informs decisions, never inflates promises</div>
          </div>
        </div>
      </div>
    </section>

    <section style={{ maxWidth: 1200, margin: '0 auto', padding: '10px 34px 100px' }}>
      <div data-reveal className="reveal" style={{ textAlign: 'center', background: 'linear-gradient(140deg,color-mix(in srgb,var(--zx-accent) 10%,transparent),color-mix(in srgb,var(--zx-accent2) 7%,transparent))', border: '1px solid color-mix(in srgb,var(--zx-accent) 24%,transparent)', borderRadius: 20, padding: '52px 36px' }}>
        <h2 style={{ fontFamily: 'var(--zx-display)', fontWeight: 700, fontSize: 36, letterSpacing: '-.03em', margin: '0 0 12px' }}>Want to see where this is headed?</h2>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: 'var(--text-dim)', maxWidth: 540, margin: '0 auto 26px' }}>This page will keep tracking the architecture and direction as Zelox develops.</p>
        <Hover as={Link} to="/company" style={{ display: 'inline-flex', background: 'var(--zx-accent)', color: '#04121a', fontWeight: 600, padding: '13px 22px', borderRadius: 12 }} hoverStyle={{ boxShadow: '0 0 34px color-mix(in srgb,var(--zx-accent) 55%,transparent)' }}>More about Zelox →</Hover>
      </div>
    </section>
  </div>
}

/* ── diagram pieces ─────────────────────────────────────────────── */

function Chip({ children, active = false }: { children: ReactNode; active?: boolean }) {
  return <span style={{ fontFamily: 'var(--zx-mono)', fontSize: 12.5, fontWeight: 500, color: 'var(--text)', background: active ? 'color-mix(in srgb,var(--bg) 62%,transparent)' : 'var(--fill-2)', border: `1px solid ${active ? 'color-mix(in srgb,var(--zx-accent) 32%,transparent)' : 'var(--border-strong)'}`, borderRadius: 9, padding: '8px 13px' }}>{children}</span>
}

function ArchLayer({ tag, title, chips, caption, badge, active = false }: { tag: string; title?: string; chips: string[]; caption?: string; badge?: string; active?: boolean }) {
  return <div style={{ border: `1px solid ${active ? 'color-mix(in srgb,var(--zx-accent) 42%,transparent)' : 'var(--border)'}`, borderRadius: 16, padding: active ? '26px 26px 28px' : '20px 24px', textAlign: 'center', background: active ? 'linear-gradient(150deg,color-mix(in srgb,var(--zx-accent) 14%,transparent),color-mix(in srgb,var(--zx-accent2) 10%,transparent))' : 'var(--panel)', boxShadow: active ? '0 0 55px -20px color-mix(in srgb,var(--zx-accent) 60%,transparent)' : 'none' }}>
    <div style={{ fontFamily: 'var(--zx-mono)', fontSize: 11, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', color: active ? 'var(--zx-accent)' : 'var(--text-soft)', marginBottom: title ? 12 : 14 }}>{tag}</div>
    {title && <div style={{ fontFamily: 'var(--zx-display)', fontWeight: 600, fontSize: 21, letterSpacing: '-.01em', marginBottom: 16 }}>{title}</div>}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>{chips.map((c) => <Chip key={c} active={active}>{c}</Chip>)}</div>
    {caption && <div style={{ fontFamily: 'var(--zx-mono)', fontSize: 11.5, fontWeight: 500, color: 'var(--text-dim)', marginTop: 13 }}>{caption}</div>}
    {badge && <div style={{ display: 'inline-flex', marginTop: 18, fontFamily: 'var(--zx-mono)', fontSize: 11.5, color: 'var(--zx-emerald)', background: 'color-mix(in srgb,var(--zx-emerald) 13%,transparent)', border: '1px solid color-mix(in srgb,var(--zx-emerald) 28%,transparent)', borderRadius: 100, padding: '6px 15px' }}>{badge}</div>}
  </div>
}

function ArrowDown({ label }: { label: string }) {
  return <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '12px 0' }}>
    <div style={{ width: 1, height: 34, background: 'linear-gradient(180deg,var(--border-strong),color-mix(in srgb,var(--zx-accent) 40%,transparent))', position: 'relative' }}>
      <span style={{ position: 'absolute', left: '50%', top: 0, width: 6, height: 6, borderRadius: '50%', background: 'var(--zx-accent)', boxShadow: '0 0 10px var(--zx-accent)', animation: 'zx-fall 2.2s linear infinite' }} />
    </div>
    <span style={{ fontFamily: 'var(--zx-mono)', fontSize: 11, letterSpacing: '.05em', color: 'var(--text-mute)', marginTop: 9 }}>{label}</span>
  </div>
}
