import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { FaCheckCircle } from 'react-icons/fa';

export const ClassroomExperience = () => {
  const features = [
    "Maximum 40 students per batch",
    "Interactive 4K Smart Boards",
    "Centralized Air Conditioning",
    "Ergonomic seating arrangements",
    "HD Audio systems for clarity",
    "Digital notes sharing post-class"
  ];

  return (
    <section className="py-24 bg-background overflow-hidden">
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            {/* Collage */}
            <div className="relative h-[500px] w-full max-w-lg mx-auto">
              <div className="absolute top-0 right-0 w-3/4 h-3/4 rounded-3xl overflow-hidden border-8 border-background shadow-xl z-20">
                <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80" alt="Classroom" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 left-0 w-2/3 h-2/3 rounded-3xl overflow-hidden border-8 border-background shadow-xl z-30">
                <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80" alt="Students" className="w-full h-full object-cover" />
              </div>
              {/* Decorative blob */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-accent/10 rounded-full blur-3xl -z-10"></div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <div className="inline-block py-1.5 px-4 rounded-full bg-primary/10 text-xs font-bold text-primary mb-4">
              Premium Learning Space
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-text-primary mb-6">
              The Perfect Classroom Experience
            </h2>
            <p className="text-text-secondary text-lg mb-8 leading-relaxed">
              We believe that the environment plays a crucial role in a student's ability to focus and absorb information. Our classrooms are designed to minimize distractions and maximize engagement.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
              {features.map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <FaCheckCircle className="text-success shrink-0" />
                  <span className="text-text-primary font-medium text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
};
