import React from 'react';
import { cn } from '../../utils/polymorphic';

/**
 * Polymorphic Skeleton Loader Component
 */
export default function LoadingSkeleton({
  variant = 'card', // 'card' | 'line' | 'table' | 'statGrid'
  count = 1,
  className,
}) {
  if (variant === 'statGrid') {
    return (
      <div className={cn('grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6', className)}>
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-32 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between animate-pulse"
          >
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <div className="w-20 h-3.5 bg-slate-200 rounded-md" />
                <div className="w-12 h-8 bg-slate-200 rounded-lg" />
              </div>
              <div className="w-10 h-10 bg-slate-200 rounded-xl" />
            </div>
            <div className="w-32 h-3 bg-slate-100 rounded-md" />
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'table') {
    return (
      <div className={cn('bg-white rounded-2xl border border-slate-200 overflow-hidden', className)}>
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex gap-4">
          <div className="h-4 bg-slate-200 rounded w-1/4 animate-pulse" />
          <div className="h-4 bg-slate-200 rounded w-1/4 animate-pulse" />
          <div className="h-4 bg-slate-200 rounded w-1/4 animate-pulse" />
          <div className="h-4 bg-slate-200 rounded w-1/4 animate-pulse" />
        </div>
        <div className="divide-y divide-slate-100">
          {Array.from({ length: count || 4 }).map((_, i) => (
            <div key={i} className="p-4 flex gap-4 animate-pulse">
              <div className="h-4 bg-slate-100 rounded w-1/4" />
              <div className="h-4 bg-slate-100 rounded w-1/4" />
              <div className="h-4 bg-slate-100 rounded w-1/4" />
              <div className="h-4 bg-slate-100 rounded w-1/4" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div className={cn('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6', className)}>
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 animate-pulse"
          >
            <div className="flex justify-between items-center">
              <div className="w-24 h-4 bg-slate-200 rounded-md" />
              <div className="w-16 h-6 bg-slate-200 rounded-full" />
            </div>
            <div className="w-3/4 h-5 bg-slate-200 rounded-md" />
            <div className="space-y-2">
              <div className="w-full h-3.5 bg-slate-100 rounded-md" />
              <div className="w-5/6 h-3.5 bg-slate-100 rounded-md" />
            </div>
            <div className="pt-4 border-t border-slate-100 flex justify-between">
              <div className="w-28 h-3.5 bg-slate-100 rounded-md" />
              <div className="w-16 h-3.5 bg-slate-100 rounded-md" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Default lines
  return (
    <div className={cn('space-y-3 animate-pulse', className)}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="h-4 bg-slate-200 rounded-md w-full" />
      ))}
    </div>
  );
}
