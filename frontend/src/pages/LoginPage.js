import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('doctor@h1ms.hospital');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);

  const quickRoles = [
    { label: 'Doctor', email: 'doctor@h1ms.hospital', password: 'password123', route: '/dashboard/doctor' },
    { label: 'Reception', email: 'reception@h1ms.hospital', password: 'password123', route: '/dashboard/receptionist' },
    { label: 'Accounts', email: 'accounts@h1ms.hospital', password: 'password123', route: '/dashboard/accountant' },
    { label: 'Pharmacy', email: 'pharma@h1ms.hospital', password: 'password123', route: '/dashboard/pharmacy' },
    { label: 'Admin', email: 'admin@h1ms.hospital', password: 'admin@123', route: '/dashboard/admin' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const userData = await login(email, password);
      toast.success(`Welcome, ${userData.name}`);
      if (userData.role === 'doctor') navigate('/dashboard/doctor');
      else if (userData.role === 'receptionist') navigate('/dashboard/receptionist');
      else if (userData.role === 'accountant') navigate('/dashboard/accountant');
      else if (userData.role === 'pharmacist') navigate('/dashboard/pharmacy');
      else navigate('/dashboard/admin');
    } catch (err) {
      toast.error(err.response?.data?.detail || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async (roleObj) => {
    setEmail(roleObj.email);
    setPassword(roleObj.password);
    setLoading(true);
    try {
      await login(roleObj.email, roleObj.password);
      toast.success(`Logged in as ${roleObj.label}`);
      navigate(roleObj.route);
    } catch (err) {
      toast.error("Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-8">
        {/* Brand */}
        <div className="text-center">
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">H1MS</h1>
          <p className="text-xs text-zinc-400 mt-1">Hospital Management & EMR</p>
        </div>

        {/* Login Card */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 space-y-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-100"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:focus:ring-zinc-100"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-sm font-medium rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? 'Signing in...' : 'Sign in'}
              {!loading && <ArrowRight className="w-3.5 h-3.5" />}
            </button>
          </form>

          {/* Quick Login */}
          <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
            <p className="text-[11px] text-zinc-400 mb-3 text-center">Quick access</p>
            <div className="grid grid-cols-5 gap-1.5">
              {quickRoles.map((r) => (
                <button
                  key={r.label}
                  onClick={() => handleQuickLogin(r)}
                  disabled={loading}
                  className="py-1.5 px-1 rounded-md text-[11px] font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors disabled:opacity-50"
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
