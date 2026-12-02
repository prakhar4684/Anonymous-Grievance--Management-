import React from 'react';
import Card from '../common/Card';
import { Folder, Mail, CheckCircle, AlertCircle, FileText } from 'lucide-react';
import { cn } from '../../utils/polymorphic';

export default function PageCard({
  page,
  complaintCount = 0,
  isSelected = false,
  onSelect,
}) {
  const pageId = page._id || page.pageId || page.id;
  const name = page.name || page.pageName || 'Unnamed Category';
  const email = page.coordinatorEmail || 'Not assigned';
  const isActive = page.isActive !== undefined ? page.isActive : true;

  return (
    <Card
      padding="sm"
      hoverEffect
      onClick={onSelect}
      className={cn(
        'cursor-pointer transition-all border text-left',
        isSelected
          ? 'border-slate-900 ring-2 ring-slate-900/10 bg-slate-50/50'
          : 'border-slate-200/80 bg-white hover:border-slate-300'
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-slate-100 text-slate-700">
            <Folder className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 truncate max-w-[180px]">
              {name}
            </h4>
            <div className="flex items-center gap-1.5 text-2xs text-slate-500 mt-0.5">
              <Mail className="w-3 h-3 text-slate-400" />
              <span className="truncate max-w-[160px]">{email}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end">
          <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md">
            {complaintCount} {complaintCount === 1 ? 'case' : 'cases'}
          </span>
          <span className="flex items-center gap-1 text-2xs text-emerald-600 font-medium mt-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Active
          </span>
        </div>
      </div>
    </Card>
  );
}
