import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';

export const NoticeHero = () => {
  return (
    <section className="pt-32 pb-16 bg-primary text-white text-center">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Notice Board</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">Important circulars, exam schedules, and official announcements.</p>
        </motion.div>
      </Container>
    </section>
  );
};
