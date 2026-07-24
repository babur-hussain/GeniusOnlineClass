import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { Button } from '../../components/ui/Button';

export const FacultyCTA = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent -z-20"></div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiNmZmZmZmYiLz48L3N2Zz4=')] -z-10"></div>

      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto glass-effect rounded-3xl p-10 md:p-16 border border-white/20 shadow-2xl bg-white/10 backdrop-blur-xl"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
            Learn From The <br className="hidden md:block" /> Best Teachers
          </h2>
          <p className="text-white/90 text-lg mb-10 max-w-xl mx-auto font-medium">
            Book a free demo class today and experience our premium teaching methodology firsthand.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="accent" size="lg" className="w-full sm:w-auto shadow-xl shadow-accent/20 text-secondary">
              Enroll Now
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-white/40 hover:bg-white/20 hover:border-white">
              Contact Us
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
