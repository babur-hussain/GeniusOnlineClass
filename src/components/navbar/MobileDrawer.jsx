import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { FaTimes, FaAngleDown } from 'react-icons/fa';
import { Button } from '../ui/Button';

const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Courses', href: '/courses', hasMegaMenu: true },
  { label: 'Results', href: '/results' },
  { label: 'Faculties', href: '/faculties' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Contact', href: '/contact' },
];

export const MobileDrawer = ({ isOpen, onClose }) => {
  const location = useLocation();
  const [coursesOpen, setCoursesOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
      window.addEventListener('keydown', handleEsc);
      return () => {
        document.body.style.overflow = 'auto';
        window.removeEventListener('keydown', handleEsc);
      };
    }
  }, [isOpen, onClose]);

  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-secondary/80 backdrop-blur-sm z-[100]"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
            className="fixed top-0 right-0 h-full w-full max-w-sm bg-card shadow-floating z-[101] overflow-y-auto flex flex-col"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between p-6 border-b border-border">
              <span className="font-heading font-bold text-xl text-primary">Genius</span>
              <button
                onClick={onClose}
                className="p-2 text-text-secondary hover:text-primary transition-colors focus-ring rounded-lg"
                aria-label="Close menu"
              >
                <FaTimes size={24} />
              </button>
            </div>

            <nav className="flex-1 px-6 py-8 flex flex-col gap-2">
              {links.map((link) => (
                <div key={link.label}>
                  {link.hasMegaMenu ? (
                    <div>
                      <button
                        onClick={() => setCoursesOpen(!coursesOpen)}
                        className="w-full flex items-center justify-between py-3 text-lg font-medium text-text-primary hover:text-primary transition-colors focus:outline-none"
                      >
                        {link.label}
                        <motion.div animate={{ rotate: coursesOpen ? 180 : 0 }}>
                          <FaAngleDown />
                        </motion.div>
                      </button>
                      <AnimatePresence>
                        {coursesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden bg-background rounded-lg mt-2"
                          >
                            <div className="p-4 flex flex-col gap-3">
                              <p className="text-sm font-bold text-primary mb-1">Academic Courses</p>
                              {['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11 Science', 'Class 11 Commerce', 'Class 12 Science', 'Class 12 Commerce'].map(c => (
                                <Link key={c} to={`/courses/${c.toLowerCase().replace(/ /g, '-')}`} className="text-sm text-text-secondary hover:text-primary block ml-2 py-1">{c}</Link>
                              ))}
                              <div className="h-px bg-border my-2"></div>
                              <p className="text-sm font-bold text-accent mb-1">Competitive Courses</p>
                              {['IIT JEE', 'NEET', 'CUET', 'Olympiad', 'NTSE', 'Foundation'].map(c => (
                                <Link key={c} to={`/courses/${c.toLowerCase().replace(/ /g, '-')}`} className="text-sm text-text-secondary hover:text-primary block ml-2 py-1">{c}</Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      to={link.href}
                      className="block py-3 text-lg font-medium text-text-primary hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            <div className="p-6 border-t border-border flex flex-col gap-4">
              <Button variant="outline" className="w-full justify-center">
                Call Now
              </Button>
              <Button variant="gradient" className="w-full justify-center">
                Admission
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
