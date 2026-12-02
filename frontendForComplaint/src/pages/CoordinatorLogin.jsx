import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import PageContainer from '../components/layout/PageContainer';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { UserCheck, Mail, Lock, LogIn, AlertCircle, ShieldCheck } from 'lucide-react';

export default function CoordinatorLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const { coordinatorLogin, isLoading } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/coordinator/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.trim() || !password.trim()) {
      setErrorMessage('Please enter both your coordinator email and password.');
      return;
    }

    const result = await coordinatorLogin({
      email: email.trim(),
      password: password.trim(),
    });

    if (result.success) {
      toast.success('Welcome back, Coordinator!');
      navigate(from, { replace: true });
    } else {
      setErrorMessage(result.error || 'Invalid coordinator email or password.');
    }
  };

  return (
    <PageContainer maxWidth="max-w-md">
      <div className="space-y-6 pt-4 sm:pt-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-[#224248] dark:bg-[#18343b] text-white rounded-2xl mx-auto flex items-center justify-center shadow-xs">
            <UserCheck className="w-7 h-7 text-[#44A1A4]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#224248] dark:text-[#d7eff1] tracking-tight">
            Coordinator Portal
          </h1>
          <p className="text-xs sm:text-sm text-[#325E6A] dark:text-[#7fc9cf] max-w-xs mx-auto">
            Log in to manage complaints, review evidence attachments, and update resolution lifecycle status for your assigned department.
          </p>
        </div>

        {/* Login Card */}
        <Card padding="lg" className="bg-white dark:bg-[#122428] border-[#224248]/15 dark:border-[#325E6A]/40 shadow-card space-y-5">
          {errorMessage && (
            <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl flex items-start gap-2.5 text-rose-700 dark:text-rose-200 text-xs animate-in fade-in">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600 dark:text-rose-400 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            {/* Email */}
            <div className="space-y-1.5">
              <label
                htmlFor="coordEmail"
                className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300"
              >
                Assigned Coordinator Email <span className="text-[#FF9A00]">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#325E6A] dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="coordEmail"
                  type="email"
                  required
                  placeholder="e.g. coordinator@college.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/50 rounded-xl text-slate-800 dark:text-[#d7eff1] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:bg-white dark:focus:bg-[#122428]"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label
                htmlFor="coordPassword"
                className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300"
              >
                Password <span className="text-[#FF9A00]">*</span>
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#325E6A] dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="coordPassword"
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/50 rounded-xl text-slate-800 dark:text-[#d7eff1] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:bg-white dark:focus:bg-[#122428]"
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="accent"
              size="lg"
              isLoading={isLoading}
              leftIcon={LogIn}
              className="w-full justify-center shadow-sm mt-2"
            >
              {isLoading ? 'Signing In...' : 'Sign In as Coordinator'}
            </Button>
          </form>

          {/* Security Note */}
          <div className="p-3 bg-slate-50 dark:bg-[#0e1d20] rounded-xl border border-slate-100 dark:border-[#325E6A]/20 flex items-start gap-2.5 text-2xs text-[#325E6A] dark:text-slate-400">
            <ShieldCheck className="w-4 h-4 text-[#44A1A4] flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Your coordinator credentials are generated by your Institute Administrator when assigning department categories.
            </p>
          </div>
        </Card>
      </div>
    </PageContainer>
  );
}
