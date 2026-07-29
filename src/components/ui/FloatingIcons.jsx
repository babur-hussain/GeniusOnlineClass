import React from 'react';
import { motion } from 'framer-motion';
import { FaBook, FaGraduationCap, FaAtom, FaCalculator, FaLightbulb } from 'react-icons/fa';

const icons = [
  { icon: FaBook, top: '20%', left: '10%', delay: 0 },
  { icon: FaGraduationCap, top: '15%', right: '15%', delay: 1 },
  { icon: FaAtom, top: '60%', left: '5%', delay: 2 },
  { icon: FaCalculator, bottom: '20%', right: '10%', delay: 0.5 },
  { icon: FaLightbulb, bottom: '15%', left: '20%', delay: 1.5 },
];

export const FloatingIcons = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {icons.map((item, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            delay: item.delay,
            ease: "easeInOut",
          }}
          className="absolute text-white/10"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            bottom: item.bottom,
          }}
        >
          <item.icon size={48} className="drop-shadow-lg" />
        </motion.div>
      ))}
    </div>
  );
};
