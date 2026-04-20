export default function About() {
  return (
    <main style={{ background: '#0a0a0a', color: '#fff', minHeight: '100vh' }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 40px', borderBottom: '0.5px solid #1f1f1f', position: 'sticky', top: 0, zIndex: 50, background: 'rgba(10,10,10,0.9)' }}>
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{ width: 36, height: 36, background: '#FF6B00', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 16, color: '#fff' }}>₹</div>
          <span style={{ fontSize: 20, fontWeight: 700, color: '#fff' }}>PayFlow</span>
        </a>
        <div style={{ display: 'flex', gap: 28 }}>
          {[['Features','/features'],['Security','/security'],['About','/about'],['Contact','/contact']].map(([l,h]) => (
            <a key={l} href={h} style={{ color: l === 'About' ? '#FF6B00' : '#999', fontSize: 14, textDecoration: 'none' }}>{l}</a>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <a href="/login" style={{ padding: '8px 20px', borderRadius: 20, border: '1.5px solid #FF6B00', color: '#FF6B00', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>Login</a>
          <a href="/register" style={{ padding: '8px 20px', borderRadius: 20, background: '#FF6B00', color: '#fff', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>Get Started</a>
        </div>
      </nav>

      <div style={{ textAlign: 'center', padding: '60px 40px 40px' }}>
        <div style={{ display: 'inline-block', background: '#1a0d00', border: '1px solid #FF6B00', color: '#FF6B00', fontSize: 11, padding: '4px 14px', borderRadius: 20, marginBottom: 20 }}>ABOUT US</div>
        <h1 style={{ fontSize: 44, fontWeight: 800, marginBottom: 14 }}>Built for <span style={{ color: '#FF6B00' }}>Bharat</span></h1>
        <p style={{ color: '#888', fontSize: 16, maxWidth: 520, margin: '0 auto' }}>PayFlow was founded with one mission — make digital payments as easy as handing over cash, for every Indian.</p>
      </div>

      {/* ✅ Wrapping div added */}
      <div style={{ padding: '0 40px 50px' }}>
        {/* Team */}
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, textAlign: 'center' }}>Meet the Team</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginBottom: 32 }}>
          {[
            { name: 'Sudhir Kumar Tiwari', role: 'CEO & Co-founder', init: 'SK' },
          ].map(m => (
            <div key={m.name} style={{ background: '#111', border: '0.5px solid #222', borderRadius: 16, padding: 24, textAlign: 'center' }}>
              <div style={{ width: 56, height: 56, background: '#FF6B00', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 18, color: '#fff', margin: '0 auto 12px' }}>{m.init}</div>
              <p style={{ color: '#fff', fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{m.name}</p>
              <p style={{ color: '#666', fontSize: 12 }}>{m.role}</p>
            </div>
          ))}
        </div>

        {/* Values */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
          {[
            { icon: '🚀', title: 'Speed First', desc: 'Every feature is optimized for the fastest possible experience.' },
            { icon: '🤝', title: 'User Trust', desc: 'We never sell your data. Your privacy is non-negotiable.' },
            { icon: '🌍', title: 'Built for All', desc: 'Available in Hindi, English, and 10 regional languages.' },
            { icon: '💡', title: 'Always Improving', desc: 'We ship new features every week based on user feedback.' },
          ].map(v => (
            <div key={v.title} style={{ background: '#111', border: '0.5px solid #222', borderRadius: 14, padding: 20 }}>
              <div style={{ fontSize: 22, marginBottom: 8 }}>{v.icon}</div>
              <h3 style={{ color: '#fff', fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{v.title}</h3>
              <p style={{ color: '#666', fontSize: 12, lineHeight: 1.5 }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ borderTop: '0.5px solid #1a1a1a', padding: '20px 40px', display: 'flex', justifyContent: 'space-between' }}>
        <p style={{ color: '#444', fontSize: 12 }}>© 2026 PayFlow. All rights reserved.</p>
        <div style={{ display: 'flex', gap: 20 }}>
          {['Privacy','Terms','Support'].map(l => <a key={l} href="#" style={{ color: '#444', fontSize: 12, textDecoration: 'none' }}>{l}</a>)}
        </div>
      </div>
    </main>
  )
}