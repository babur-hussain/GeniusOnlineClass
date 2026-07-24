import React from 'react';
import { motion } from 'framer-motion';
import { animations } from '../../styles/animations';

export const Card = ({ children, className = '', variant = 'default', animate = true }) => {
  const baseStyles = 'rounded-xl overflow-hidden transition-all duration-300';
  
  const variants = {
    default: 'bg-card shadow-soft border border-border',
    glass: 'glass-effect',
    border: 'border-2 border-border bg-transparent',
    elevated: 'bg-card shadow-medium hover:shadow-large hover:-translate-y-1',
  };

  const Wrapper = animate ? motion.div : 'div';
  const animationProps = animate ? {
    variants: animations.fadeUp,
    whileHover: { y: -5 }
  } : {};

  return (
    <Wrapper className={`${baseStyles} ${variants[variant]} ${className}`} {...animationProps}>
      {children}
    </Wrapper>
  );
};

export const CardHeader = ({ children, className = '' }) => (
  <div className={`p-6 border-b border-border/50 ${className}`}>
    {children}
  </div>
);

export const CardBody = ({ children, className = '' }) => (
  <div className={`p-6 ${className}`}>
    {children}
  </div>
);

export const CardFooter = ({ children, className = '' }) => (
  <div className={`p-6 border-t border-border/50 bg-background/50 ${className}`}>
    {children}
  </div>
);
