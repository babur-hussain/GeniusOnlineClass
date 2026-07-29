import React from 'react';
import { motion } from 'framer-motion';
import { FaLightbulb } from 'react-icons/fa';

export const SuggestionPills = ({ onSelect }) => {
  const suggestions = [
    "JEE Advanced 2026",
    "700+ in NEET",
    "How to crack IIT?",
    "Best Maths Teacher",
    "Scholarship Test"
  ];

  return (
    <div className="flex items-center overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-visible sm:flex-wrap sm:justify-center gap-2 sm:gap-3 mt-6 sm:mt-8 no-scrollbar w-full">
      <span className="font-medium mr-1 sm:mr-2 text-white/50 flex-shrink-0 text-sm flex items-center gap-1.5">
        <FaLightbulb size={12} className="text-yellow-400" />
        Try asking:
      </span>
      {suggestions.map((suggestion, i) => (
        <motion.button
          key={suggestion}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 + i * 0.1 }}
          onClick={() => onSelect(suggestion)}
          className="flex-shrink-0 px-4 py-2 rounded-full bg-[#111827]/80 border border-white/10 text-white/80 text-sm font-medium hover:bg-white/10 hover:text-white hover:border-white/20 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all duration-300"
        >
          {suggestion}
        </motion.button>
      ))}
    </div>
  );
};
