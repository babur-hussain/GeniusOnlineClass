import React from 'react';

export const AnimatedUnderline = ({ children, className = '', active = false }) => {
  return (
    <span className={`group relative inline-block ${className}`}>
      {children}
      <span
        className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ease-out 
        ${active ? 'w-full' : 'w-0 group-hover:w-full'}`}
      ></span>
    </span>
  );
};
