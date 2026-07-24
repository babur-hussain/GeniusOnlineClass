import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { Button } from '../../components/ui/Button';

export const AdmissionsHero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-secondary">
      {/* Premium Dark Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary to-primary/20 -z-20"></div>
      
      {/* Animated Shapes */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[100px] -z-10"
      ></motion.div>
      <motion.div 
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] -z-10"
      ></motion.div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wNSkiLz48L3N2Zz4=')] opacity-30 -z-10"></div>

      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto flex flex-col items-center glass-effect p-8 md:p-16 rounded-3xl border border-white/10 shadow-2xl bg-white/5 backdrop-blur-xl"
        >
          <div className="inline-block py-1.5 px-4 rounded-full bg-accent/20 border border-accent/40 text-sm font-bold text-accent mb-6 shadow-soft">
            Admissions Open 2026-27
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-tight mb-6 drop-shadow-md">
            Secure Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-200">Child's Future</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl font-medium">
            Join the legacy of excellence with expert guidance, personalized learning, and a proven track record of top results.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto justify-center">
            <Button variant="accent" size="lg" className="w-full sm:w-auto shadow-xl shadow-accent/20 text-secondary">
              Apply Now
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-white/30 hover:bg-white/10 hover:border-white transition-colors">
              Book Free Demo
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
