import React from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';
import { cn } from '../../utils/polymorphic';

const TOAST_VARIANTS = {
  success: {
    icon: CheckCircle2,
    bg: 'bg-emerald-900/90 border-emerald-700 text-emerald-100',
    iconColor: 'text-emerald-400',
  },
  error: {
    icon: AlertCircle,
    bg: 'bg-rose-900/90 border-rose-700 text-rose-100',
    iconColor: 'text-rose-400',
  },
  warning: {
    icon: AlertTriangle,
    bg: 'bg-amber-900/90 border-amber-700 text-amber-100',
    iconColor: 'text-amber-400',
  },
  info: {
    icon: Info,
    bg: 'bg-slate-900/90 border-slate-700 text-slate-100',
    iconColor: 'text-sky-400',
  },
};

export default function ToastContainer({ toasts, onDismiss }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-md w-full px-4 sm:px-0 pointer-events-none">
      {toasts.map((toast) => {
        const variant = TOAST_VARIANTS[toast.type] || TOAST_VARIANTS.info;
        const IconComponent = variant.icon;

        return (
          <div
            key={toast.id}
            role="alert"
            className={cn(
              'pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-elevated backdrop-blur-md transition-all duration-300 transform translate-y-0 animate-in fade-in slide-in-from-bottom-2',
              variant.bg
            )}
          >
            <IconComponent className={cn('w-5 h-5 flex-shrink-0 mt-0.5', variant.iconColor)} />
            <div className="flex-1 text-sm font-medium leading-snug">
              {toast.message}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="p-1 rounded-lg hover:bg-white/10 transition-colors -mr-1 -mt-1 text-slate-300 hover:text-white"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
