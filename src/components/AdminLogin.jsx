import React, { useState } from 'react';
import { Eye, EyeOff, Loader2, ArrowLeft, ShieldCheck } from 'lucide-react';

/* ─────────────────────────────────────────────
   DESIGN TOKENS (shared with Resources, Contact, FAQ, Footer ...)
   page #f0f0ee   ink #1c1c1c   panel #141414   body #555   hairline black/10
   Monochrome: no gradient backdrop, no photo, no teal accent, no glass blur.
   Login logic is unchanged: same endpoint, same localStorage key, same redirect.
───────────────────────────────────────────── */

const API = import.meta.env.VITE_BASE_URL;

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black';

const inputClass =
  'w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-[#1c1c1c] placeholder:text-[#555]/60 outline-none transition-colors focus:border-black focus:ring-2 focus:ring-black/10';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('adminToken', data.token);
        window.location.href = '/admin/dashboard';
      } else {
        setError(data.error || 'Login failed');
      }
    } catch {
      setError('Server error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f0f0ee] px-4 pb-12 pt-28 text-[#1c1c1c] md:px-6">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-black/10 bg-white md:grid-cols-[1fr_1.15fr]">
        {/* ── Brand panel ── */}
        <div className="flex flex-col justify-between gap-10 bg-[#141414] p-6 text-white md:p-10">
          <div>
            <span
              aria-hidden="true"
              className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-white/10"
            >
              <ShieldCheck size={22} />
            </span>
            <p className="text-3xl font-semibold tracking-tight md:text-4xl">
              Web<span className="text-white/50">Magpie</span>
            </p>
            <p className="mt-2 text-sm text-white/60">Admin portal</p>
          </div>

          <p className="hidden max-w-xs text-sm leading-relaxed text-white/60 md:block">
            Sign in to manage your dashboard, messages and resources.
          </p>
        </div>

        {/* ── Form ── */}
        <div className="p-6 md:p-10">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Welcome back</h1>
          <p className="mb-8 mt-2 text-sm leading-relaxed text-[#555]">
            Sign in to access your WebMagpie admin panel.
          </p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label htmlFor="admin-email" className="mb-1.5 block text-sm font-medium">
                Email address
              </label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                required
                autoComplete="email"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="mb-1.5 block text-sm font-medium">
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className={`${inputClass} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  aria-pressed={showPass}
                  className={`absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#555] transition-colors hover:bg-[#f0f0ee] hover:text-black ${focusRing}`}
                >
                  {showPass ? (
                    <EyeOff size={18} aria-hidden="true" />
                  ) : (
                    <Eye size={18} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1c1c1c] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-black disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
            >
              {loading && <Loader2 size={16} className="animate-spin motion-reduce:animate-none" aria-hidden="true" />}
              {loading ? 'Signing in…' : 'Log in'}
            </button>
          </form>

          <a
            href="/"
            className={`mt-6 inline-flex items-center gap-2 rounded text-sm text-[#555] transition-colors hover:text-black ${focusRing}`}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to website
          </a>
        </div>
      </div>
    </main>
  );
};

export default AdminLogin;