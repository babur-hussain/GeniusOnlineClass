import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { Button } from '../../components/ui/Button';

export const CoursesHero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-background -z-20"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background -z-10"></div>
      
      {/* Animated Shapes */}
      <motion.div 
        animate={{ rotate: 360, scale: [1, 1.1, 1] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-accent/20 to-transparent rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3"
      ></motion.div>
      <motion.div 
        animate={{ rotate: -360, scale: [1, 1.2, 1] }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-primary/20 to-transparent rounded-full blur-3xl -z-10 -translate-x-1/3 translate-y-1/3"
      ></motion.div>

      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          <span className="inline-block py-1.5 px-4 rounded-full bg-card border border-border text-sm font-bold text-primary mb-6 shadow-soft">
            Explore 50+ Premium Programs
          </span>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-text-primary leading-tight mb-6">
            Unlock Your Potential with <br className="hidden md:block" />
            <span className="text-gradient">Our Courses</span>
          </h1>
          
          <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-10 max-w-2xl">
            Choose the perfect course to achieve your academic goals. From foundational building to highly competitive exams, we have structured programs designed for success.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto justify-center">
            <Button variant="primary" size="lg" className="w-full sm:w-auto shadow-lg shadow-primary/30">
              Explore Courses
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto bg-card hover:bg-background">
              Book Free Demo
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
