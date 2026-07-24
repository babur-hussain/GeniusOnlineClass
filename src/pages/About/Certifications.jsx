import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';

export const Certifications = () => {
  const logos = [
    { name: "ISO 9001", src: "https://placehold.co/200x80/f8fafc/64748b?text=ISO+Certified" },
    { name: "Govt Recognized", src: "https://placehold.co/200x80/f8fafc/64748b?text=Govt+Recognized" },
    { name: "EdTech Excellence", src: "https://placehold.co/200x80/f8fafc/64748b?text=EdTech+Excellence" },
    { name: "Quality Assurance", src: "https://placehold.co/200x80/f8fafc/64748b?text=Quality+Assurance" },
  ];

  return (
    <section className="py-16 bg-card border-y border-border">
      <Container>
        <div className="text-center mb-10">
          <h3 className="text-sm font-bold uppercase tracking-widest text-text-secondary">Accreditations & Certifications</h3>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {logos.map((logo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="w-32 md:w-48 h-12 md:h-16 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            >
              <img 
                src={logo.src} 
                alt={logo.name} 
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
