import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { Button } from '../../components/ui/Button';
import { FaStreetView } from 'react-icons/fa';

export const VirtualTour = () => {
  return (
    <section className="py-24 bg-card border-b border-border">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-background rounded-3xl overflow-hidden border border-border shadow-large relative"
        >
          {/* Mock 360 viewer */}
          <div className="relative aspect-video w-full bg-secondary overflow-hidden group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&q=80" 
              alt="Campus 360" 
              className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
            />
            
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <div className="w-20 h-20 bg-primary/90 text-white rounded-full flex items-center justify-center backdrop-blur-md mb-6 shadow-xl border-2 border-white/20 group-hover:scale-110 transition-transform duration-300">
                <FaStreetView size={32} />
              </div>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">360° Virtual Tour</h2>
              <p className="text-white/80 text-lg max-w-lg mx-auto">
                Take an immersive walkthrough of our entire campus from the comfort of your home.
              </p>
            </div>
            
            {/* Drag to view overlay hint */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm flex items-center gap-2 border border-white/10">
              <span>Drag to look around</span>
            </div>
          </div>
          
          <div className="p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 bg-card">
            <div>
              <h3 className="text-2xl font-bold font-heading text-text-primary mb-2">Prefer an in-person experience?</h3>
              <p className="text-text-secondary">Schedule a guided tour with our admissions counselor.</p>
            </div>
            <Button variant="primary" size="lg">Book Campus Visit</Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
