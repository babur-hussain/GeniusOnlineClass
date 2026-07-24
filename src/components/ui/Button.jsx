import React from 'react';
import { motion } from 'framer-motion';
import { animations } from '../../styles/animations';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  isDisabled = false,
  className = '',
  onClick,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus-ring relative overflow-hidden';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90 shadow-soft',
    secondary: 'bg-secondary text-white hover:bg-secondary/90 shadow-soft',
    outline: 'border-2 border-border bg-transparent text-text-primary hover:bg-background',
    ghost: 'bg-transparent text-text-secondary hover:bg-background hover:text-text-primary',
    gradient: 'bg-gradient-to-r from-primary to-accent text-white shadow-soft hover:shadow-medium',
    success: 'bg-success text-white hover:bg-success/90 shadow-soft',
    danger: 'bg-danger text-white hover:bg-danger/90 shadow-soft',
  };

  const sizes = {
    sm: 'text-sm px-4 py-2',
    md: 'text-base px-6 py-3',
    lg: 'text-lg px-8 py-4',
  };

  const disabledStyles = isDisabled || isLoading ? 'opacity-50 cursor-not-allowed pointer-events-none' : '';

  return (
    <motion.button
      variants={animations.hoverScale}
      whileHover={isDisabled ? {} : "whileHover"}
      whileTap={isDisabled ? {} : "whileTap"}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${disabledStyles} ${className}`}
      disabled={isDisabled || isLoading}
      onClick={onClick}
      {...props}
    >
      {isLoading ? (
        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      ) : null}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
};
