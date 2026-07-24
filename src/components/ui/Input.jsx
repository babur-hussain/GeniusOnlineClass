import React, { forwardRef } from 'react';

export const Input = forwardRef(({ className = '', error, label, ...props }, ref) => {
  return (
    <div className="w-full">
      {label && <label className="block text-sm font-medium text-text-primary mb-1.5">{label}</label>}
      <input
        ref={ref}
        className={`w-full px-4 py-2.5 rounded-lg border bg-card text-text-primary placeholder-text-secondary focus-ring transition-colors duration-200
          ${error ? 'border-danger focus:border-danger' : 'border-border focus:border-primary'}
          ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-danger">{error}</p>}
    </div>
  );
});
Input.displayName = 'Input';
