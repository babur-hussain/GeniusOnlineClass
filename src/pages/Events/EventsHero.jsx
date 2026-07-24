import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';

export const EventsHero = () => {
  return (
    <section className="pt-32 pb-16 bg-card border-b border-border text-center">
      <Container>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block py-1 px-3 rounded bg-accent/20 text-accent font-bold text-xs uppercase tracking-wider mb-4">
            Campus Life
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-text-primary">Events & Seminars</h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Participate in our career seminars, scholarship drives, and cultural festivals.
          </p>
        </motion.div>
      </Container>
    </section>
  );
};
