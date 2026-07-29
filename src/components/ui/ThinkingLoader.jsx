import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const ThinkingLoader = ({ isVisible }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="w-full mt-6 flex justify-center overflow-hidden"
        >
          <div className="flex items-center gap-4 bg-[#111827]/80 backdrop-blur-md border border-white/10 rounded-full px-6 py-3 shadow-[0_0_20px_rgba(59,130,246,0.1)]">
            <span className="text-white/80 font-medium text-sm sm:text-base bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
              Genius is thinking
            </span>
            <div className="flex items-center gap-1.5">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -6, 0], opacity: [0.3, 1, 0.3] }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    delay: i * 0.15,
                    ease: "easeInOut"
                  }}
                  className="w-1.5 h-1.5 bg-blue-400 rounded-full"
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
