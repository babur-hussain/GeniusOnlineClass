import React from 'react';
import { motion } from 'framer-motion';
import { FaRegStickyNote, FaVideo, FaClipboardList, FaFilePdf, FaBullseye } from 'react-icons/fa';

const actions = [
  { icon: FaRegStickyNote, label: 'Notes', color: 'text-yellow-400' },
  { icon: FaVideo, label: 'Video Classes', color: 'text-red-400' },
  { icon: FaClipboardList, label: 'Mock Tests', color: 'text-purple-400' },
  { icon: FaBullseye, label: 'PYQs', color: 'text-blue-400' },
  { icon: FaFilePdf, label: 'PDFs', color: 'text-green-400' },
];

export const QuickActions = () => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-8 max-w-4xl mx-auto z-20 relative">
      {actions.map((action, idx) => (
        <motion.button
          key={action.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 + idx * 0.1 }}
          whileHover={{ y: -3, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-md shadow-lg transition-colors group cursor-pointer"
        >
          <action.icon className={`${action.color} group-hover:scale-110 transition-transform duration-300`} size={16} />
          <span className="text-white/90 text-sm font-medium tracking-wide">{action.label}</span>
        </motion.button>
      ))}
    </div>
  );
};
