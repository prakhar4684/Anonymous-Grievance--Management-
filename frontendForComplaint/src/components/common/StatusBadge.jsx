import React from 'react';
import { getStatusDetails } from '../../utils/status';
import { cn } from '../../utils/polymorphic';

export default function StatusBadge({ status, size = 'md', className }) {
  const config = getStatusDetails(status);

  const sizeClasses = {
    sm: 'text-xs px-2.5 py-0.5 gap-1.5',
    md: 'text-xs px-3 py-1 gap-2 font-medium',
    lg: 'text-sm px-3.5 py-1.5 gap-2 font-medium',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border select-none transition-colors',
        config.bgClass,
        config.textClass,
        config.borderClass,
        sizeClasses[size] || sizeClasses.md,
        className
      )}
    >
      <span className={cn('w-2 h-2 rounded-full animate-pulse', config.dotClass)} />
      <span>{config.label}</span>
    </span>
  );
}
