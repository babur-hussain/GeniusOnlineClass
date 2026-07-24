import React from 'react';
import { Hero } from './Hero';
import { StatsSection, FeaturesSection, CoursesSection, TestimonialsSection, CTASection } from './Sections';

export const Home = () => {
  return (
    <div className="relative w-full">
      <Hero />
      <StatsSection />
      <FeaturesSection />
      <CoursesSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
};
