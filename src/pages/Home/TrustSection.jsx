import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading, Subtitle } from '../../components/ui/Section';

export const TrustSection = () => {
  const placeholders = [
    { name: "University 1", logo: "https://placehold.co/150x50/f8fafc/64748b?text=University" },
    { name: "School 1", logo: "https://placehold.co/150x50/f8fafc/64748b?text=School+Partner" },
    { name: "Media", logo: "https://placehold.co/150x50/f8fafc/64748b?text=Media+Coverage" },
    { name: "Tech", logo: "https://placehold.co/150x50/f8fafc/64748b?text=Tech+Partner" },
    { name: "Award", logo: "https://placehold.co/150x50/f8fafc/64748b?text=Excellence+Award" },
  ];

  return (
    <section className="py-16 bg-background overflow-hidden relative">
      <Container>
        <div className="flex flex-col items-center text-center mb-10">
          <SectionHeading className="text-2xl md:text-3xl mb-2">Trusted By Top Institutions</SectionHeading>
          <Subtitle className="mb-0 text-sm md:text-base">We are proud to partner with leading schools and universities.</Subtitle>
        </div>
        
        {/* Infinite auto-scroll carousel effect using Framer Motion */}
        <div className="relative w-full flex overflow-hidden group">
          {/* Fading edges */}
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>
          
          <motion.div 
            className="flex gap-16 items-center min-w-max"
            animate={{ x: [0, -1035] }} // Adjust based on content width
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          >
            {/* Double the array for seamless looping */}
            {[...placeholders, ...placeholders, ...placeholders].map((partner, index) => (
              <div key={index} className="w-32 md:w-40 h-16 relative grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100">
                <img 
                  src={partner.logo} 
                  alt={partner.name}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
