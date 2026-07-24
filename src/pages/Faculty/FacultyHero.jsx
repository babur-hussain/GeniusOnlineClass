import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { Button } from '../../components/ui/Button';

export const FacultyHero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-background">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background -z-20"></div>
      
      {/* Animated Shapes */}
      <motion.div 
        animate={{ scale: [1, 1.05, 1], rotate: [0, 5, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 right-0 w-[600px] h-[600px] bg-gradient-to-l from-primary/10 to-transparent rounded-full blur-[80px] -z-10 translate-x-1/4"
      ></motion.div>
      <motion.div 
        animate={{ scale: [1, 1.1, 1], rotate: [0, -5, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-r from-accent/10 to-transparent rounded-full blur-[80px] -z-10 -translate-x-1/4"
      ></motion.div>

      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          <div className="inline-block py-1.5 px-4 rounded-full bg-card border border-border text-sm font-bold text-primary mb-6 shadow-soft">
            India's Most Trusted Educators
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-text-primary leading-tight mb-6">
            Meet Our <span className="text-gradient">Expert Faculty</span>
          </h1>
          
          <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-10 max-w-2xl">
            Learn from highly experienced educators, IITians, and doctors who are passionately dedicated to shaping your academic success.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto justify-center">
            <Button variant="primary" size="lg" className="w-full sm:w-auto shadow-lg shadow-primary/30">
              Meet The Team
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto bg-card hover:bg-background">
              Book Free Demo
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
