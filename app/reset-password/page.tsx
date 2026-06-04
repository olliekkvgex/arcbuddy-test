'use client';

import { useState } from 'react';
import { createBrowserClient } from '@supabase/ssr';
import { useRouter } from 'next/navigation';

export default function ResetPassword() {
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const router = useRouter();
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      setMessage({ text: 'Password must be at least 6 characters long.', type: 'error' });
      return;
    }

    setLoading(true);
    setMessage(null);

    const { error } = await supabase.auth.updateUser({ password: newPassword });

    setLoading(false);
    if (error) {
      setMessage({ text: error.message, type: 'error' });
    } else {
      setMessage({ text: 'Password successfully updated! Redirecting to your workbench...', type: 'success' });
      setTimeout(() => {
        router.push('/');
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-slate-50 to-purple-100 p-4 sm:p-6 text-slate-900 pb-8 sm:pb-0">
      <div className="w-full max-w-md mx-3 sm:mx-0 bg-white p-5 sm:p-7 rounded-xl sm:rounded-[28px] border border-purple-100 shadow-[0_24px_80px_-44px_rgba(124,58,237,0.36)] space-y-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-purple-600 mb-3">Reset password</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Reset Your Password 🔒</h1>
          <p className="text-sm text-slate-500 mt-2">Type a secure new password for your account below.</p>
        </div>

        {message && (
          <div className={`p-3 rounded-md text-xs font-medium ${message.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handlePasswordUpdate} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase mb-2">New Password</label>
            <input
              type="password"
              required
              className="w-full border border-purple-200 p-3 text-sm rounded-2xl bg-purple-50/70 focus:border-purple-500 focus:bg-white focus:outline-none transition"
              placeholder="Enter at least 6 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white font-semibold py-3 rounded-2xl hover:bg-purple-700 transition disabled:opacity-50 text-sm shadow-sm"
          >
            {loading ? 'Saving...' : 'Update Password & Login'}
          </button>
        </form>
      </div>
    </div>
  );
}