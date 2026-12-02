import React from 'react';
import Card from './Card';
import { cn } from '../../utils/polymorphic';

/**
 * StatCard component with custom palette:
 * #224248, #325E6A, #44A1A4, #FF9A00
 */
export default function StatCard({
  title,
  value,
  icon: Icon,
  variant = 'dark',
  subtitle,
  className,
}) {
  const variantStyles = {
    dark: {
      border: 'border-[#224248]/20',
      iconBg: 'bg-[#224248]/10 text-[#224248]',
      valueColor: 'text-[#224248]',
    },
    slate: {
      border: 'border-[#224248]/20',
      iconBg: 'bg-[#224248]/10 text-[#224248]',
      valueColor: 'text-[#224248]',
    },
    amber: {
      border: 'border-[#FF9A00]/30',
      iconBg: 'bg-[#FF9A00]/10 text-[#FF9A00]',
      valueColor: 'text-[#cc7a00]',
    },
    orange: {
      border: 'border-[#FF9A00]/30',
      iconBg: 'bg-[#FF9A00]/10 text-[#FF9A00]',
      valueColor: 'text-[#cc7a00]',
    },
    blue: {
      border: 'border-[#44A1A4]/30',
      iconBg: 'bg-[#44A1A4]/15 text-[#325E6A]',
      valueColor: 'text-[#224248]',
    },
    teal: {
      border: 'border-[#44A1A4]/30',
      iconBg: 'bg-[#44A1A4]/15 text-[#325E6A]',
      valueColor: 'text-[#224248]',
    },
    emerald: {
      border: 'border-emerald-200/80',
      iconBg: 'bg-emerald-50 text-emerald-600',
      valueColor: 'text-emerald-700',
    },
  };

  const style = variantStyles[variant] || variantStyles.dark;

  return (
    <Card
      padding="default"
      hoverEffect
      className={cn('relative overflow-hidden flex flex-col justify-between', style.border, className)}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {title}
          </p>
          <h3 className={cn('text-3xl font-extrabold tracking-tight mt-1.5', style.valueColor)}>
            {value !== undefined && value !== null ? value : '0'}
          </h3>
        </div>
        {Icon && (
          <div className={cn('p-3 rounded-xl flex items-center justify-center flex-shrink-0', style.iconBg)}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      {subtitle && (
        <p className="text-xs text-slate-500 mt-3 pt-3 border-t border-slate-100 flex items-center gap-1.5">
          {subtitle}
        </p>
      )}
    </Card>
  );
}
