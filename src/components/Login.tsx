import { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Lock, Mail, Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react';

interface LoginProps {
  onLogin: (user: { name: string; role: string; email: string }) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Default demo accounts
  const demoAccounts = [
    {
      label: 'Zonal Representative (Super Admin)',
      email: 'admin@malawizone.org',
      password: 'password123',
      role: 'Zonal Representative',
      name: 'Pastor David Banda',
      desc: 'Full access to registry, finance, settings & users',
      color: 'border-yellow-400 text-[#001e40] bg-yellow-50/50'
    },
    {
      label: 'Group Pastor (Regional Coordinator)',
      email: 'pastor@malawizone.org',
      password: 'password123',
      role: 'Group Pastor',
      name: 'Pastor Sarah Phiri',
      desc: 'Access to dashboard, registry and soul logs',
      color: 'border-[#003366] text-[#003366] bg-blue-50/30'
    },
    {
      label: 'Cell Leader (Basic Submitter)',
      email: 'leader@malawizone.org',
      password: 'password123',
      role: 'Zonal Cell Leader',
      name: 'Leader Hope Kawonga',
      desc: 'Can submit reports/souls only; restricted settings & finance',
      color: 'border-emerald-400 text-emerald-800 bg-emerald-50/30'
    }
  ];

  const handleDemoFill = (acc: typeof demoAccounts[0]) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setError(null);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Please fill in all security fields.');
      return;
    }

    setLoading(true);

    // Simulated short authentication delays
    setTimeout(() => {
      // Find matching demo account or allow pass for demo purposes
      const matched = demoAccounts.find(
        (acc) => acc.email.toLowerCase() === email.toLowerCase()
      );

      if (password !== 'password123') {
        setError('Incorrect password. Use "password123" for any account.');
        setLoading(false);
        return;
      }

      if (matched) {
        onLogin({
          name: matched.name,
          role: matched.role,
          email: matched.email
        });
      } else {
        // Fallback guess role based on domain or standard name
        const customName = email.split('@')[0];
        const readableName = customName.charAt(0).toUpperCase() + customName.slice(1);
        onLogin({
          name: `${readableName} Representative`,
          role: email.startsWith('admin') ? 'Zonal Representative' : 'Zonal Cell Leader',
          email: email.toLowerCase()
        });
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#f3f4fa] flex flex-col justify-center items-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-[#c3c6d1] overflow-hidden"
      >
        <div className="bg-[#001e40] py-8 px-6 text-center space-y-2">
          <div className="w-12 h-12 bg-[#fcd400] text-[#001e40] rounded-xl mx-auto flex items-center justify-center font-black shadow-md">
            <Shield size={24} />
          </div>
          <h1 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">BLW Malawi Zonal Registry</h1>
          <p className="text-xs text-white/70 max-w-xs mx-auto">
            Authorized portal for Malawi University cell registrations & kingdom reporting.
          </p>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 text-[#ba1a1a] rounded-lg text-xs font-semibold">
              <AlertCircle size={15} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-bold text-[#43474f] uppercase tracking-wider block">Authorized Email</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737780]">
                  <Mail size={14} />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. admin@malawizone.org"
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-[#c3c6d1] bg-[#f9f9ff] text-xs focus:ring-2 focus:ring-[#003366] focus:outline-none placeholder-[#a0a5b5]"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-[#43474f] uppercase tracking-wider block">Secure Passcode</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737780]">
                  <Lock size={14} />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password (demo: password123)"
                  className="w-full pl-9 pr-10 py-2.5 rounded-lg border border-[#c3c6d1] bg-[#f9f9ff] text-xs focus:ring-2 focus:ring-[#003366] focus:outline-none placeholder-[#a0a5b5]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737780] hover:text-[#001e40] focus:outline-none"
                >
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg bg-[#001e40] hover:bg-[#003366] text-white font-bold text-xs transition-colors cursor-pointer mt-2 disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 shadow-md"
            >
              {loading ? (
                <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              ) : (
                'Secure Access Authorization'
              )}
            </button>
          </form>

          {/* Easy demo role quickselect section */}
          <div className="border-t border-[#c3c6d1]/40 pt-5 space-y-3">
            <h3 className="font-bold text-[#43474f] text-[10px] uppercase tracking-wider text-center">
              Quick Select Evaluator Roles
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              {demoAccounts.map((acc, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleDemoFill(acc)}
                  className={`w-full text-left p-3 rounded-xl border border-dashed hover:shadow-sm hover:bg-[#f0f3ff] transition-all cursor-pointer text-xs flex gap-3 items-start ${acc.color}`}
                >
                  <div className="p-1 rounded bg-white text-[#001e40] self-start mt-0.5 border border-[#c3c6d1]/30">
                    <CheckCircle2 size={12} className="text-[#003366]" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-bold text-[11px]">{acc.label}</p>
                    <p className="text-[10px] leading-normal opacity-90">{acc.desc}</p>
                    <p className="text-[10px] font-mono opacity-70 mt-1">
                      Email: <span className="underline">{acc.email}</span> / Pass: <span className="underline">password123</span>
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <p className="text-[10px] text-[#737780] tracking-wide mt-6 text-center font-medium leading-normal">
        LoveWorld Nation Center • Malawi Campus Ministry Zonal Headquarters<br />
        Protected by standard demo credentials guidelines
      </p>
    </div>
  );
}
