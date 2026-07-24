import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaTimes } from 'react-icons/fa';

export const SearchModal = ({ isOpen, onClose }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 100);
      const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
      window.addEventListener('keydown', handleEsc);
      return () => {
        document.body.style.overflow = 'auto';
        window.removeEventListener('keydown', handleEsc);
      };
    }
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-secondary/80 backdrop-blur-md z-[100]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 z-[101]"
            role="dialog"
          >
            <div className="bg-card rounded-2xl shadow-floating overflow-hidden">
              <div className="flex items-center px-6 py-4 border-b border-border">
                <FaSearch className="text-text-secondary text-xl mr-4" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search courses, faculties, or results..."
                  className="flex-1 bg-transparent border-none outline-none text-lg text-text-primary placeholder-text-secondary"
                />
                <button
                  onClick={onClose}
                  className="p-2 text-text-secondary hover:bg-background rounded-lg transition-colors ml-4 focus-ring"
                >
                  <FaTimes />
                </button>
              </div>
              <div className="p-6">
                <h4 className="text-sm font-semibold text-text-secondary mb-4 uppercase tracking-wider">Popular Searches</h4>
                <div className="flex flex-wrap gap-2">
                  {['IIT JEE preparation', 'Class 10 Syllabus', 'NEET Batch 2025', 'Hostel Facility'].map((term) => (
                    <button key={term} className="px-4 py-2 bg-background hover:bg-primary/10 hover:text-primary text-text-primary rounded-full text-sm transition-colors duration-200">
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
