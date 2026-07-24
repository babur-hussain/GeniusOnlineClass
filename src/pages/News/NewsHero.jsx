import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';

export const NewsHero = () => {
  return (
    <section className="pt-32 pb-16 bg-secondary text-white text-center">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Latest Institute News</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">Stay updated with the latest announcements, media coverage, and updates from Genius Online Classes.</p>
        </motion.div>
      </Container>
    </section>
  );
};
