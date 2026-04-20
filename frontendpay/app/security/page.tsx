export default function Security() {
  return (
    <main style={{ background: '#0a0a0a', color: '#fff', minHeight: '100vh' }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 40px', borderBottom: '0.5px solid #1f1f1f', position: 'sticky', top: 0, zIndex: 50, background: 'rgba(10,10,10,0.9)' }}>
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{ width: 36, height: 36, background: '#FF6B00', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 16, color: '#fff' }}>₹</div>
          <span style={{ fontSize: 20, fontWeight: 700, color: '#fff' }}>PayFlow</span>
        </a>
        <div style={{ display: 'flex', gap: 28 }}>
          {[['Features','/features'],['Security','/security'],['About','/about'],['Contact','/contact']].map(([l,h]) => (
            <a key={l} href={h} style={{ color: l === 'Security' ? '#FF6B00' : '#999', fontSize: 14, textDecoration: 'none' }}>{l}</a>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <a href="/login" style={{ padding: '8px 20px', borderRadius: 20, border: '1.5px solid #FF6B00', color: '#FF6B00', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>Login</a>
          <a href="/register" style={{ padding: '8px 20px', borderRadius: 20, background: '#FF6B00', color: '#fff', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>Get Started</a>
        </div>
      </nav>

      <div style={{ textAlign: 'center', padding: '60px 40px 40px' }}>
        <div style={{ display: 'inline-block', background: '#1a0d00', border: '1px solid #FF6B00', color: '#FF6B00', fontSize: 11, padding: '4px 14px', borderRadius: 20, marginBottom: 20 }}>SECURITY</div>
        <h1 style={{ fontSize: 44, fontWeight: 800, marginBottom: 14 }}>Your money is <span style={{ color: '#FF6B00' }}>100% safe</span></h1>
        <p style={{ color: '#888', fontSize: 16, maxWidth: 500, margin: '0 auto' }}>We use the same security standards as top Indian banks — so you never have to worry.</p>
      </div>

      {/* Security Layers */}
      <div style={{ padding: '20px 40px 50px', maxWidth: 860, margin: '0 auto' }}>
        {[
          { icon: '🔐', title: '256-bit AES Encryption', desc: 'All data transmitted between your device and our servers is fully encrypted — same as used by RBI-regulated banks.' },
          { icon: '👆', title: 'Biometric Authentication', desc: 'Login with fingerprint or face ID. Even if someone has your phone, they cannot access your account.' },
          { icon: '📲', title: 'Two-Factor Authentication', desc: 'Every login and transaction requires OTP verification via your registered mobile number.' },
          { icon: '🕵️', title: 'Real-time Fraud Detection', desc: 'Our AI monitors every transaction 24/7 and instantly blocks suspicious activity before it affects you.' },
          { icon: '🏛️', title: 'RBI & NPCI Compliant', desc: 'PayFlow is fully compliant with RBI guidelines and NPCI UPI standards. Regulated and audited regularly.' },
          { icon: '🔔', title: 'Instant Alerts', desc: 'Get notified via SMS and push notification for every transaction — debit, credit, or login attempt.' },
        ].map((s, i) => (
          <div key={i} style={{ display: 'flex', gap: 20, padding: '24px 0', borderBottom: '0.5px solid #1a1a1a' }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: '#1a0d00', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{s.icon}</div>
            <div>
              <h3 style={{ color: '#fff', fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{s.title}</h3>
              <p style={{ color: '#666', fontSize: 14, lineHeight: 1.6 }}>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Trust Badge */}
      <div style={{ margin: '0 40px 40px', background: '#111', border: '0.5px solid #222', borderRadius: 20, padding: 32, textAlign: 'center' }}>
        <p style={{ color: '#FF6B00', fontSize: 40, marginBottom: 10 }}>🛡️</p>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>₹0 Lost to Fraud — Ever</h2>
        <p style={{ color: '#666', fontSize: 14 }}>Since our launch, not a single user has lost money to fraud on PayFlow. That's our promise.</p>
      </div>

      <div style={{ borderTop: '0.5px solid #1a1a1a', padding: '20px 40px', display: 'flex', justifyContent: 'space-between' }}>
        <p style={{ color: '#444', fontSize: 12 }}>© 2025 PayFlow. All rights reserved.</p>
        <div style={{ display: 'flex', gap: 20 }}>
          {['Privacy','Terms','Support'].map(l => <a key={l} href="#" style={{ color: '#444', fontSize: 12, textDecoration: 'none' }}>{l}</a>)}
        </div>
      </div>
    </main>
  )
}