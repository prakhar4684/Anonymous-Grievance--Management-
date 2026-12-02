import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowUpRight, Search } from 'lucide-react';
import Button from '../common/Button';

export default function CoordinatorTable({
  coordinators = [],
  searchQuery = '',
  onSearchChange,
}) {
  return (
    <div className="bg-white dark:bg-[#122428] rounded-2xl border border-[#224248]/15 dark:border-[#325E6A]/30 shadow-subtle overflow-hidden space-y-4 p-5 sm:p-6 transition-colors duration-300">
      {/* Header & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-[#224248] dark:text-[#d7eff1]">
            Coordinators Overview
          </h3>
          <p className="text-xs text-[#325E6A] dark:text-slate-400 mt-0.5">
            Assignment volume and progress by coordinator email
          </p>
        </div>

        <div className="relative max-w-xs w-full">
          <Search className="w-4 h-4 text-[#325E6A] dark:text-[#7fc9cf] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search coordinator email..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-[#0e1d20] border border-slate-200 dark:border-[#325E6A]/50 rounded-xl text-slate-800 dark:text-[#d7eff1] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#44A1A4] focus:bg-white dark:focus:bg-[#0e1d20] transition-all"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto -mx-5 sm:-mx-6">
        <table className="w-full text-left border-collapse min-w-[550px]">
          <thead>
            <tr className="bg-slate-50/80 dark:bg-[#0e1d20] border-y border-slate-200/80 dark:border-[#325E6A]/30 text-xs font-semibold uppercase tracking-wider text-[#325E6A] dark:text-[#7fc9cf]">
              <th scope="col" className="py-3 px-5 sm:px-6">Coordinator Email</th>
              <th scope="col" className="py-3 px-4 text-center">Total</th>
              <th scope="col" className="py-3 px-4 text-center">Pending</th>
              <th scope="col" className="py-3 px-4 text-center">In Progress</th>
              <th scope="col" className="py-3 px-4 text-center">Resolved</th>
              <th scope="col" className="py-3 px-5 sm:px-6 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-[#325E6A]/20 text-sm">
            {coordinators.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-xs text-slate-400">
                  No coordinator records matching criteria
                </td>
              </tr>
            ) : (
              coordinators.map((c, idx) => (
                <tr key={c.coordinatorEmail || idx} className="hover:bg-slate-50/60 dark:hover:bg-[#18343b]/40 transition-colors">
                  <td className="py-3.5 px-5 sm:px-6 font-mono text-xs font-semibold text-slate-800 dark:text-[#d7eff1]">
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-[#44A1A4]" />
                      <span>{c.coordinatorEmail}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-center font-bold text-[#224248] dark:text-[#d7eff1]">
                    {c.total || 0}
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <span className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-[#FF9A00]/15 text-[#FF9A00] border border-[#FF9A00]/30">
                      {c.pending || 0}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <span className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-[#44A1A4]/15 text-[#44A1A4] border border-[#44A1A4]/30">
                      {c.inProgress || 0}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <span className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                      {c.resolved || 0}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 sm:px-6 text-right">
                    <Button
                      as={Link}
                      to={`/coordinator/${encodeURIComponent(c.coordinatorEmail)}`}
                      variant="ghost"
                      size="sm"
                      rightIcon={ArrowUpRight}
                      className="text-xs px-2.5 py-1 text-[#224248] dark:text-[#d7eff1] hover:text-[#44A1A4]"
                    >
                      View Dashboard
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
