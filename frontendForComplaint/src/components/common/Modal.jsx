import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '../../utils/polymorphic';

export default function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-xl',
  showCloseButton = true,
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#081214]/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div
        className={cn(
          'relative bg-white dark:bg-[#122428] rounded-2xl shadow-elevated border border-slate-200 dark:border-[#325E6A]/40 w-full overflow-hidden z-10 transform transition-all text-slate-800 dark:text-[#d7eff1]',
          maxWidth
        )}
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        {(title || showCloseButton) && (
          <div className="flex items-start justify-between px-6 py-5 border-b border-slate-100 dark:border-[#325E6A]/30 bg-slate-50/50 dark:bg-[#0e1c20]">
            <div>
              {title && <h3 className="text-lg font-semibold text-[#224248] dark:text-[#d7eff1]">{title}</h3>}
              {subtitle && <p className="text-sm text-[#325E6A] dark:text-slate-400 mt-0.5">{subtitle}</p>}
            </div>
            {showCloseButton && (
              <button
                type="button"
                onClick={onClose}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#18343b] p-1.5 rounded-lg transition-colors -mr-1"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        )}

        {/* Modal Content */}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
