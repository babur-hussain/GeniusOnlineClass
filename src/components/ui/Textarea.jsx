import React, { forwardRef } from 'react';

export const Textarea = forwardRef(({ className = '', error, label, rows = 4, ...props }, ref) => {
  return (
    <div className="w-full">
      {label && <label className="block text-sm font-medium text-text-primary mb-1.5">{label}</label>}
      <textarea
        ref={ref}
        rows={rows}
        className={`w-full px-4 py-2.5 rounded-lg border bg-card text-text-primary placeholder-text-secondary focus-ring transition-colors duration-200 resize-y
          ${error ? 'border-danger focus:border-danger' : 'border-border focus:border-primary'}
          ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-danger">{error}</p>}
    </div>
  );
});
Textarea.displayName = 'Textarea';
