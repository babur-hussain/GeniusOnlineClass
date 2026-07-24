import React from 'react';

export const GradientBackground = ({ children, className = '' }) => {
  return (
    <div className={`relative bg-gradient-to-br from-background via-background to-primary/5 ${className}`}>
      {children}
    </div>
  );
};
