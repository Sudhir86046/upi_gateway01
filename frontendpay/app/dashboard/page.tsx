export default function Dashboard() {
  const transactions = [
    { name: 'Priya Gupta', date: 'Today, 10:24 AM', amount: '+₹500', credit: true },
    { name: 'Amazon Pay', date: 'Yesterday, 3:10 PM', amount: '-₹1,299', credit: false },
    { name: 'Salary Credit', date: 'Apr 1, 9:00 AM', amount: '+₹45,000', credit: true },
  ]

  return (
    <main className="min-h-screen p-6" style={{ background: '#0a0a0a' }}>

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white"
            style={{ background: '#FF6B00' }}>RS</div>
          <div>
            <p className="text-white font-semibold">Sudhir Tiwari</p>
            <p className="text-xs" style={{ color: '#888' }}>sudhirtiwari@upi</p>
          </div>
        </div>
        <div className="px-4 py-2 rounded-xl text-sm" style={{ background: '#141414', color: '#888', border: '0.5px solid #2a2a2a' }}>
          🔔 Notifications
        </div>
      </div>

      {/* Balance Card */}
      <div className="rounded-2xl p-6 mb-5" style={{ background: '#FF6B00' }}>
        <p className="text-sm mb-1" style={{ color: 'rgba(255,255,255,0.75)' }}>Total Balance</p>
        <p className="text-4xl font-bold text-white">₹24,850.00</p>
        <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.65)' }}>Last updated: Today 11:30 AM</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        {[
          { icon: '⬆', label: 'Send', href: '/payment' },
          { icon: '⬇', label: 'Receive', href: '#' },
          { icon: '📱', label: 'Recharge', href: '#' },
          { icon: '💳', label: 'Pay Bill', href: '#' },
        ].map((item) => (
          <a key={item.label} href={item.href}
            className="text-center py-3 rounded-2xl"
            style={{ background: '#141414', border: '0.5px solid #2a2a2a' }}>
            <div className="text-xl mb-1">{item.icon}</div>
            <p className="text-xs" style={{ color: '#aaa' }}>{item.label}</p>
          </a>
        ))}
      </div>

      {/* Transactions */}
      <p className="text-xs font-semibold mb-3" style={{ color: '#666', letterSpacing: '0.5px' }}>
        RECENT TRANSACTIONS
      </p>
      <div className="rounded-2xl overflow-hidden" style={{ background: '#141414', border: '0.5px solid #2a2a2a' }}>
        {transactions.map((txn, i) => (
          <div key={i} className="flex items-center gap-3 px-4 py-4"
            style={{ borderBottom: i < transactions.length - 1 ? '0.5px solid #1f1f1f' : 'none' }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm flex-shrink-0"
              style={{ background: txn.credit ? '#0d2010' : '#2a1500' }}>
              {txn.credit ? '⬇' : '⬆'}
            </div>
            <div className="flex-1">
              <p className="text-white text-sm font-medium">{txn.name}</p>
              <p className="text-xs" style={{ color: '#666' }}>{txn.date}</p>
            </div>
            <p className="font-semibold text-sm" style={{ color: txn.credit ? '#22c55e' : '#FF6B00' }}>
              {txn.amount}
            </p>
          </div>
        ))}
      </div>

    </main>
  )
}