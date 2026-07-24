import React from 'react';

export const Divider = ({ className = '', label }) => {
  return (
    <div className={`relative flex py-5 items-center ${className}`}>
      <div className="flex-grow border-t border-border"></div>
      {label && <span className="flex-shrink-0 mx-4 text-text-secondary text-sm">{label}</span>}
      <div className="flex-grow border-t border-border"></div>
    </div>
  );
};
