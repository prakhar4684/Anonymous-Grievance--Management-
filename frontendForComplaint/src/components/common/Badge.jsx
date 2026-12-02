import React from 'react';
import { cn } from '../../utils/polymorphic';

/**
 * Polymorphic Badge Component with custom palette:
 * #224248, #325E6A, #44A1A4, #FF9A00
 */
export default function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  dot = false,
  className,
  ...props
}) {
  const variants = {
    neutral: 'bg-slate-100 text-slate-700 border-slate-200',
    primary: 'bg-[#224248] text-white border-[#224248]',
    teal: 'bg-[#44A1A4]/15 text-[#224248] border-[#44A1A4]/30',
    medium: 'bg-[#325E6A]/15 text-[#224248] border-[#325E6A]/30',
    orange: 'bg-[#FF9A00]/15 text-[#b36b00] border-[#FF9A00]/30',
    amber: 'bg-[#FF9A00]/15 text-[#b36b00] border-[#FF9A00]/30',
    emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    rose: 'bg-rose-50 text-rose-800 border-rose-200',
  };

  const dotColors = {
    neutral: 'bg-slate-400',
    primary: 'bg-[#44A1A4]',
    teal: 'bg-[#44A1A4]',
    medium: 'bg-[#325E6A]',
    orange: 'bg-[#FF9A00]',
    amber: 'bg-[#FF9A00]',
    emerald: 'bg-emerald-500',
    rose: 'bg-rose-500',
  };

  const sizes = {
    sm: 'text-xs px-2 py-0.5 gap-1.5',
    md: 'text-xs px-2.5 py-1 gap-1.5 font-medium',
    lg: 'text-sm px-3 py-1.5 gap-2 font-medium',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border shadow-2xs select-none',
        variants[variant] || variants.neutral,
        sizes[size] || sizes.md,
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            'w-1.5 h-1.5 rounded-full flex-shrink-0',
            dotColors[variant] || 'bg-current'
          )}
        />
      )}
      {children}
    </span>
  );
}
