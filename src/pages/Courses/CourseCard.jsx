import React from 'react';
import { motion } from 'framer-motion';
import { FaClock, FaUsers, FaCalendarAlt, FaChalkboardTeacher } from 'react-icons/fa';
import { Button } from '../../components/ui/Button';

export const CourseCard = ({ course, onOpenModal }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className="bg-card rounded-2xl overflow-hidden border border-border hover:shadow-medium hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-secondary/5">
        <img 
          src={course.image || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"} 
          alt={course.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wider border border-border">
          {course.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h4 className="text-xl font-bold font-heading text-text-primary mb-2 line-clamp-2">{course.name}</h4>
        <p className="text-text-secondary text-sm mb-4 line-clamp-2">{course.description}</p>
        
        {/* Meta Grid */}
        <div className="grid grid-cols-2 gap-y-3 mb-6 flex-1">
          <div className="flex items-center gap-2 text-text-secondary text-xs font-medium">
            <FaClock className="text-primary/70 shrink-0" />
            <span className="truncate">{course.duration}</span>
          </div>
          <div className="flex items-center gap-2 text-text-secondary text-xs font-medium">
            <FaUsers className="text-primary/70 shrink-0" />
            <span className="truncate">{course.batchSize} Students</span>
          </div>
          <div className="flex items-center gap-2 text-text-secondary text-xs font-medium">
            <FaCalendarAlt className="text-primary/70 shrink-0" />
            <span className="truncate">Starts: {course.startDate}</span>
          </div>
          <div className="flex items-center gap-2 text-text-secondary text-xs font-medium">
            <FaChalkboardTeacher className="text-primary/70 shrink-0" />
            <span className="truncate">{course.facultyCount} Faculty</span>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-border flex items-center justify-between mt-auto gap-2">
          <div className="hidden sm:block">
            <span className="text-[10px] uppercase tracking-wider font-bold text-text-secondary block">Fee</span>
            <span className="font-bold text-sm lg:text-base text-text-primary">{course.fee}</span>
          </div>
          <div className="flex gap-2 w-full sm:w-auto justify-end">
            <Button variant="outline" size="sm" className="px-3 md:px-4 flex-1 sm:flex-none" onClick={() => onOpenModal(course)}>
              Details
            </Button>
            <Button variant="primary" size="sm" className="px-3 md:px-4 flex-1 sm:flex-none">
              Enroll
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
