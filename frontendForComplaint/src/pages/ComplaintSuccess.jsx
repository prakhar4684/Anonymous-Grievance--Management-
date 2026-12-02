import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  CheckCircle2,
  Copy,
  Check,
  ShieldCheck,
  PlusCircle,
  BarChart3,
  Lock,
} from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import StatusBadge from '../components/common/StatusBadge';
import { formatDate } from '../utils/formatDate';
import { useToast } from '../context/ToastContext';

export default function ComplaintSuccess() {
  const location = useLocation();
  const state = location.state;
  const [copied, setCopied] = useState(false);
  const toast = useToast();

  const complaintId = state?.complaintId || 'CMP-ANONYMOUS';
  const status = state?.status || 'Pending';
  const title = state?.title || 'Anonymous Grievance';
  const submittedAt = state?.submittedAt || new Date().toISOString();

  const handleCopyId = () => {
    navigator.clipboard.writeText(complaintId);
    setCopied(true);
    toast.success('Complaint Reference ID copied to clipboard');
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 sm:py-16">
      <div className="space-y-8 text-center">
        
        {/* Success Icon */}
        <div className="mx-auto w-20 h-20 rounded-3xl bg-[#d7eff1] border border-[#44A1A4]/40 text-[#224248] flex items-center justify-center shadow-xs animate-in zoom-in-95 duration-300">
          <CheckCircle2 className="w-10 h-10 text-[#44A1A4]" />
        </div>

        {/* Heading */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#d7eff1] text-[#224248] rounded-full text-xs font-semibold border border-[#44A1A4]/30">
            <Lock className="w-3.5 h-3.5 text-[#FF9A00]" /> 100% Identity Protected
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#224248] tracking-tight">
            Complaint Submitted Successfully
          </h1>
          <p className="text-sm sm:text-base text-[#325E6A] max-w-md mx-auto leading-relaxed">
            Your grievance has been safely registered and forwarded to the department coordinator for resolution.
          </p>
        </div>

        {/* Complaint Details Card */}
        <Card padding="lg" className="bg-white border-[#224248]/15 text-left space-y-6 shadow-card">
          
          {/* Reference ID Block */}
          <div className="p-4 sm:p-5 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="block text-2xs font-bold uppercase tracking-wider text-[#325E6A]">
                Complaint Reference ID
              </span>
              <span className="font-mono text-lg sm:text-xl font-extrabold text-[#224248]">
                {complaintId}
              </span>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyId}
              leftIcon={copied ? Check : Copy}
              className="bg-white text-xs border-slate-200"
            >
              {copied ? 'Copied' : 'Copy ID'}
            </Button>
          </div>

          {/* Key Facts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 bg-slate-50/60 rounded-xl border border-slate-100">
              <span className="block text-[#325E6A] font-semibold mb-1 uppercase tracking-wider text-2xs">
                Initial Status
              </span>
              <StatusBadge status={status} size="sm" />
            </div>

            <div className="p-3.5 bg-slate-50/60 rounded-xl border border-slate-100">
              <span className="block text-[#325E6A] font-semibold mb-1 uppercase tracking-wider text-2xs">
                Submission Date
              </span>
              <span className="font-medium text-[#224248]">
                {formatDate(submittedAt)}
              </span>
            </div>
          </div>

          {/* Privacy Guarantee Note */}
          <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-[#224248] to-[#325E6A] text-white rounded-xl text-xs leading-relaxed">
            <ShieldCheck className="w-5 h-5 text-[#44A1A4] flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-100 block mb-0.5">
                Zero Identity Footprint
              </strong>
              <p className="text-slate-200">
                Your complaint was submitted anonymously. No student name, student email, IP address, or identifying tokens were logged in our database.
              </p>
            </div>
          </div>
        </Card>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button
            as={Link}
            to="/submit"
            size="md"
            variant="accent"
            leftIcon={PlusCircle}
            className="w-full sm:w-auto"
          >
            Submit Another Complaint
          </Button>

          <Button
            as={Link}
            to="/dashboard"
            size="md"
            variant="outline"
            leftIcon={BarChart3}
            className="w-full sm:w-auto"
          >
            Go to Public Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}
