import React from 'react';
import { motion } from 'framer-motion';
import { FaEye, FaRocket, FaCheckCircle } from 'react-icons/fa';
import { Container } from '../../components/ui/Container';
import { Grid } from '../../components/ui/Grid';

export const VisionMission = () => {
  const missionPoints = [
    "Provide world-class educational content.",
    "Foster a competitive yet collaborative environment.",
    "Empower students with conceptual clarity.",
    "Make premium education accessible to all."
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[500px] bg-gradient-to-b from-primary/5 to-transparent blur-3xl pointer-events-none -z-10"></div>
      
      <Container>
        <Grid cols={2} gap={10}>
          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-effect rounded-3xl p-8 md:p-12 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 text-primary group-hover:opacity-10 transition-opacity">
              <FaEye size={120} />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-8 shadow-inner">
                <FaEye size={32} />
              </div>
              <h3 className="text-3xl font-heading font-bold mb-6 text-text-primary">Our Vision</h3>
              <p className="text-text-secondary leading-relaxed text-lg mb-8">
                To be the most trusted and innovative educational institution globally, redefining the paradigm of learning by combining technology with traditional teaching values to create future leaders.
              </p>
              
              <div className="w-full h-48 rounded-xl bg-secondary/5 border border-border/50 flex items-center justify-center overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                  alt="Vision Illustration" 
                  className="w-full h-full object-cover opacity-80 mix-blend-overlay group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
            </div>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-effect rounded-3xl p-8 md:p-12 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 text-accent group-hover:opacity-10 transition-opacity">
              <FaRocket size={120} />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-8 shadow-inner">
                <FaRocket size={32} />
              </div>
              <h3 className="text-3xl font-heading font-bold mb-6 text-text-primary">Our Mission</h3>
              <p className="text-text-secondary leading-relaxed text-lg mb-8">
                To nurture talent by delivering an ecosystem of knowledge, mentorship, and personalized care.
              </p>
              
              <ul className="flex flex-col gap-4">
                {missionPoints.map((point, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + (index * 0.1) }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-background/50 border border-border/50 hover:border-accent/30 hover:bg-accent/5 transition-colors"
                  >
                    <FaCheckCircle className="text-accent mt-1 shrink-0" size={18} />
                    <span className="text-text-primary font-medium">{point}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </Grid>
      </Container>
    </section>
  );
};
