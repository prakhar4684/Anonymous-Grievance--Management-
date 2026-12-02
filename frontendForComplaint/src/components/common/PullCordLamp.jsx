import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { cn } from '../../utils/polymorphic';

/**
 * Hanging Lamp with an Interactive Pull Thread/Cord
 * Pulling the string or clicking the lamp toggles the dark/light theme with spring animation and light beam.
 */
export default function PullCordLamp({ className }) {
  const { isDark, toggleTheme } = useTheme();
  const [isPulling, setIsPulling] = useState(false);

  const triggerPull = (e) => {
    e?.stopPropagation?.();
    if (isPulling) return;
    
    setIsPulling(true);

    // Toggle theme immediately
    toggleTheme();

    // Reset spring animation after bounce
    setTimeout(() => {
      setIsPulling(false);
    }, 350);
  };

  return (
    <div
      onClick={triggerPull}
      className={cn(
        'relative z-50 flex flex-col items-center select-none cursor-pointer group py-1 px-2 focus:outline-none',
        className
      )}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && triggerPull(e)}
      aria-label="Pull lamp cord to switch theme"
      title={isDark ? 'Pull cord for Light Mode' : 'Pull cord for Dark Mode'}
    >
      {/* Ceiling Mount Bracket */}
      <div className="w-7 h-1.5 bg-[#224248] dark:bg-[#44A1A4] rounded-t-sm shadow-xs transition-colors duration-300" />

      {/* Main Fixture Wire */}
      <div className="w-0.5 h-2.5 bg-[#325E6A] dark:bg-[#44A1A4]/60 transition-colors duration-300" />

      {/* Lamp Shade Container */}
      <div className="relative flex flex-col items-center">
        {/* Lamp Shade Cap */}
        <div className="w-4 h-1.5 bg-[#FF9A00] rounded-t-sm shadow-xs" />

        {/* Trapezoid Lamp Shade Body */}
        <div
          className={cn(
            'w-11 h-7 transition-all duration-300 relative rounded-b-lg shadow-md flex items-center justify-center overflow-hidden border-b-2 transform group-hover:scale-105',
            isDark
              ? 'bg-[#182e33] border-[#44A1A4] shadow-[0_0_15px_rgba(68,161,164,0.4)]'
              : 'bg-[#224248] border-[#FF9A00] shadow-[0_0_15px_rgba(255,154,0,0.4)]'
          )}
        >
          {/* Glowing Light Bulb inside Lamp */}
          <div
            className={cn(
              'w-5 h-5 rounded-full transition-all duration-500 transform',
              isDark
                ? 'bg-[#44A1A4] shadow-[0_0_12px_#44A1A4] scale-90 opacity-90'
                : 'bg-[#FF9A00] shadow-[0_0_18px_#FF9A00] scale-110 opacity-100 animate-pulse'
            )}
          />
        </div>

        {/* Ambient Warm Light Beam Glow Underneath */}
        <div
          className={cn(
            'pointer-events-none absolute -bottom-5 w-16 h-7 rounded-full blur-md transition-all duration-500',
            isDark ? 'bg-[#44A1A4]/25 opacity-70' : 'bg-[#FF9A00]/35 opacity-90'
          )}
        />
      </div>

      {/* Pull String & Handle Section */}
      <div className="flex flex-col items-center pt-0.5 pb-1">
        {/* Hanging Thread String (Stretches down on pull) */}
        <div
          className={cn(
            'w-[2px] bg-[#FF9A00] dark:bg-[#44A1A4] transition-all duration-300 origin-top shadow-xs',
            isPulling
              ? 'h-10 scale-y-125 bg-[#FF9A00]'
              : 'h-6 group-hover:h-8'
          )}
        />

        {/* Pull Handle / Bead (Bounces down with spring physics) */}
        <div
          className={cn(
            'w-3 h-4 rounded-full shadow-md transition-all duration-300 transform',
            isPulling
              ? 'translate-y-2.5 scale-90 bg-[#FF9A00] shadow-[0_0_10px_#FF9A00]'
              : 'bg-[#FF9A00] dark:bg-[#44A1A4] group-hover:scale-125 group-hover:translate-y-1 shadow-xs'
          )}
        />
      </div>

      {/* Floating Hover Badge */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#224248] text-white dark:bg-[#44A1A4] dark:text-[#091518] opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-elevated z-50">
        {isDark ? 'Pull for Light' : 'Pull for Dark'}
      </div>
    </div>
  );
}
