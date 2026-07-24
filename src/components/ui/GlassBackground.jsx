import React from 'react';

export const GlassBackground = ({ children, className = '' }) => {
  return (
    <div className={`relative min-h-screen bg-gradient-to-br from-primary/10 to-accent/10 ${className}`}>
      <div className="absolute inset-0 backdrop-blur-3xl bg-background/40"></div>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};
