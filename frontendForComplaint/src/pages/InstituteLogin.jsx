import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import PageContainer from '../components/layout/PageContainer';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { Building2, Mail, Lock, LogIn, AlertCircle } from 'lucide-react';

export default function InstituteLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const { instituteLogin, isLoading } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/institute/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.trim() || !password.trim()) {
      setErrorMessage('Please enter both your institute email address and password.');
      return;
    }

    const result = await instituteLogin({
      email: email.trim(),
      password: password.trim(),
    });

    if (result.success) {
      toast.success('Institute logged in successfully!');
      navigate(from, { replace: true });
    } else {
      setErrorMessage(result.error || 'Invalid institute email or password.');
    }
  };

  return (
    <PageContainer maxWidth="max-w-md">
      <div className="space-y-6 pt-4 sm:pt-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-[#224248] dark:bg-[#18343b] text-white rounded-2xl mx-auto flex items-center justify-center shadow-xs">
            <Building2 className="w-7 h-7 text-[#44A1A4]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#224248] dark:text-[#d7eff1] tracking-tight">
            Institute Sign In
          </h1>
          <p className="text-xs sm:text-sm text-[#325E6A] dark:text-[#7fc9cf] max-w-xs mx-auto">
            Log in to manage your college departments, assigned coordinators, and track student grievances.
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
            {/* Institute Email */}
            <div className="space-y-1.5">
              <label
                htmlFor="instituteEmail"
                className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300"
              >
                Institute Official Email <span className="text-[#FF9A00]">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#325E6A] dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="instituteEmail"
                  type="email"
                  required
                  placeholder="e.g. admin@allenhouse.edu.in"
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
                htmlFor="institutePassword"
                className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300"
              >
                Password <span className="text-[#FF9A00]">*</span>
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#325E6A] dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="institutePassword"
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
              {isLoading ? 'Signing In...' : 'Sign In as Institute'}
            </Button>
          </form>

          {/* Footer Navigation */}
          <div className="pt-4 border-t border-slate-100 dark:border-[#325E6A]/30 text-center space-y-2">
            <p className="text-xs text-[#325E6A] dark:text-slate-400">
              New college / institution?{' '}
              <Link
                to="/institute/register"
                className="font-bold text-[#224248] dark:text-[#44A1A4] hover:underline"
              >
                Register as an Institute
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </PageContainer>
  );
}
