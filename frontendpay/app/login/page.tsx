'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
  const router = useRouter();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleLogin = async () => {
    setError('');
    if (!email || !password) { setError('Email aur password bharo'); return; }

    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) { setError(data.message); return; }

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      router.push('/dashboard');
    } catch {
      setError('Server se connect nahi ho pa raha. Backend chalu hai?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-8"
      style={{ background: '#0a0a0a' }}>
      <div className="w-full max-w-md p-8 rounded-3xl"
        style={{ background: '#141414', border: '0.5px solid #2a2a2a' }}>

        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-4"
            style={{ background: '#FF6B00', color: '#fff' }}>₹</div>
          <h2 className="text-3xl font-bold text-white mb-1">Welcome Back</h2>
          <p style={{ color: '#888' }}>Login to your PayFlow account</p>
        </div>

        {error && (
          <div className="mb-4 px-4 py-3 rounded-xl text-sm"
            style={{ background: '#2a0000', border: '0.5px solid #ff4444', color: '#ff4444' }}>
            {error}
          </div>
        )}

        <div className="flex flex-col gap-4">
          <div>
            <label className="text-sm mb-1 block" style={{ color: '#888' }}>Email</label>
            <input type="email" placeholder="you@example.com" value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl text-white outline-none"
              style={{ background: '#1f1f1f', border: '0.5px solid #2a2a2a' }} />
          </div>
          <div>
            <label className="text-sm mb-1 block" style={{ color: '#888' }}>Password</label>
            <input type="password" placeholder="••••••••" value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              className="w-full px-4 py-3 rounded-xl text-white outline-none"
              style={{ background: '#1f1f1f', border: '0.5px solid #2a2a2a' }} />
          </div>

          <button onClick={handleLogin} disabled={loading}
            className="w-full py-3 rounded-xl font-bold text-white text-lg mt-2"
            style={{ background: loading ? '#994400' : '#FF6B00', cursor: loading ? 'not-allowed' : 'pointer' }}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </div>

        <p className="text-center mt-6 text-sm" style={{ color: '#888' }}>
          Account nahi hai?{' '}
          <a href="/register" style={{ color: '#FF6B00' }}>Register karo</a>
        </p>
      </div>
    </main>
  );
}