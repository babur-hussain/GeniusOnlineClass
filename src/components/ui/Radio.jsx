import React, { forwardRef } from 'react';

export const Radio = forwardRef(({ className = '', label, error, ...props }, ref) => {
  return (
    <div className="flex items-center">
      <input
        type="radio"
        ref={ref}
        className={`w-4 h-4 text-primary bg-card border-border focus:ring-primary focus:ring-2 ${className}`}
        {...props}
      />
      {label && (
        <label className="ml-3 text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
    </div>
  );
});
Radio.displayName = 'Radio';
