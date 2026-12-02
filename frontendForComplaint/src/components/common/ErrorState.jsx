import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import Button from './Button';
import { cn } from '../../utils/polymorphic';

export default function ErrorState({
  title = 'Failed to load information',
  message = 'An unexpected error occurred while communicating with the server.',
  onRetry,
  className,
}) {
  return (
    <div
      className={cn(
        'bg-rose-50/50 rounded-2xl border border-rose-200 p-8 text-center flex flex-col items-center justify-center max-w-lg mx-auto shadow-2xs',
        className
      )}
    >
      <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mb-3.5">
        <AlertCircle className="w-6 h-6" />
      </div>
      <h4 className="text-base font-semibold text-rose-900 mb-1">
        {title}
      </h4>
      <p className="text-xs sm:text-sm text-rose-700 max-w-sm leading-relaxed mb-5">
        {message}
      </p>
      {onRetry && (
        <Button
          variant="outline"
          size="sm"
          onClick={onRetry}
          leftIcon={RefreshCw}
          className="bg-white border-rose-200 text-rose-800 hover:bg-rose-50"
        >
          Try Again
        </Button>
      )}
    </div>
  );
}
