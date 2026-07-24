import React, { forwardRef } from 'react';

export const Checkbox = forwardRef(({ className = '', label, error, ...props }, ref) => {
  return (
    <div className="flex items-start">
      <div className="flex items-center h-5">
        <input
          type="checkbox"
          ref={ref}
          className={`w-4 h-4 text-primary bg-card border-border rounded focus:ring-primary focus:ring-2 ${className}`}
          {...props}
        />
      </div>
      {label && (
        <div className="ml-3 text-sm">
          <label className="font-medium text-text-primary">{label}</label>
          {error && <p className="mt-1 text-xs text-danger">{error}</p>}
        </div>
      )}
    </div>
  );
});
Checkbox.displayName = 'Checkbox';
