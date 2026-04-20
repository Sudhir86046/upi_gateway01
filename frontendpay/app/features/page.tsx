export default function Features() {
  return (
    <main style={{ background: '#0a0a0a', color: '#fff', minHeight: '100vh' }}>

      {/* Navbar */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 40px', borderBottom: '0.5px solid #1f1f1f', position: 'sticky', top: 0, zIndex: 50, background: 'rgba(10,10,10,0.9)' }}>
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{ width: 36, height: 36, background: '#FF6B00', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 16, color: '#fff' }}>₹</div>
          <span style={{ fontSize: 20, fontWeight: 700, color: '#fff' }}>PayFlow</span>
        </a>
        <div style={{ display: 'flex', gap: 28 }}>
          {[['Features','/features'],['Security','/security'],['About','/about'],['Contact','/contact']].map(([l,h]) => (
            <a key={l} href={h} style={{ color: l === 'Features' ? '#FF6B00' : '#999', fontSize: 14, textDecoration: 'none' }}>{l}</a>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <a href="/login" style={{ padding: '8px 20px', borderRadius: 20, border: '1.5px solid #FF6B00', color: '#FF6B00', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>Login</a>
          <a href="/register" style={{ padding: '8px 20px', borderRadius: 20, background: '#FF6B00', color: '#fff', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>Get Started</a>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ textAlign: 'center', padding: '60px 40px 40px' }}>
        <div style={{ display: 'inline-block', background: '#1a0d00', border: '1px solid #FF6B00', color: '#FF6B00', fontSize: 11, padding: '4px 14px', borderRadius: 20, marginBottom: 20 }}>ALL FEATURES</div>
        <h1 style={{ fontSize: 44, fontWeight: 800, marginBottom: 14 }}>Everything PayFlow <span style={{ color: '#FF6B00' }}>offers</span></h1>
        <p style={{ color: '#888', fontSize: 16, maxWidth: 500, margin: '0 auto' }}>Built for the modern Indian — fast, simple, and packed with features you'll actually use.</p>
      </div>

      {/* Main Features */}
      <div style={{ padding: '20px 40px 50px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, maxWidth: 900, margin: '0 auto' }}>
          {[
            { icon: '⚡', title: 'Instant UPI Transfer', desc: 'Send money to any UPI ID, phone number, or bank account in under 1 second. No delays, no failures — just instant transfers 24/7.', tag: 'Most Used' },
            { icon: '🔒', title: 'Bank-grade Security', desc: '256-bit AES encryption, biometric login, and real-time fraud detection. Your money is protected at every step.', tag: 'Trusted' },
            { icon: '📊', title: 'Smart Analytics', desc: 'Visual spending reports, category-wise breakdown, and monthly summaries — know exactly where your money goes.', tag: 'Insightful' },
            { icon: '📱', title: 'Mobile Recharge', desc: 'Recharge any network — Jio, Airtel, Vi, BSNL. Prepaid, postpaid, and DTH all supported with instant confirmation.', tag: 'All Networks' },
            { icon: '💳', title: 'Bill Payments', desc: 'Pay electricity, water, gas, internet, and insurance bills. Set auto-pay reminders and never miss a due date.', tag: 'Auto-pay' },
            { icon: '🎁', title: 'Rewards & Cashback', desc: 'Earn PayFlow coins on every transaction. Redeem for cashback, discounts, or donate to charity — no expiry.', tag: 'Earn Daily' },
            { icon: '🏦', title: 'Linked Bank Accounts', desc: 'Connect up to 5 bank accounts. Switch between accounts while sending money with a single tap.', tag: 'Multi-bank' },
            { icon: '📋', title: 'Transaction History', desc: 'Full searchable history of every payment — filter by date, amount, or person. Download PDF statements anytime.', tag: 'Detailed' },
          ].map(f => (
            <div key={f.title} style={{ background: '#111', border: '0.5px solid #222', borderRadius: 16, padding: 24, display: 'flex', gap: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: '#1a0d00', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{f.icon}</div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <h3 style={{ color: '#fff', fontSize: 15, fontWeight: 700 }}>{f.title}</h3>
                  <span style={{ background: '#1a0d00', border: '1px solid #FF6B00', color: '#FF6B00', fontSize: 9, padding: '2px 8px', borderRadius: 10 }}>{f.tag}</span>
                </div>
                <p style={{ color: '#666', fontSize: 13, lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ margin: '0 40px 40px', background: '#FF6B00', borderRadius: 20, padding: 36, textAlign: 'center' }}>
        <h2 style={{ fontSize: 24, fontWeight: 800, color: '#fff', marginBottom: 8 }}>Ready to experience all this?</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14, marginBottom: 20 }}>Free account. No hidden charges. Ever.</p>
        <a href="/register" style={{ background: '#0a0a0a', color: '#FF6B00', padding: '12px 32px', borderRadius: 25, fontSize: 15, fontWeight: 700, textDecoration: 'none' }}>Create Free Account</a>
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