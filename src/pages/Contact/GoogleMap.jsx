import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { Button } from '../../components/ui/Button';

export const GoogleMap = () => {
  return (
    <section className="bg-background border-b border-border">
      {/* Containerless for full width or use Container for constrained width */}
      <div className="relative h-[400px] md:h-[500px] w-full bg-secondary overflow-hidden group">
        {/* Mock Map Image (Replace with iframe in production) */}
        <img 
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1600&q=80" 
          alt="Map Location" 
          className="w-full h-full object-cover opacity-80 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-700" 
        />
        
        <div className="absolute inset-0 bg-primary/5"></div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card p-6 md:p-8 rounded-2xl shadow-2xl border border-border text-center max-w-sm w-[90%]"
        >
          <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          </div>
          <h4 className="font-bold font-heading text-xl text-text-primary mb-2">Genius Head Office</h4>
          <p className="text-sm text-text-secondary mb-6">123 Education Hub, Sector 4, New Delhi</p>
          <Button variant="primary" className="w-full text-sm">Open in Google Maps</Button>
        </motion.div>
      </div>
    </section>
  );
};
