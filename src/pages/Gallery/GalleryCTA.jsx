import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { Button } from '../../components/ui/Button';

export const GalleryCTA = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-tl from-accent to-primary -z-20"></div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiNmZmZmZmYiLz48L3N2Zz4=')] opacity-20 -z-10"></div>

      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto p-10"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight drop-shadow-md">
            Experience Our Campus Yourself
          </h2>
          <p className="text-white/90 text-lg mb-10 max-w-xl mx-auto font-medium drop-shadow-sm">
            Pictures speak a thousand words, but feeling the energy of our campus is an experience of a lifetime.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="outline" size="lg" className="w-full sm:w-auto bg-white text-primary border-white hover:bg-transparent hover:text-white transition-colors shadow-xl">
              Book Campus Visit
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-white/40 hover:bg-white/20 hover:border-white">
              Admission Enquiry
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
