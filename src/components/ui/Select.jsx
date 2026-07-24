import React, { forwardRef } from 'react';

export const Select = forwardRef(({ className = '', error, label, options = [], ...props }, ref) => {
  return (
    <div className="w-full">
      {label && <label className="block text-sm font-medium text-text-primary mb-1.5">{label}</label>}
      <select
        ref={ref}
        className={`w-full px-4 py-2.5 rounded-lg border bg-card text-text-primary focus-ring transition-colors duration-200 appearance-none
          ${error ? 'border-danger focus:border-danger' : 'border-border focus:border-primary'}
          ${className}`}
        {...props}
      >
        <option value="" disabled hidden>Select an option</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-sm text-danger">{error}</p>}
    </div>
  );
});
Select.displayName = 'Select';
