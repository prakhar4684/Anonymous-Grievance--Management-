import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import PageContainer from '../components/layout/PageContainer';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { ShieldCheck, Mail, Lock, LogIn, AlertCircle } from 'lucide-react';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const { login, isLoading } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/admin/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.trim() || !password.trim()) {
      setErrorMessage('Please enter both your email address and password.');
      return;
    }

    const result = await login(email.trim(), password);
    if (result.success) {
      toast.success('Admin logged in successfully!');
      navigate(from, { replace: true });
    } else {
      setErrorMessage(result.error || 'Invalid admin credentials.');
    }
  };

  return (
    <PageContainer maxWidth="max-w-md">
      <div className="space-y-6 pt-4 sm:pt-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-[#224248] text-white rounded-2xl mx-auto flex items-center justify-center shadow-xs">
            <ShieldCheck className="w-7 h-7 text-[#44A1A4]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#224248] tracking-tight">
            Admin Sign In
          </h1>
          <p className="text-xs sm:text-sm text-[#325E6A] max-w-xs mx-auto">
            Log in to register and manage multiple colleges, institutes, and department routes.
          </p>
        </div>

        {/* Login Card */}
        <Card padding="lg" className="bg-white border-[#224248]/15 shadow-card space-y-5">
          {errorMessage && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2.5 text-rose-700 text-xs animate-in fade-in">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div className="space-y-1.5">
              <label
                htmlFor="adminEmail"
                className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A]"
              >
                Admin Email <span className="text-[#FF9A00]">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#325E6A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="adminEmail"
                  type="email"
                  required
                  placeholder="admin@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  className="w-full pl-10 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:bg-white transition-all disabled:bg-slate-100"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label
                htmlFor="adminPassword"
                className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A]"
              >
                Password <span className="text-[#FF9A00]">*</span>
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#325E6A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="adminPassword"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  className="w-full pl-10 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:bg-white transition-all disabled:bg-slate-100"
                />
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              variant="primary"
              isLoading={isLoading}
              leftIcon={LogIn}
              className="w-full justify-center shadow-sm mt-2"
            >
              {isLoading ? 'Signing In...' : 'Sign In as Admin'}
            </Button>
          </form>

          {/* Switch to Signup */}
          <div className="pt-4 border-t border-slate-100 text-center text-xs text-[#325E6A]">
            Don't have an admin account?{' '}
            <Link
              to="/admin/register"
              className="font-bold text-[#224248] hover:underline"
            >
              Sign Up here
            </Link>
          </div>
        </Card>
      </div>
    </PageContainer>
  );
}
