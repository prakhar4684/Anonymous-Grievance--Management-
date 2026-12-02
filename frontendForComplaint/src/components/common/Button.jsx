import React, { forwardRef } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/polymorphic';

/**
 * Polymorphic Button Component with custom theme:
 * #224248, #325E6A, #44A1A4, #FF9A00
 */
const Button = forwardRef(function Button(
  {
    as: Component = 'button',
    children,
    className,
    variant = 'primary',
    size = 'md',
    isLoading = false,
    disabled = false,
    leftIcon: LeftIcon,
    rightIcon: RightIcon,
    type = 'button',
    ...props
  },
  ref
) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const variants = {
    primary:
      'bg-[#224248] text-white hover:bg-[#325E6A] active:bg-[#1a3338] focus:ring-[#44A1A4] shadow-sm',
    accent:
      'bg-[#FF9A00] text-slate-950 font-bold hover:bg-[#e68a00] active:bg-[#cc7a00] focus:ring-[#FF9A00] shadow-sm',
    teal:
      'bg-[#44A1A4] text-white font-semibold hover:bg-[#325E6A] active:bg-[#224248] focus:ring-[#44A1A4] shadow-sm',
    secondary:
      'bg-slate-100 text-[#224248] hover:bg-[#d7eff1] hover:text-[#224248] active:bg-slate-300 focus:ring-[#44A1A4] border border-slate-200/80',
    outline:
      'bg-transparent text-[#224248] hover:bg-[#f0f8f9] active:bg-[#d7eff1] border border-[#224248]/30 focus:ring-[#44A1A4]',
    ghost:
      'bg-transparent text-[#325E6A] hover:bg-[#f0f8f9] hover:text-[#224248] active:bg-[#d7eff1] focus:ring-[#44A1A4]',
    danger:
      'bg-rose-600 text-white hover:bg-rose-700 active:bg-rose-800 focus:ring-rose-500 shadow-sm',
    success:
      'bg-emerald-600 text-white hover:bg-emerald-700 active:bg-emerald-800 focus:ring-emerald-500 shadow-sm',
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2.5 gap-2',
    lg: 'text-base px-5 py-3 gap-2.5',
  };

  const isButtonElement = Component === 'button';
  const elementProps = isButtonElement ? { type, disabled: disabled || isLoading } : {};

  return (
    <Component
      ref={ref}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...elementProps}
      {...props}
    >
      {isLoading && <Loader2 className="w-4 h-4 animate-spin text-current" />}
      {!isLoading && LeftIcon && <LeftIcon className="w-4 h-4 text-current" />}
      <span>{children}</span>
      {!isLoading && RightIcon && <RightIcon className="w-4 h-4 text-current" />}
    </Component>
  );
});

export default Button;
