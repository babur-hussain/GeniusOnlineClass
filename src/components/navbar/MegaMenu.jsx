import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Container } from '../ui/Container';
import { Grid } from '../ui/Grid';
import { FaGraduationCap, FaTrophy } from 'react-icons/fa';

const academicCourses = [
  { name: 'Class 6', href: '/courses/class-6' },
  { name: 'Class 7', href: '/courses/class-7' },
  { name: 'Class 8', href: '/courses/class-8' },
  { name: 'Class 9', href: '/courses/class-9' },
  { name: 'Class 10', href: '/courses/class-10' },
  { name: 'Class 11 Science', href: '/courses/class-11-science' },
  { name: 'Class 11 Commerce', href: '/courses/class-11-commerce' },
  { name: 'Class 12 Science', href: '/courses/class-12-science' },
  { name: 'Class 12 Commerce', href: '/courses/class-12-commerce' },
];

const competitiveCourses = [
  { name: 'IIT JEE', href: '/courses/iit-jee' },
  { name: 'NEET', href: '/courses/neet' },
  { name: 'CUET', href: '/courses/cuet' },
  { name: 'Olympiad', href: '/courses/olympiad' },
  { name: 'NTSE', href: '/courses/ntse' },
  { name: 'Foundation', href: '/courses/foundation' },
];

export const MegaMenu = ({ isOpen, onMouseEnter, onMouseLeave }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 15 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="absolute top-full left-0 w-full bg-card/95 backdrop-blur-xl border-t border-border shadow-large origin-top z-50"
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        >
          <Container className="py-10">
            <Grid cols={2} gap={10}>
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                    <FaGraduationCap size={20} />
                  </div>
                  <h3 className="text-xl font-bold font-heading">Academic Courses</h3>
                </div>
                <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                  {academicCourses.map((course) => (
                    <Link
                      key={course.name}
                      to={course.href}
                      className="text-text-secondary hover:text-primary hover:bg-primary/5 px-3 py-2 rounded-md transition-all duration-200 block text-sm font-medium"
                    >
                      {course.name}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 bg-accent/10 rounded-lg text-accent">
                    <FaTrophy size={20} />
                  </div>
                  <h3 className="text-xl font-bold font-heading">Competitive Courses</h3>
                </div>
                <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                  {competitiveCourses.map((course) => (
                    <Link
                      key={course.name}
                      to={course.href}
                      className="text-text-secondary hover:text-primary hover:bg-primary/5 px-3 py-2 rounded-md transition-all duration-200 block text-sm font-medium"
                    >
                      {course.name}
                    </Link>
                  ))}
                </div>
              </div>
            </Grid>
          </Container>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
