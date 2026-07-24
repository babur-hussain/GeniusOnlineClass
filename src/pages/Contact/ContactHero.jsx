import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { Button } from '../../components/ui/Button';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

export const ContactHero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-background">
      {/* Background Gradients & Animated Shapes */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background -z-20"></div>
      
      <motion.div 
        animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-l from-primary/10 to-transparent rounded-full blur-[80px] -z-10 translate-x-1/4"
      ></motion.div>
      <motion.div 
        animate={{ scale: [1, 1.2, 1], rotate: [0, -5, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-r from-accent/10 to-transparent rounded-full blur-[100px] -z-10 -translate-x-1/4"
      ></motion.div>

      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          <div className="inline-block py-1.5 px-4 rounded-full bg-card border border-border text-sm font-bold text-primary mb-6 shadow-soft">
            24/7 Support Available
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-text-primary leading-tight mb-6">
            Get In <span className="text-gradient">Touch</span>
          </h1>
          
          <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-10 max-w-2xl">
            We are here to help you achieve your academic goals. Reach out to our counsellors for any queries regarding admissions, courses, or fees.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto justify-center">
            <Button variant="primary" size="lg" className="w-full sm:w-auto shadow-lg shadow-primary/30 flex items-center justify-center gap-2">
              <FaPhoneAlt /> Call Now
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto flex items-center justify-center gap-2 text-green-600 border-green-600 hover:bg-green-50">
              <FaWhatsapp /> WhatsApp
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
