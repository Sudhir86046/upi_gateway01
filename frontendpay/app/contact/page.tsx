export default function Contact() {
  return (
    <main style={{ background: '#0a0a0a', color: '#fff', minHeight: '100vh' }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 40px', borderBottom: '0.5px solid #1f1f1f', position: 'sticky', top: 0, zIndex: 50, background: 'rgba(10,10,10,0.9)' }}>
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{ width: 36, height: 36, background: '#FF6B00', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 16, color: '#fff' }}>₹</div>
          <span style={{ fontSize: 20, fontWeight: 700, color: '#fff' }}>PayFlow</span>
        </a>
        <div style={{ display: 'flex', gap: 28 }}>
          {[['Features','/features'],['Security','/security'],['About','/about'],['Contact','/contact']].map(([l,h]) => (
            <a key={l} href={h} style={{ color: l === 'Contact' ? '#FF6B00' : '#999', fontSize: 14, textDecoration: 'none' }}>{l}</a>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <a href="/login" style={{ padding: '8px 20px', borderRadius: 20, border: '1.5px solid #FF6B00', color: '#FF6B00', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>Login</a>
          <a href="/register" style={{ padding: '8px 20px', borderRadius: 20, background: '#FF6B00', color: '#fff', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>Get Started</a>
        </div>
      </nav>

      <div style={{ textAlign: 'center', padding: '60px 40px 40px' }}>
        <div style={{ display: 'inline-block', background: '#1a0d00', border: '1px solid #FF6B00', color: '#FF6B00', fontSize: 11, padding: '4px 14px', borderRadius: 20, marginBottom: 20 }}>CONTACT US</div>
        <h1 style={{ fontSize: 44, fontWeight: 800, marginBottom: 14 }}>We're here to <span style={{ color: '#FF6B00' }}>help</span></h1>
        <p style={{ color: '#888', fontSize: 16, maxWidth: 440, margin: '0 auto' }}>Got a question or issue? Reach out — our team responds within 2 hours.</p>
      </div>

      <div style={{ maxWidth: 820, margin: '0 auto', padding: '10px 40px 50px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>

        {/* Contact Form */}
        <div style={{ background: '#111', border: '0.5px solid #222', borderRadius: 20, padding: 28 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Send a Message</h2>
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 12, color: '#888', marginBottom: 5 }}>Your Name</label>
            <input placeholder="Rahul Sharma" style={{ width: '100%', padding: '10px 14px', background: '#1f1f1f', border: '0.5px solid #2a2a2a', borderRadius: 10, color: '#fff', fontSize: 14, outline: 'none' }} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 12, color: '#888', marginBottom: 5 }}>Email</label>
            <input placeholder="rahul@gmail.com" style={{ width: '100%', padding: '10px 14px', background: '#1f1f1f', border: '0.5px solid #2a2a2a', borderRadius: 10, color: '#fff', fontSize: 14, outline: 'none' }} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 12, color: '#888', marginBottom: 5 }}>Subject</label>
            <input placeholder="Payment issue / General query" style={{ width: '100%', padding: '10px 14px', background: '#1f1f1f', border: '0.5px solid #2a2a2a', borderRadius: 10, color: '#fff', fontSize: 14, outline: 'none' }} />
          </div>
          <div style={{ marginBottom: 18 }}>
            <label style={{ display: 'block', fontSize: 12, color: '#888', marginBottom: 5 }}>Message</label>
            <textarea placeholder="Describe your issue..." rows={4} style={{ width: '100%', padding: '10px 14px', background: '#1f1f1f', border: '0.5px solid #2a2a2a', borderRadius: 10, color: '#fff', fontSize: 14, outline: 'none', resize: 'none' }} />
          </div>
          <button style={{ width: '100%', padding: 12, background: '#FF6B00', border: 'none', borderRadius: 10, color: '#fff', fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>Send Message</button>
        </div>

        {/* Contact Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            { icon: '📧', title: 'Email Support', info: 'sudhirtiwari2026@gmail.com', sub: 'Response within 2 hours' },
            { icon: '📞', title: 'Phone Support', info: '+91-8604677291', sub: 'Mon-Sat, 9AM - 9PM' },
            { icon: '💬', title: 'Live Chat', info: 'call with us', sub: 'Available in the app 24/7' },
            { icon: '🏢', title: 'Office', info: 'Lucknow Uttar Pradesh', sub: 'tiwari ganj, ' },
          ].map(c => (
            <div key={c.title} style={{ background: '#111', border: '0.5px solid #222', borderRadius: 16, padding: 20, display: 'flex', gap: 14, alignItems: 'center' }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: '#1a0d00', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{c.icon}</div>
              <div>
                <p style={{ color: '#888', fontSize: 11, marginBottom: 2 }}>{c.title}</p>
                <p style={{ color: '#fff', fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{c.info}</p>
                <p style={{ color: '#555', fontSize: 11 }}>{c.sub}</p>
              </div>
            </div>
          ))}
        </div>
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