import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaBriefcase, FaMoneyBillWave } from 'react-icons/fa';
import { Button } from '../../components/ui/Button';

export const JobCard = ({ job, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-card border border-border rounded-2xl p-6 md:p-8 hover:border-primary/50 hover:shadow-large transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
    >
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2">
          <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {job.department}
          </span>
          <span className="text-text-secondary text-sm font-medium">{job.posted}</span>
        </div>
        
        <h3 className="text-2xl font-bold font-heading text-text-primary mb-4">{job.title}</h3>
        
        <div className="flex flex-wrap gap-4 text-sm text-text-secondary">
          <span className="flex items-center gap-2"><FaMapMarkerAlt className="text-primary"/> {job.location}</span>
          <span className="flex items-center gap-2"><FaBriefcase className="text-primary"/> {job.type} • {job.experience}</span>
          <span className="flex items-center gap-2"><FaMoneyBillWave className="text-primary"/> {job.salary}</span>
        </div>
      </div>
      
      <div className="shrink-0 flex gap-3">
        <Button variant="outline">View Details</Button>
        <Button variant="primary">Apply Now</Button>
      </div>
    </motion.div>
  );
};
