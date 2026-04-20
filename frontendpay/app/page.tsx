export default function Home() {
  return (
    <main style={{ background: '#0a0a0a', color: '#fff', minHeight: '100vh' }}>

      {/* Navbar */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 40px', borderBottom: '0.5px solid #1f1f1f', position: 'sticky', top: 0, zIndex: 50, background: 'rgba(10,10,10,0.9)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, background: '#FF6B00', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 16, color: '#fff' }}>₹</div>
          <span style={{ fontSize: 20, fontWeight: 700 }}>PayFlow</span>
        </div>
        <div style={{ display: 'flex', gap: 28 }}>
{[
  { label: 'Features', href: '/features' },
  { label: 'Security', href: '/security' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
].map(l => (
  <a key={l.label} href={l.href} style={{ color: '#999', fontSize: 14, textDecoration: 'none' }}>
    {l.label}
  </a>
))}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <a href="/login" style={{ padding: '8px 20px', borderRadius: 20, border: '1.5px solid #FF6B00', color: '#FF6B00', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>Login</a>
          <a href="/register" style={{ padding: '8px 20px', borderRadius: 20, background: '#FF6B00', color: '#fff', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>Get Started</a>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ textAlign: 'center', padding: '60px 40px 40px' }}>
        <div style={{ display: 'inline-block', background: '#1a0d00', border: '1px solid #FF6B00', color: '#FF6B00', fontSize: 11, padding: '4px 14px', borderRadius: 20, marginBottom: 20, letterSpacing: '0.5px' }}>
          INDIA'S FASTEST UPI APP
        </div>
        <h1 style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.1, marginBottom: 16 }}>
          Payments that move at{' '}
          <span style={{ color: '#FF6B00' }}>lightning</span> speed
        </h1>
        <p style={{ color: '#888', fontSize: 17, maxWidth: 480, margin: '0 auto 28px', lineHeight: 1.6 }}>
          Send money, pay bills, recharge — all in one app. Trusted by 10 million+ users across India.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 50 }}>
          <a href="/register" style={{ padding: '14px 32px', borderRadius: 30, background: '#FF6B00', color: '#fff', fontSize: 16, fontWeight: 700, textDecoration: 'none' }}>Get Started Free</a>
          <a href="/login" style={{ padding: '14px 32px', borderRadius: 30, border: '1.5px solid #FF6B00', color: '#FF6B00', fontSize: 16, fontWeight: 600, textDecoration: 'none' }}>Login</a>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 40, padding: '20px 40px', borderTop: '0.5px solid #1a1a1a', borderBottom: '0.5px solid #1a1a1a', marginBottom: 50 }}>
        {[
          { num: '10M+', label: 'Active Users' },
          { num: '₹500Cr+', label: 'Transactions Daily' },
          { num: '0.5s', label: 'Avg Transfer Time' },
          { num: '99.9%', label: 'Uptime' },
        ].map(s => (
          <div key={s.label} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: '#FF6B00' }}>{s.num}</div>
            <div style={{ fontSize: 12, color: '#666', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Features */}
      <div style={{ padding: '0 40px 50px' }}>
        <h2 style={{ textAlign: 'center', fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Everything you need</h2>
        <p style={{ textAlign: 'center', color: '#666', fontSize: 14, marginBottom: 28 }}>Simple, fast, and secure — built for India</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {[
            { icon: '⚡', title: 'Instant Transfer', desc: 'Send money to any UPI ID in under a second.' },
            { icon: '🔒', title: 'Bank-grade Security', desc: '256-bit encryption keeps your money safe.' },
            { icon: '📊', title: 'Smart Analytics', desc: 'Track every rupee with detailed spending insights.' },
            { icon: '📱', title: 'Mobile Recharge', desc: 'Prepaid, postpaid, DTH — all covered.' },
            { icon: '💳', title: 'Bill Payments', desc: 'Electricity, water, gas — pay from one place.' },
            { icon: '🎁', title: 'Rewards & Cashback', desc: 'Earn cashback on every transaction.' },
          ].map(f => (
            <div key={f.title} style={{ background: '#111', border: '0.5px solid #222', borderRadius: 16, padding: 22 }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: '#1a0d00', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, marginBottom: 14 }}>{f.icon}</div>
              <h3 style={{ color: '#fff', fontSize: 15, fontWeight: 600, marginBottom: 6 }}>{f.title}</h3>
              <p style={{ color: '#666', fontSize: 12, lineHeight: 1.5 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ margin: '0 40px 40px', background: '#FF6B00', borderRadius: 20, padding: 36, textAlign: 'center' }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: '#fff', marginBottom: 8 }}>Ready to get started?</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14, marginBottom: 20 }}>Join millions of Indians who trust PayFlow</p>
        <a href="/register" style={{ background: '#0a0a0a', color: '#FF6B00', padding: '12px 32px', borderRadius: 25, fontSize: 15, fontWeight: 700, textDecoration: 'none' }}>Create Free Account</a>
      </div>

      {/* Footer */}
      <div style={{ borderTop: '0.5px solid #1a1a1a', padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <p style={{ color: '#444', fontSize: 12 }}>© 2026 PayFlow. All rights reserved. dummy data</p>
        <div style={{ display: 'flex', gap: 20 }}>
          {['Privacy', 'Terms', 'Support'].map(l => (
            <a key={l} href="#" style={{ color: '#444', fontSize: 12, textDecoration: 'none' }}>{l}</a>
          ))}
        </div>
      </div>

    </main>
  )
}