import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import PageContainer from '../components/layout/PageContainer';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { Building2, Mail, Lock, UserPlus, AlertCircle, School, MapPin } from 'lucide-react';

export default function InstituteRegister() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const { instituteRegister, isLoading } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim() || !email.trim() || !password.trim()) {
      setErrorMessage('Please fill in all required fields.');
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

    const result = await instituteRegister({
      name: name.trim(),
      email: email.trim(),
      password: password.trim(),
      description: description.trim(),
      address: address.trim(),
    });

    if (result.success) {
      toast.success(`Institute "${name.trim()}" registered successfully!`);
      navigate('/institute/dashboard');
    } else {
      setErrorMessage(result.error || 'Institute registration failed.');
    }
  };

  return (
    <PageContainer maxWidth="max-w-xl">
      <div className="space-y-6 pt-4 sm:pt-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-[#224248] dark:bg-[#18343b] text-white rounded-2xl mx-auto flex items-center justify-center shadow-xs">
            <School className="w-7 h-7 text-[#44A1A4]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#224248] dark:text-[#d7eff1] tracking-tight">
            Register as an Institute
          </h1>
          <p className="text-xs sm:text-sm text-[#325E6A] dark:text-[#7fc9cf] max-w-sm mx-auto">
            Onboard your college, university, or organization to provide a confidential grievance redressal portal.
          </p>
        </div>

        {/* Registration Card */}
        <Card padding="lg" className="bg-white dark:bg-[#122428] border-[#224248]/15 dark:border-[#325E6A]/40 shadow-card space-y-5">
          {errorMessage && (
            <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl flex items-start gap-2.5 text-rose-700 dark:text-rose-200 text-xs animate-in fade-in">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600 dark:text-rose-400 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            {/* Institute Name */}
            <div className="space-y-1.5">
              <label
                htmlFor="regInstituteName"
                className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300"
              >
                College / Institute Full Name <span className="text-[#FF9A00]">*</span>
              </label>
              <div className="relative">
                <Building2 className="w-4 h-4 text-[#325E6A] dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="regInstituteName"
                  type="text"
                  required
                  placeholder="e.g. Allenhouse Institute of Technology"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isLoading}
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/50 rounded-xl text-slate-800 dark:text-[#d7eff1] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:bg-white dark:focus:bg-[#122428]"
                />
              </div>
            </div>

            {/* Institute Email */}
            <div className="space-y-1.5">
              <label
                htmlFor="regInstituteEmail"
                className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300"
              >
                Official Institute Email <span className="text-[#FF9A00]">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#325E6A] dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="regInstituteEmail"
                  type="email"
                  required
                  placeholder="e.g. info@allenhouse.edu.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/50 rounded-xl text-slate-800 dark:text-[#d7eff1] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:bg-white dark:focus:bg-[#122428]"
                />
              </div>
            </div>

            {/* Password Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="regPassword"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300"
                >
                  Password <span className="text-[#FF9A00]">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#325E6A] dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="regPassword"
                    type="password"
                    required
                    placeholder="Min 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/50 rounded-xl text-slate-800 dark:text-[#d7eff1] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:bg-white dark:focus:bg-[#122428]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="regConfirmPassword"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300"
                >
                  Confirm Password <span className="text-[#FF9A00]">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#325E6A] dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="regConfirmPassword"
                    type="password"
                    required
                    placeholder="Repeat password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    disabled={isLoading}
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/50 rounded-xl text-slate-800 dark:text-[#d7eff1] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:bg-white dark:focus:bg-[#122428]"
                  />
                </div>
              </div>
            </div>

            {/* Description / Location */}
            <div className="space-y-1.5">
              <label
                htmlFor="regDescription"
                className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-slate-300"
              >
                Campus Location / Description (Optional)
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-[#325E6A] dark:text-slate-400 absolute left-3 top-3" />
                <textarea
                  id="regDescription"
                  rows={2}
                  placeholder="e.g. Rooma, Kanpur - Engineering, Management & Pharmacy Campus"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  disabled={isLoading}
                  className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/50 rounded-xl text-slate-800 dark:text-[#d7eff1] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:bg-white dark:focus:bg-[#122428]"
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="accent"
              size="lg"
              isLoading={isLoading}
              leftIcon={UserPlus}
              className="w-full justify-center shadow-sm mt-3"
            >
              {isLoading ? 'Registering Institute...' : 'Register Institute'}
            </Button>
          </form>

          {/* Footer Navigation */}
          <div className="pt-4 border-t border-slate-100 dark:border-[#325E6A]/30 text-center">
            <p className="text-xs text-[#325E6A] dark:text-slate-400">
              Already registered your college?{' '}
              <Link
                to="/institute/login"
                className="font-bold text-[#224248] dark:text-[#44A1A4] hover:underline"
              >
                Sign In as Institute
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </PageContainer>
  );
}
