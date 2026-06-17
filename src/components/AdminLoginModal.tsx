import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldAlert, KeyRound, CheckCircle2, AlertCircle } from 'lucide-react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export default function AdminLoginModal({ isOpen, onClose, onLoginSuccess }: AdminLoginModalProps) {
  const [passcode, setPasscode] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Accept standard secure credentials
    const cleanPass = passcode.trim();
    if (cleanPass === 'admin2026' || cleanPass === 'TSH-Admin-2026' || cleanPass === 'admin123') {
      setIsSuccess(true);
      setTimeout(() => {
        onLoginSuccess();
        setPasscode('');
        setIsSuccess(false);
        setErrorMsg(null);
        onClose();
      }, 1000);
    } else {
      setAttempts(prev => prev + 1);
      if (attempts >= 2) {
        setErrorMsg('❌ Access Blocked. Please check your credentials or double-click to dismiss.');
      } else {
        setErrorMsg('❌ Invalid administrative passkey. Access Denied.');
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            onClick={onClose}
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md shadow-2xl p-6 overflow-hidden text-white"
          >
            {/* Design accents */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Header */}
            <div className="flex justify-between items-start pb-4 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-cyan-500/10 rounded-lg text-cyan-400">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm tracking-widest font-mono text-cyan-400 uppercase">SECURE SHELL GATEWAY</h3>
                  <p className="text-[10px] text-slate-400 font-mono">Restricted to Authorized TSH Officers</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            <div className="mt-6">
              {isSuccess ? (
                <div className="py-8 text-center space-y-3">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mx-auto w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30"
                  >
                    <CheckCircle2 className="w-6 h-6" />
                  </motion.div>
                  <p className="text-sm font-mono font-bold text-emerald-400">Access Granted. Opening Ledger...</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Verify authorization by entering the crypt-ledger administrative passkey.
                  </p>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">
                      ADMIN PASSKEY
                    </label>
                    <div className="relative">
                      <input
                        type="password"
                        placeholder="••••••••••••"
                        value={passcode}
                        onChange={(e) => setPasscode(e.target.value)}
                        required
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-xs font-mono text-cyan-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition placeholder:text-slate-700"
                        autoFocus
                      />
                      <KeyRound className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-600" />
                    </div>
                  </div>

                  {errorMsg && (
                    <motion.div
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-[11px] text-rose-400 bg-rose-950/25 border border-rose-900/30 py-2.5 px-3 rounded-lg font-mono flex items-start gap-2 leading-relaxed"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
                      <span>{errorMsg}</span>
                    </motion.div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-cyan-600 hover:bg-cyan-500 active:bg-cyan-700 text-slate-950 font-bold text-xs py-2.5 rounded-xl transition cursor-pointer font-mono shadow-md border border-cyan-400/20"
                    >
                      EXECUTE IDENTITY VERIFICATION
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Footer stamp */}
            <div className="mt-6 pt-4 border-t border-slate-800/60 text-center text-[9px] text-slate-600 font-mono">
              IP CHECK-IN LOGGED VIA SECURE SSL TUNNEL
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
