import React, { useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { coordinatorService } from '../services/coordinatorService';
import { useToast } from '../context/ToastContext';
import PageContainer from '../components/layout/PageContainer';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { Lock, CheckCircle2, AlertCircle, KeyRound } from 'lucide-react';

export default function CoordinatorActivate() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const navigate = useNavigate();
  const toast = useToast();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!token) {
      setErrorMessage('Activation token is missing from the URL. Please verify your activation link.');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    setIsLoading(true);
    try {
      await coordinatorService.activate({ token, password });
      setIsSuccess(true);
      toast.success('Coordinator account activated successfully!');
      setTimeout(() => {
        navigate('/coordinator/login');
      }, 2500);
    } catch (err) {
      setErrorMessage(err.message || 'Account activation failed.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageContainer maxWidth="max-w-md">
      <div className="space-y-6 pt-4 sm:pt-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-[#224248] dark:bg-[#18343b] text-white rounded-2xl mx-auto flex items-center justify-center shadow-xs">
            <KeyRound className="w-7 h-7 text-[#44A1A4]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#224248] dark:text-[#d7eff1] tracking-tight">
            Activate Coordinator Account
          </h1>
          <p className="text-xs sm:text-sm text-[#325E6A] dark:text-[#7fc9cf] max-w-xs mx-auto">
            Set your secure password to activate your coordinator access for your assigned department.
          </p>
        </div>

        {/* Card */}
        <Card padding="lg" className="bg-white dark:bg-[#122428] border-[#224248]/15 dark:border-[#325E6A]/40 shadow-card space-y-5">
          {errorMessage && (
            <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl flex items-start gap-2.5 text-rose-700 dark:text-rose-200 text-xs">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {isSuccess ? (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <p className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                Account Activated Successfully!
              </p>
              <p className="text-xs text-emerald-700 dark:text-emerald-300">
                Redirecting to Coordinator Login...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300">
                  New Password <span className="text-[#FF9A00]">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#325E6A] dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder="Min 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/50 rounded-xl text-slate-800 dark:text-[#d7eff1] focus:outline-none focus:ring-2 focus:ring-[#44A1A4]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300">
                  Confirm Password <span className="text-[#FF9A00]">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#325E6A] dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder="Repeat password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    disabled={isLoading}
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/50 rounded-xl text-slate-800 dark:text-[#d7eff1] focus:outline-none focus:ring-2 focus:ring-[#44A1A4]"
                  />
                </div>
              </div>

              <Button
                type="submit"
                variant="accent"
                size="lg"
                isLoading={isLoading}
                className="w-full justify-center shadow-sm mt-3"
              >
                {isLoading ? 'Activating...' : 'Activate & Save Password'}
              </Button>
            </form>
          )}

          <div className="pt-3 border-t border-slate-100 dark:border-[#325E6A]/30 text-center">
            <Link
              to="/coordinator/login"
              className="text-xs text-[#325E6A] dark:text-[#7fc9cf] hover:underline"
            >
              Back to Coordinator Login
            </Link>
          </div>
        </Card>
      </div>
    </PageContainer>
  );
}
