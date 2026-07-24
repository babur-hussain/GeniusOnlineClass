import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatedUnderline } from '../ui/AnimatedUnderline';
import { motion } from 'framer-motion';

export const NavItem = ({ label, href, onMouseEnter, onMouseLeave, hasMegaMenu }) => {
  const location = useLocation();
  const isActive = location.pathname === href;

  return (
    <div 
      className="relative h-full flex items-center px-4"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <Link to={href} className="text-text-primary hover:text-primary transition-colors duration-200 font-medium text-sm flex items-center gap-1">
        <AnimatedUnderline active={isActive}>
          {label}
        </AnimatedUnderline>
        {hasMegaMenu && (
          <motion.svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 20 20" 
            fill="currentColor" 
            className="w-4 h-4 mt-0.5 opacity-70"
            initial={false}
            animate={{ rotate: 0 }}
          >
            <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
          </motion.svg>
        )}
      </Link>
    </div>
  );
};
