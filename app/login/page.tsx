'use client';

import { useState } from 'react';
import mascotSrc from './mascot1.png';
import Image from 'next/image';
import { createBrowserClient } from '@supabase/ssr';
import { useRouter } from 'next/navigation';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const router = useRouter();
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    
    console.log("ARCbuddy: Attempting login for", email);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        console.error("ARCbuddy Auth Error:", error.message);
        setMessage({ text: error.message, type: 'error' });
        setLoading(false);
      } else {
        console.log("ARCbuddy Auth Success:", data);
        router.push('/');
      }
    } catch (err) {
      console.error("ARCbuddy Runtime Error during login execution:", err);
      setMessage({ text: "An unexpected error occurred during login.", type: 'error' });
      setLoading(false);
    }
  };

  // TRIGGER PASSWORD RESET EMAIL
  const handleForgotPassword = async () => {
    if (!email.trim()) {
      setMessage({ text: 'Please enter your email address first so we know where to send the link.', type: 'error' });
      return;
    }

    setLoading(true);
    setMessage(null);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    setLoading(false);
    if (error) {
      setMessage({ text: error.message, type: 'error' });
    } else {
      setMessage({ text: 'Reset link sent! Check your email inbox (and spam folder) for instructions.', type: 'success' });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-slate-50 to-purple-100 p-4 sm:p-6 text-slate-900 pb-8 sm:pb-0">
      <div className="w-full max-w-md mx-3 sm:mx-0 bg-white p-5 sm:p-7 rounded-xl sm:rounded-[28px] border border-purple-100 shadow-[0_24px_80px_-44px_rgba(124,58,237,0.36)] space-y-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-purple-600 mb-3">ARCbuddy</p>
          <div className="mx-auto mb-3 w-20 sm:w-28">
            <Image src={mascotSrc} alt="ARCbuddy mascot" width={112} height={112} className="w-full h-auto" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Welcome back</h1>
          <p className="text-sm text-slate-500 mt-2">Sign in to manage your early critique workbench.</p>
        </div>

        {message && (
          <div className={`p-3 rounded-md text-xs font-medium ${message.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5" suppressHydrationWarning>
          <div suppressHydrationWarning>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-2">Email Address</label>
            <input
              type="email"
              required
              autoComplete="email"
              className="w-full border border-purple-200 p-3 text-sm rounded-2xl bg-purple-50/70 focus:border-purple-500 focus:bg-white focus:outline-none transition"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-semibold text-slate-600 uppercase">Password</label>
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-xs text-purple-700 font-semibold hover:text-purple-900 transition focus:outline-none"
              >
                Forgot Password?
              </button>
            </div>
            <input
              type="password"
              required
              autoComplete="current-password"
              className="w-full border border-purple-200 p-3 text-sm rounded-2xl bg-purple-50/70 focus:border-purple-500 focus:bg-white focus:outline-none transition"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white font-semibold py-3 rounded-2xl hover:bg-purple-700 transition disabled:opacity-50 text-sm shadow-sm"
          >
            {loading ? 'Processing...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}