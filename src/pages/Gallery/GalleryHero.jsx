import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { Button } from '../../components/ui/Button';

export const GalleryHero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-background">
      {/* Background Gradients & Glass Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5 -z-20"></div>
      
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -z-10 mix-blend-multiply"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] -z-10 mix-blend-multiply"></div>

      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          <div className="inline-block py-1.5 px-4 rounded-full bg-card border border-border text-sm font-bold text-primary mb-6 shadow-soft">
            Life At Genius
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-text-primary leading-tight mb-6">
            Explore Our <span className="text-gradient">Campus Life</span>
          </h1>
          
          <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-10 max-w-2xl">
            Discover our modern classrooms, state-of-the-art infrastructure, vibrant campus events, and unforgettable student experiences.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto justify-center">
            <Button variant="primary" size="lg" className="w-full sm:w-auto shadow-lg shadow-primary/30">
              View Gallery
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto bg-card hover:bg-background border-border">
              Book Campus Visit
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
