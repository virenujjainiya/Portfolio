import React, { useState } from 'react';
import { Lock, Unlock, X, KeyRound, AlertCircle, Check, Loader2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function AuthModal({ isOpen, onClose }) {
  const { login } = usePortfolio();
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    try {
      const isValid = await login(password);
      setLoading(false);

      if (isValid) {
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          setPassword('');
          onClose();
        }, 600);
      } else {
        setError(true);
        setTimeout(() => setError(false), 2500);
      }
    } catch {
      setLoading(false);
      setError(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
      <div
        className="w-full max-w-sm bg-white dark:bg-[#0d1224] border border-[#e2e8f4] dark:border-[#1e2947] rounded-2xl shadow-2xl p-6 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-400">
              {success ? <Unlock size={20} /> : <Lock size={20} />}
            </div>
            <div>
              <h3 className="font-extrabold text-base text-[#0a0f1f] dark:text-white">Editor Authentication</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">SHA-256 Protected Verification</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
            aria-label="Close authentication modal"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-password" className="block text-xs font-mono font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
              Enter Admin Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                name="adminPassword"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoFocus
                className={`w-full bg-slate-50 dark:bg-slate-900 border rounded-lg px-3.5 py-2 text-sm text-[#0a0f1f] dark:text-white placeholder-slate-400 focus:outline-none transition-colors ${
                  error ? 'border-red-500 bg-red-50/20' : 'border-[#e2e8f4] dark:border-[#1e2947] focus:border-blue-500'
                }`}
              />
              <KeyRound size={16} className="absolute right-3 top-2.5 text-slate-400" />
            </div>

            {error && (
              <p className="flex items-center gap-1 text-[11px] text-red-600 mt-1.5 font-mono font-semibold">
                <AlertCircle size={12} /> Incorrect password. Try `admin` or `viren123`
              </p>
            )}
            {success && (
              <p className="flex items-center gap-1 text-[11px] text-blue-700 dark:text-blue-400 mt-1.5 font-mono font-bold">
                <Check size={12} /> Authenticated! Unlocking editor...
              </p>
            )}
          </div>

          <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-[#e2e8f4] dark:border-[#1e2947] text-[11px] text-slate-600 dark:text-slate-400 font-mono flex items-center justify-between">
            <span>Default passcode: <code className="text-blue-700 dark:text-blue-400 font-bold">admin</code></span>
            <button
              type="button"
              onClick={() => setPassword('admin')}
              className="text-xs text-blue-700 dark:text-blue-400 hover:underline font-bold"
            >
              Auto-fill
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm transition-all shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading && <Loader2 size={14} className="animate-spin" />}
            <span>Unlock In-Place Editor</span>
          </button>
        </form>
      </div>
    </div>
  );
}
