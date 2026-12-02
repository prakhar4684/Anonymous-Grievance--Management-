import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageContainer from '../components/layout/PageContainer';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { Mail, ArrowRight, UserCheck, ShieldCheck } from 'lucide-react';

export default function CoordinatorLookup() {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleLookup = (e) => {
    e.preventDefault();
    if (email.trim()) {
      navigate(`/coordinator/${encodeURIComponent(email.trim())}`);
    }
  };

  return (
    <PageContainer
      maxWidth="max-w-2xl"
      badge={
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#d7eff1] text-[#224248] rounded-full text-xs font-semibold border border-[#44A1A4]/30">
          <UserCheck className="w-3.5 h-3.5 text-[#44A1A4]" /> Coordinator Access
        </div>
      }
      title="Coordinator Portal"
      subtitle="Access your assigned department grievances and manage resolution progress."
    >
      <Card padding="lg" className="bg-white border-[#224248]/15 space-y-6 shadow-card">
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-[#224248]">
            Enter Your Coordinator Email
          </h3>
          <p className="text-sm text-[#325E6A] leading-relaxed">
            There are no passwords required. Your dashboard is automatically mapped to grievances assigned to the department pages linked with your coordinator email.
          </p>
        </div>

        <form onSubmit={handleLookup} className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="coordinatorEmail"
              className="block text-xs font-semibold uppercase tracking-wider text-[#325E6A]"
            >
              Email Address <span className="text-[#FF9A00]">*</span>
            </label>
            <div className="relative">
              <Mail className="w-5 h-5 text-[#325E6A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="coordinatorEmail"
                type="email"
                required
                placeholder="e.g. prakharshukla4005@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 text-sm rounded-xl border border-slate-200 bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:border-[#224248] shadow-2xs transition-all"
              />
            </div>
          </div>

          <Button
            type="submit"
            size="lg"
            variant="accent"
            rightIcon={ArrowRight}
            className="w-full justify-center shadow-sm"
          >
            Access Dashboard
          </Button>
        </form>

        {/* Security & Privacy Notice */}
        <div className="p-4 bg-slate-50 rounded-xl border border-[#224248]/10 flex items-start gap-3 text-xs text-[#325E6A]">
          <ShieldCheck className="w-5 h-5 text-[#44A1A4] flex-shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            Coordinators can inspect complaints, preview submitted media attachments, and change complaint lifecycle status (Pending, In Progress, Resolved).
          </p>
        </div>
      </Card>
    </PageContainer>
  );
}
