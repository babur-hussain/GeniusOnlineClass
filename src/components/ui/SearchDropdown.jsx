import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaHistory, FaChartLine } from 'react-icons/fa';

const suggestions = [
  { id: 1, text: 'JEE Advanced syllabus 2026', type: 'trending' },
  { id: 2, text: 'How to crack NEET in first attempt', type: 'trending' },
  { id: 3, text: 'Class 10 Maths important chapters', type: 'search' },
  { id: 4, text: 'Organic chemistry basics', type: 'history' },
  { id: 5, text: 'Genius scholarship test details', type: 'search' },
];

export const SearchDropdown = ({ isOpen, query, onSelect }) => {
  if (!isOpen) return null;

  // Filter based on query if it exists
  const filtered = query 
    ? suggestions.filter(s => s.text.toLowerCase().includes(query.toLowerCase()))
    : suggestions;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="absolute top-full left-0 right-0 mt-2 bg-[#0B1120]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-black/50 overflow-hidden z-50"
      >
        <div className="p-2">
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <button
                key={item.id}
                onClick={() => onSelect(item.text)}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors text-left group"
              >
                <div className="text-white/40 group-hover:text-blue-400 transition-colors">
                  {item.type === 'history' && <FaHistory size={14} />}
                  {item.type === 'search' && <FaSearch size={14} />}
                  {item.type === 'trending' && <FaChartLine size={14} />}
                </div>
                <span className="flex-1 text-white/80 group-hover:text-white text-sm sm:text-base font-medium truncate">
                  {item.text}
                </span>
                {item.type === 'trending' && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">
                    Trending
                  </span>
                )}
              </button>
            ))
          ) : (
            <div className="px-4 py-8 text-center text-white/50 text-sm">
              Press Enter to search for "{query}"
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
