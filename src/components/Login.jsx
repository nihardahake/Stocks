import React, { useState } from 'react';
import { auth } from '../firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState('login');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    if (!email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    try {
      if (mode === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
    } catch (firebaseError) {
      setError(firebaseError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4"
      style={{ background: 'linear-gradient(135deg, #F1EFE8 0%, #EEEDFE 50%, #E1F5EE 100%)' }}
    >
      <div className="w-full max-w-md rounded-3xl border border-slate-200 overflow-hidden bg-white shadow-xl">

        {/* Header */}
        <div className="p-6 text-white" style={{ background: '#534AB7' }}>
          <div className="flex items-center gap-2 mb-1">
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{ background: '#1D9E75' }}
            />
            <h1 className="text-2xl font-semibold tracking-tight">StockQuery</h1>
          </div>
          <p className="text-sm mt-1" style={{ color: '#AFA9EC' }}>
            Sign in to access your stock dashboard.
          </p>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">

          {/* Mode Toggle */}
          <div
            className="flex rounded-full p-1 gap-1"
            style={{ background: '#F1EFE8' }}
          >
            <button
              type="button"
              onClick={() => setMode('login')}
              className="flex-1 px-4 py-2 rounded-full text-sm font-medium transition-all"
              style={
                mode === 'login'
                  ? { background: '#534AB7', color: '#EEEDFE' }
                  : { background: 'transparent', color: '#5F5E5A' }
              }
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className="flex-1 px-4 py-2 rounded-full text-sm font-medium transition-all"
              style={
                mode === 'register'
                  ? { background: '#534AB7', color: '#EEEDFE' }
                  : { background: 'transparent', color: '#5F5E5A' }
              }
            >
              Register
            </button>
          </div>

          {/* Error */}
          {error && (
            <div className="rounded-xl bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-slate-600">Email address</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="mt-1.5 w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm outline-none transition"
                style={{
                  '--tw-ring-color': '#CECBF6',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#534AB7';
                  e.target.style.boxShadow = '0 0 0 3px #CECBF6';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#cbd5e1';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-slate-600">Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="mt-1.5 w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm outline-none transition"
                onFocus={(e) => {
                  e.target.style.borderColor = '#534AB7';
                  e.target.style.boxShadow = '0 0 0 3px #CECBF6';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#cbd5e1';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full px-4 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60"
              style={{ background: '#534AB7', color: '#EEEDFE' }}
              onMouseEnter={(e) => { if (!loading) e.target.style.background = '#3C3489'; }}
              onMouseLeave={(e) => { if (!loading) e.target.style.background = '#534AB7'; }}
            >
              {loading ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </form>

          {/* Toggle link */}
          <p className="text-sm text-slate-500 text-center">
            {mode === 'login' ? 'No account yet?' : 'Already have an account?'}{' '}
            <button
              type="button"
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              className="font-semibold transition"
              style={{ color: '#534AB7' }}
              onMouseEnter={(e) => { e.target.style.color = '#3C3489'; }}
              onMouseLeave={(e) => { e.target.style.color = '#534AB7'; }}
            >
              {mode === 'login' ? 'Register now' : 'Sign in instead'}
            </button>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;