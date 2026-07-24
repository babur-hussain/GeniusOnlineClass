import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';

export const BlogHero = () => {
  return (
    <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background -z-20"></div>
      
      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto flex flex-col items-center"
        >
          <div className="inline-block py-1.5 px-4 rounded-full bg-card border border-border text-xs font-bold text-primary mb-6 shadow-soft tracking-wider uppercase">
            Genius Insights
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-text-primary leading-tight mb-6">
            Ideas & Strategies <br /> for <span className="text-gradient">Success</span>
          </h1>
          
          <p className="text-lg text-text-secondary leading-relaxed mb-8">
            Expert advice, study tips, exam strategies, and inspiring stories curated by our top educators and mentors.
          </p>
          
          {/* Search Bar Placeholder */}
          <div className="w-full max-w-lg flex items-center bg-card rounded-full border border-border p-2 shadow-soft hover:shadow-medium hover:border-primary/50 transition-all">
            <input 
              type="text" 
              placeholder="Search articles..." 
              className="flex-1 bg-transparent border-none outline-none px-4 text-text-primary placeholder:text-text-secondary"
            />
            <button className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" /></svg>
            </button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
