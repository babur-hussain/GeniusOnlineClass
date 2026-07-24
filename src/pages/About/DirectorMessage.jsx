import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { FaQuoteLeft } from 'react-icons/fa';

export const DirectorMessage = () => {
  return (
    <section className="py-24 bg-card border-y border-border">
      <Container>
        <div className="bg-background rounded-3xl overflow-hidden border border-border shadow-large flex flex-col lg:flex-row">
          
          {/* Left: Photo */}
          <div className="w-full lg:w-2/5 relative min-h-[400px]">
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Director" 
              className="absolute inset-0 w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-secondary/20 to-transparent"></div>
          </div>

          {/* Right: Message */}
          <div className="w-full lg:w-3/5 p-8 md:p-16 relative flex flex-col justify-center">
            <FaQuoteLeft className="absolute top-10 left-10 text-primary/10 text-6xl md:text-8xl -z-10" />
            
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-3xl font-heading font-bold text-text-primary mb-6"
            >
              A Message from the Director
            </motion.h3>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-4 text-text-secondary leading-relaxed mb-10"
            >
              <p>
                "Education is not merely the accumulation of facts; it is the preparation of life itself. At Genius Online Classes, our goal has always been to build a strong foundation of knowledge, character, and discipline in our students."
              </p>
              <p>
                We believe every student has a genius within them waiting to be discovered. Our role is to provide the right environment, the best mentorship, and the unwavering support needed to unleash that potential. Your success is our ultimate reward.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              {/* Signature Placeholder */}
              <div className="w-48 h-16 border-b-2 border-primary/30 mb-2 relative">
                <span className="absolute bottom-2 left-0 font-['Brush_Script_MT',cursive] text-3xl text-text-primary transform -rotate-3">
                  Dr. Arvind Sharma
                </span>
              </div>
              <h4 className="font-bold font-heading text-lg text-text-primary">Dr. Arvind Sharma</h4>
              <p className="text-primary text-sm font-medium">Founder & Managing Director</p>
            </motion.div>
          </div>

        </div>
      </Container>
    </section>
  );
};
