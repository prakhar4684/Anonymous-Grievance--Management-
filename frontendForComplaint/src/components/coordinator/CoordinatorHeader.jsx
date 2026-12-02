import React, { useState } from 'react';
import { Mail, RefreshCw, Check, ShieldCheck, Share2, LogOut, Building2 } from 'lucide-react';
import Button from '../common/Button';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';

export default function CoordinatorHeader({
  coordinator,
  coordinatorEmail,
  onRefresh,
  isLoading = false,
}) {
  const [copied, setCopied] = useState(false);
  const toast = useToast();
  const { isCoordinatorAuthenticated, coordinatorLogout } = useAuth();

  const handleCopyLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopied(true);
    toast.success('Dashboard link copied to clipboard');
    setTimeout(() => setCopied(false), 2500);
  };

  const displayName = coordinator?.name || 'Department Coordinator';
  const orgName = coordinator?.organization?.name || '';
  const deptName = coordinator?.department?.name || '';

  return (
    <div className="bg-white dark:bg-[#122428] rounded-2xl border border-[#224248]/15 dark:border-[#325E6A]/40 p-6 shadow-subtle flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex items-start sm:items-center gap-3.5">
        <div className="w-12 h-12 rounded-2xl bg-[#224248] dark:bg-[#18343b] text-white flex items-center justify-center flex-shrink-0 shadow-xs">
          <ShieldCheck className="w-6 h-6 text-[#44A1A4]" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#224248] dark:text-[#d7eff1]">
              {displayName}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#d7eff1] dark:bg-[#18343b] text-[#224248] dark:text-[#d7eff1] border border-[#44A1A4]/30">
              Department Portal
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap text-xs sm:text-sm text-[#325E6A] dark:text-[#7fc9cf] font-medium mt-1">
            {orgName && (
              <span className="flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-[#44A1A4]" />
                <strong>{orgName}</strong>
              </span>
            )}
            {deptName && <span>• {deptName}</span>}
            <span className="flex items-center gap-1 font-mono text-2xs">
              <Mail className="w-3.5 h-3.5 text-[#44A1A4]" />
              {coordinatorEmail}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2.5 self-end md:self-center">
        <Button
          variant="outline"
          size="sm"
          onClick={handleCopyLink}
          leftIcon={copied ? Check : Share2}
          className="text-xs"
        >
          {copied ? 'Copied' : 'Share Link'}
        </Button>

        <Button
          variant="secondary"
          size="sm"
          onClick={onRefresh}
          isLoading={isLoading}
          leftIcon={RefreshCw}
          className="text-xs"
        >
          Refresh
        </Button>

        {isCoordinatorAuthenticated && (
          <Button
            variant="outline"
            size="sm"
            onClick={coordinatorLogout}
            leftIcon={LogOut}
            className="text-xs text-rose-600 border-rose-200 hover:bg-rose-50 dark:hover:bg-rose-950/40"
          >
            Sign Out
          </Button>
        )}
      </div>
    </div>
  );
}
