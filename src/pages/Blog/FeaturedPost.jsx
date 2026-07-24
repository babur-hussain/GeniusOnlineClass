import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { FaRegClock, FaRegUser } from 'react-icons/fa';

export const FeaturedPost = () => {
  return (
    <section className="pb-16 bg-background">
      <Container>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden bg-card border border-border shadow-medium group cursor-pointer"
        >
          <div className="flex flex-col lg:flex-row">
            <div className="w-full lg:w-3/5 h-64 lg:h-[450px] relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80" 
                alt="Featured Post" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent lg:hidden"></div>
              <div className="absolute top-4 left-4 lg:top-6 lg:left-6 bg-accent text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm z-10">
                Exam Strategy
              </div>
            </div>
            
            <div className="w-full lg:w-2/5 p-8 lg:p-12 flex flex-col justify-center relative bg-card lg:-ml-6 lg:rounded-l-3xl z-10 border-l border-border">
              <div className="flex items-center gap-4 text-xs text-text-secondary font-medium mb-4">
                <span className="flex items-center gap-1"><FaRegUser /> Dr. Arvind Sharma</span>
                <span className="flex items-center gap-1"><FaRegClock /> 8 min read</span>
                <span>• Oct 24, 2025</span>
              </div>
              
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-heading text-text-primary mb-4 leading-tight group-hover:text-primary transition-colors">
                How to Master Time Management for JEE Advanced 2026
              </h2>
              
              <p className="text-text-secondary leading-relaxed mb-8 flex-1 text-sm md:text-base">
                Discover the proven scheduling techniques and study routines used by top 100 AIR rankers. Learn how to balance school work with rigorous competitive exam preparation without burning out.
              </p>
              
              <div className="flex items-center text-primary font-bold text-sm uppercase tracking-wider group-hover:underline">
                Read Full Article →
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
