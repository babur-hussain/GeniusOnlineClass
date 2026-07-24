import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaStar, FaBriefcase, FaLanguage } from 'react-icons/fa';
import { Button } from '../../components/ui/Button';

export const FacultyCard = ({ faculty, onOpenModal }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className="bg-card rounded-2xl overflow-hidden border border-border hover:shadow-large hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full"
    >
      <div className="relative h-64 overflow-hidden bg-secondary/5">
        <img 
          src={faculty.image} 
          alt={faculty.name} 
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-accent flex items-center gap-1 shadow-sm">
          <FaStar /> {faculty.rating}
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-card to-transparent pointer-events-none"></div>
      </div>

      <div className="p-6 flex flex-col flex-1 -mt-8 relative z-10">
        <div className="inline-block px-3 py-1 bg-primary text-white text-xs font-bold rounded-full w-max mb-3 shadow-md border-2 border-card">
          {faculty.subject}
        </div>
        
        <h4 className="text-xl font-bold font-heading text-text-primary mb-1">{faculty.name}</h4>
        <p className="text-primary font-medium text-sm mb-4">{faculty.qualification}</p>
        
        <div className="grid grid-cols-2 gap-y-3 gap-x-2 mb-6 flex-1">
          <div className="flex items-start gap-2 text-text-secondary text-xs">
            <FaBriefcase className="text-primary/70 shrink-0 mt-0.5" />
            <span className="line-clamp-2">{faculty.experience}</span>
          </div>
          <div className="flex items-start gap-2 text-text-secondary text-xs">
            <FaLanguage className="text-primary/70 shrink-0 mt-0.5" />
            <span className="line-clamp-2">{faculty.languages.join(', ')}</span>
          </div>
        </div>

        <div className="flex gap-2 mt-auto pt-4 border-t border-border">
          <Button variant="outline" size="sm" className="flex-1" onClick={() => onOpenModal(faculty)}>
            View Profile
          </Button>
          <Button variant="primary" size="sm" className="flex-1">
            Book Demo
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
