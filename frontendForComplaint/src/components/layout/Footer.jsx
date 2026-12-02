import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-[#0c181b] border-t border-slate-200/80 dark:border-[#325E6A]/30 mt-auto transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#224248] dark:bg-[#18343b] text-white flex items-center justify-center border border-transparent dark:border-[#44A1A4]/30">
                <ShieldCheck className="w-4 h-4 text-[#44A1A4]" />
              </div>
              <span className="text-base font-bold text-[#224248] dark:text-[#d7eff1]">
                Anonymous Grievance Platform
              </span>
            </div>
            <p className="text-sm text-[#325E6A] dark:text-slate-400 max-w-md leading-relaxed">
              Raise your concern anonymously and help improve your organization. No student login, no tracking, and no identity records.
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#d7eff1] dark:bg-[#1c3c43] text-[#224248] dark:text-[#d7eff1] rounded-full text-xs font-medium border border-[#44A1A4]/30">
              <Lock className="w-3.5 h-3.5 text-[#FF9A00]" /> End-to-End Anonymous Submission
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#224248] dark:text-[#d7eff1] mb-3">
              Platform
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/submit" className="text-slate-600 dark:text-slate-400 hover:text-[#224248] dark:hover:text-[#44A1A4] transition-colors">
                  Submit Complaint
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-slate-600 dark:text-slate-400 hover:text-[#224248] dark:hover:text-[#44A1A4] transition-colors">
                  Public Analytics
                </Link>
              </li>
              <li>
                <Link to="/coordinator" className="text-slate-600 dark:text-slate-400 hover:text-[#224248] dark:hover:text-[#44A1A4] transition-colors">
                  Coordinator Portal
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="text-slate-600 dark:text-slate-400 hover:text-[#224248] dark:hover:text-[#44A1A4] transition-colors">
                  Admin Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Privacy & Guarantees */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#224248] dark:text-[#d7eff1] mb-3">
              Privacy Guarantees
            </h4>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li>• Zero user identity logging</li>
              <li>• Direct coordinator email alerts</li>
              <li>• Transparent complaint status tracking</li>
              <li>• Unbiased grievance redressal</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-slate-100 dark:border-[#325E6A]/20 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 dark:text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Anonymous Grievance Platform. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built for integrity, safety, and accountability
          </p>
        </div>
      </div>
    </footer>
  );
}
