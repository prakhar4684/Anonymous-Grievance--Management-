import React from 'react';
import { Inbox } from 'lucide-react';
import Button from './Button';
import { cn } from '../../utils/polymorphic';

export default function EmptyState({
  icon: Icon = Inbox,
  title = 'No items found',
  description = 'There are no records matching your current filter criteria.',
  actionLabel,
  onAction,
  className,
}) {
  return (
    <div
      className={cn(
        'bg-white rounded-2xl border border-slate-200/80 p-8 sm:p-12 text-center flex flex-col items-center justify-center max-w-lg mx-auto shadow-subtle',
        className
      )}
    >
      <div className="w-14 h-14 bg-slate-100 text-slate-500 rounded-2xl flex items-center justify-center mb-4">
        <Icon className="w-7 h-7" />
      </div>
      <h4 className="text-base sm:text-lg font-semibold text-slate-900 mb-1">
        {title}
      </h4>
      <p className="text-sm text-slate-500 max-w-xs leading-relaxed mb-6">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button variant="secondary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
