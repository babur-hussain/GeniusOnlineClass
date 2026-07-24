import React from 'react';
import { Button } from '../../components/ui/Button';

export const AuthorCard = () => {
  return (
    <div className="bg-card rounded-3xl p-8 border border-border shadow-soft flex flex-col sm:flex-row items-center gap-8 mb-16 max-w-3xl mx-auto">
      <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden shrink-0 border-4 border-background shadow-md">
        <img 
          src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80" 
          alt="Dr. Arvind Sharma" 
          className="w-full h-full object-cover" 
        />
      </div>
      
      <div className="text-center sm:text-left flex-1">
        <h4 className="text-xl font-bold font-heading text-text-primary mb-1">Dr. Arvind Sharma</h4>
        <p className="text-sm font-semibold text-primary mb-3">HOD Physics, Former IIT-D Alumni</p>
        <p className="text-text-secondary text-sm mb-4 leading-relaxed">
          With over 15 years of experience mentoring top JEE rankers, Dr. Sharma brings unparalleled insights into exam psychology and physics mastery.
        </p>
        <Button variant="outline" size="sm">View All Articles</Button>
      </div>
    </div>
  );
};
