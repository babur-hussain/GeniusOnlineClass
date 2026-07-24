import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaGraduationCap, FaBriefcase, FaLanguage, FaTrophy, FaCertificate } from 'react-icons/fa';

export const FacultyModal = ({ isOpen, onClose, faculty }) => {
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

  if (!faculty) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-secondary/80 backdrop-blur-sm z-[100]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl max-h-[90vh] overflow-y-auto z-[101] p-4"
            role="dialog"
          >
            <div className="bg-card rounded-3xl shadow-floating overflow-hidden flex flex-col md:flex-row relative">
              
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-2 bg-background/50 hover:bg-background/80 backdrop-blur-md rounded-full text-text-primary transition-colors border border-border shadow-sm"
              >
                <FaTimes size={16} />
              </button>

              {/* Left sidebar - Profile Image & Core Details */}
              <div className="w-full md:w-1/3 bg-background border-r border-border p-6 md:p-8 flex flex-col items-center text-center">
                <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-card shadow-md mb-6">
                  <img src={faculty.image} alt={faculty.name} className="w-full h-full object-cover object-top" />
                </div>
                <h3 className="text-2xl font-bold font-heading text-text-primary mb-1">{faculty.name}</h3>
                <p className="text-primary font-bold mb-4">{faculty.subject}</p>
                
                <div className="w-full space-y-4 text-left mt-4 border-t border-border pt-6">
                  <div className="flex items-start gap-3">
                    <FaGraduationCap className="text-accent shrink-0 mt-1" />
                    <div>
                      <span className="text-xs text-text-secondary block uppercase tracking-wider">Qualification</span>
                      <span className="text-sm font-semibold text-text-primary">{faculty.qualification}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FaBriefcase className="text-accent shrink-0 mt-1" />
                    <div>
                      <span className="text-xs text-text-secondary block uppercase tracking-wider">Experience</span>
                      <span className="text-sm font-semibold text-text-primary">{faculty.experience}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FaLanguage className="text-accent shrink-0 mt-1" />
                    <div>
                      <span className="text-xs text-text-secondary block uppercase tracking-wider">Languages</span>
                      <span className="text-sm font-semibold text-text-primary">{faculty.languages.join(', ')}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right content - Bio & Achievements */}
              <div className="w-full md:w-2/3 p-6 md:p-10 flex flex-col gap-8">
                <div>
                  <h4 className="text-lg font-bold font-heading text-text-primary mb-3">About</h4>
                  <p className="text-text-secondary leading-relaxed text-sm md:text-base">
                    {faculty.bio || "A dedicated educator with a passion for simplifying complex concepts. Committed to creating an engaging learning environment where students feel encouraged to ask questions and explore beyond the syllabus."}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="bg-background rounded-xl p-5 border border-border shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <FaTrophy className="text-primary" />
                      <h5 className="font-bold text-text-primary">Key Achievements</h5>
                    </div>
                    <ul className="space-y-2 text-sm text-text-secondary list-disc list-inside">
                      {faculty.achievements?.map((ach, i) => <li key={i}>{ach}</li>) || (
                        <>
                          <li>Mentored 100+ Top Rankers</li>
                          <li>Published research in International Journals</li>
                          <li>Best Faculty Award 2023</li>
                        </>
                      )}
                    </ul>
                  </div>

                  <div className="bg-background rounded-xl p-5 border border-border shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <FaCertificate className="text-primary" />
                      <h5 className="font-bold text-text-primary">Specializations</h5>
                    </div>
                    <ul className="space-y-2 text-sm text-text-secondary list-disc list-inside">
                      {faculty.specialization?.map((spec, i) => <li key={i}>{spec}</li>) || (
                        <>
                          <li>Advanced Problem Solving</li>
                          <li>Exam Strategy & Time Management</li>
                          <li>Conceptual Foundation Building</li>
                        </>
                      )}
                    </ul>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
