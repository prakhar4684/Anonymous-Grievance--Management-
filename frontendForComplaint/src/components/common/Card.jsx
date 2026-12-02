import React from 'react';
import { cn } from '../../utils/polymorphic';

/**
 * Polymorphic Card Surface Component with Dark Mode support
 */
export default function Card({
  as: Component = 'div',
  children,
  className,
  hoverEffect = false,
  padding = 'default',
  ...props
}) {
  const paddings = {
    none: 'p-0',
    sm: 'p-4',
    default: 'p-5 sm:p-6',
    lg: 'p-6 sm:p-8',
  };

  return (
    <Component
      className={cn(
        'bg-white dark:bg-[#122428] rounded-2xl border border-slate-200/80 dark:border-[#325E6A]/30 shadow-subtle transition-all duration-300 text-slate-800 dark:text-[#d7eff1]',
        hoverEffect && 'hover:shadow-card hover:border-slate-300 dark:hover:border-[#44A1A4]/40',
        paddings[padding],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
