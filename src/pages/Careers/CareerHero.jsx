import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { Button } from '../../components/ui/Button';

export const CareerHero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-secondary">
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary to-primary/20 -z-20"></div>
      
      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto flex flex-col items-center glass-effect p-8 md:p-16 rounded-3xl border border-white/10 shadow-2xl bg-white/5 backdrop-blur-xl"
        >
          <div className="inline-block py-1.5 px-4 rounded-full bg-accent/20 border border-accent/40 text-sm font-bold text-accent mb-6 shadow-soft">
            We Are Hiring
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-tight mb-6 drop-shadow-md">
            Build Your Career With <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-200">Genius</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl font-medium">
            Join a passionate team of educators, technologists, and visionaries dedicated to transforming the landscape of education.
          </p>
          
          <div className="flex gap-4">
            <Button variant="accent" size="lg" className="shadow-xl shadow-accent/20 text-secondary">
              View Openings
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
