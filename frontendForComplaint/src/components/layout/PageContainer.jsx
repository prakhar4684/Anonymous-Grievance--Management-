import React from 'react';
import { cn } from '../../utils/polymorphic';

export default function PageContainer({
  children,
  title,
  subtitle,
  badge,
  actions,
  className,
  maxWidth = 'max-w-7xl',
}) {
  return (
    <main className={cn('flex-1 py-8 px-4 sm:px-6 lg:px-8', className)}>
      <div className={cn('mx-auto', maxWidth)}>
        {(title || actions || badge) && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              {badge && <div className="mb-2">{badge}</div>}
              {title && (
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="text-sm sm:text-base text-slate-500 mt-1 max-w-2xl">
                  {subtitle}
                </p>
              )}
            </div>
            {actions && <div className="flex items-center gap-3 flex-wrap">{actions}</div>}
          </div>
        )}

        {children}
      </div>
    </main>
  );
}
