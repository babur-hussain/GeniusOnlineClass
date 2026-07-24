import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaCheckCircle } from 'react-icons/fa';
import { Button } from '../../components/ui/Button';

export const CourseModal = ({ isOpen, onClose, course }) => {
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

  if (!course) return null;

  const highlights = ["Study Material", "Assignments", "Weekly Tests", "Mock Exams", "Parent Reports"];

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
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl max-h-[90vh] overflow-y-auto z-[101] p-4"
            role="dialog"
          >
            <div className="bg-card rounded-3xl shadow-floating overflow-hidden flex flex-col">
              {/* Banner */}
              <div className="relative h-48 sm:h-64 bg-primary overflow-hidden">
                <img 
                  src={course.image || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3"} 
                  alt={course.name} 
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 to-transparent"></div>
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 bg-background/20 hover:bg-background/40 backdrop-blur-md rounded-full text-white transition-colors"
                >
                  <FaTimes size={20} />
                </button>
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="inline-block px-3 py-1 bg-accent rounded-full text-xs font-bold text-white uppercase tracking-wider mb-3">
                    {course.category}
                  </span>
                  <h2 className="text-3xl font-heading font-bold text-white">{course.name}</h2>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8 flex flex-col gap-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Main Details */}
                  <div className="col-span-1 md:col-span-2 space-y-6">
                    <div>
                      <h4 className="text-xl font-bold font-heading mb-3">Course Overview</h4>
                      <p className="text-text-secondary leading-relaxed">{course.description}</p>
                      <p className="text-text-secondary leading-relaxed mt-2">
                        This comprehensive program is designed to provide complete conceptual clarity and rigorous practice, ensuring students are well-prepared for their ultimate academic goals.
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xl font-bold font-heading mb-3">Key Highlights</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {highlights.map((highlight, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <FaCheckCircle className="text-success shrink-0" />
                            <span className="text-sm font-medium text-text-primary">{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Sidebar Sidebar */}
                  <div className="bg-background rounded-2xl p-6 border border-border h-max flex flex-col gap-4">
                    <div>
                      <span className="text-xs text-text-secondary uppercase tracking-wider">Duration</span>
                      <p className="font-bold text-text-primary">{course.duration}</p>
                    </div>
                    <hr className="border-border" />
                    <div>
                      <span className="text-xs text-text-secondary uppercase tracking-wider">Subjects</span>
                      <p className="font-bold text-text-primary">Physics, Chemistry, Maths/Bio</p>
                    </div>
                    <hr className="border-border" />
                    <div>
                      <span className="text-xs text-text-secondary uppercase tracking-wider">Schedule</span>
                      <p className="font-bold text-text-primary">6 Days/Week (4 Hrs/Day)</p>
                    </div>
                    <hr className="border-border" />
                    <div>
                      <span className="text-xs text-text-secondary uppercase tracking-wider">Total Fee</span>
                      <p className="font-bold text-2xl text-primary">{course.fee}</p>
                    </div>
                    
                    <Button variant="primary" className="w-full mt-2">Enroll Now</Button>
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
