export default function Payment() {
  return (
    <main className="min-h-screen p-6" style={{ background: '#0a0a0a' }}>

      <a href="/dashboard" style={{ color: '#FF6B00' }} className="text-sm mb-4 block">← Back to Dashboard</a>

      <h1 className="text-2xl font-bold text-white mb-1">Send Money</h1>
      <p className="text-sm mb-6" style={{ color: '#888' }}>Fast UPI transfer in seconds</p>

      <div className="rounded-2xl p-5 mb-4" style={{ background: '#141414', border: '0.5px solid #2a2a2a' }}>
        <div className="mb-4">
          <label className="text-xs mb-1 block" style={{ color: '#888' }}>Recipient UPI ID / Phone</label>
          <input placeholder="name@upi or 9876543210"
            className="w-full px-4 py-3 rounded-xl text-white outline-none"
            style={{ background: '#1f1f1f', border: '0.5px solid #2a2a2a' }} />
        </div>

        <div className="mb-4">
          <label className="text-xs mb-1 block" style={{ color: '#888' }}>Amount</label>
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl"
            style={{ background: '#1f1f1f', border: '0.5px solid #2a2a2a' }}>
            <span className="text-xl font-bold" style={{ color: '#FF6B00' }}>₹</span>
            <input placeholder="0.00" className="flex-1 bg-transparent text-white text-xl font-bold outline-none" />
          </div>
          <div className="flex gap-2 mt-2">
            {['₹100', '₹500', '₹1000', '₹2000'].map(amt => (
              <button key={amt} className="px-3 py-1 rounded-full text-xs"
                style={{ border: '1px solid #FF6B00', color: '#FF6B00', background: 'transparent' }}>
                {amt}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs mb-1 block" style={{ color: '#888' }}>Note (Optional)</label>
          <input placeholder="Dinner, rent, chai... kuch bhi 😄"
            className="w-full px-4 py-3 rounded-xl text-white outline-none"
            style={{ background: '#1f1f1f', border: '0.5px solid #2a2a2a' }} />
        </div>
      </div>

      <button className="w-full py-4 rounded-2xl font-bold text-white text-lg"
        style={{ background: '#FF6B00' }}>
        Pay Now 🚀
      </button>
      <p className="text-center mt-3 text-xs" style={{ color: '#666' }}>🔒 Secured by 256-bit encryption</p>

    </main>
  )
}