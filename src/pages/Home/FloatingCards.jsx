import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaStar, FaUserGraduate, FaCheckCircle } from 'react-icons/fa';

export const FloatingCards = () => {
  const cards = [
    { icon: FaTrophy, text: "Top Rankers", delay: 0, position: "-left-12 top-20", color: "text-accent" },
    { icon: FaUserGraduate, text: "1000+ Students", delay: 1, position: "-right-8 top-40", color: "text-primary" },
    { icon: FaStar, text: "Best Faculty", delay: 2, position: "-left-4 bottom-32", color: "text-success" },
    { icon: FaCheckCircle, text: "95% Success", delay: 3, position: "right-4 bottom-20", color: "text-danger" }
  ];

  return (
    <>
      {cards.map((card, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, y: [0, -15, 0] }}
          transition={{
            opacity: { duration: 0.5, delay: card.delay * 0.2 },
            scale: { duration: 0.5, delay: card.delay * 0.2 },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: card.delay }
          }}
          className={`absolute ${card.position} z-20 glass-effect rounded-xl p-3 flex items-center gap-3 shadow-floating border border-border/40 backdrop-blur-md bg-card/80`}
        >
          <div className={`p-2 bg-background rounded-lg ${card.color}`}>
            <card.icon size={20} />
          </div>
          <span className="font-semibold text-sm text-text-primary whitespace-nowrap">{card.text}</span>
        </motion.div>
      ))}
    </>
  );
};
