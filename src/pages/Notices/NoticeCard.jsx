import React from 'react';
import { motion } from 'framer-motion';
import { FaFilePdf, FaThumbtack, FaRegCalendarAlt } from 'react-icons/fa';
import { Button } from '../../components/ui/Button';

export const NoticeCard = ({ notice, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`bg-card border ${notice.isPinned ? 'border-accent' : 'border-border'} rounded-2xl p-6 hover:shadow-medium transition-shadow relative overflow-hidden group`}
    >
      {notice.isPinned && (
        <div className="absolute top-0 right-0 w-12 h-12 bg-accent/10 flex items-center justify-center rounded-bl-2xl text-accent">
          <FaThumbtack />
        </div>
      )}

      <div className="flex items-center gap-3 text-sm text-text-secondary mb-3">
        <span className="flex items-center gap-1 bg-secondary/5 px-2 py-1 rounded text-primary font-semibold">
          {notice.category}
        </span>
        <span className="flex items-center gap-1"><FaRegCalendarAlt /> {notice.date}</span>
      </div>

      <h3 className="text-lg font-bold font-heading text-text-primary mb-3 pr-8 group-hover:text-primary transition-colors">
        {notice.title}
      </h3>
      
      <p className="text-text-secondary text-sm mb-6 line-clamp-2">
        {notice.desc}
      </p>

      <div className="flex items-center gap-4 border-t border-border pt-4">
        <Button variant="outline" size="sm" className="flex items-center gap-2 text-xs">
          <FaFilePdf className="text-red-500" /> Download PDF
        </Button>
      </div>
    </motion.div>
  );
};
