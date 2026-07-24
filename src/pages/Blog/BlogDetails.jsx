import React, { useState, useEffect } from 'react';
import { Container } from '../../components/ui/Container';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';

export const BlogDetails = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(scroll);
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <article className="bg-background relative">
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-secondary/10 z-50">
        <div 
          className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-150 ease-out" 
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      <Container>
        <div className="max-w-3xl mx-auto py-12 md:py-20">
          
          <div className="mb-10 text-center">
            <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">Exam Strategy</span>
            <h1 className="text-3xl md:text-5xl font-heading font-bold text-text-primary leading-tight mb-6">
              How to Master Time Management for JEE Advanced 2026
            </h1>
            <p className="text-lg text-text-secondary mb-8">
              Discover the proven scheduling techniques and study routines used by top 100 AIR rankers.
            </p>
            <div className="flex items-center justify-center gap-4 text-sm text-text-secondary border-y border-border py-4">
              <span>Oct 24, 2025</span>
              <span>•</span>
              <span>8 min read</span>
              <span>•</span>
              <span>By Dr. Arvind Sharma</span>
            </div>
          </div>

          <div className="w-full h-64 md:h-[400px] rounded-3xl overflow-hidden mb-12 shadow-large border border-border">
            <img 
              src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&q=80" 
              alt="Cover" 
              className="w-full h-full object-cover" 
            />
          </div>

          <div className="prose prose-lg prose-blue max-w-none text-text-secondary mb-16">
            <p>Time management is arguably the most critical skill for cracking highly competitive exams like JEE Advanced. With a vast syllabus and limited hours, how you structure your day often determines your final rank. In this article, we break down the exact strategies used by our top performers.</p>
            
            <h2>1. The 8-8-8 Rule</h2>
            <p>Balance is key. Divide your 24 hours into three equal chunks:</p>
            <ul>
              <li><strong>8 Hours of Sleep:</strong> Non-negotiable for memory consolidation.</li>
              <li><strong>8 Hours of Study:</strong> Focused, uninterrupted academic work.</li>
              <li><strong>8 Hours of Life:</strong> School, classes, meals, and recreation.</li>
            </ul>

            <blockquote>
              "It's not about studying 16 hours a day. It's about how focused you are during the 8 hours you do study." - AIR 12 (2024)
            </blockquote>

            <h2>2. Active vs. Passive Revision</h2>
            <p>Reading notes is passive. Solving problems without looking at solutions is active. Spend 70% of your revision time actively retrieving information through mock tests and DPPs (Daily Practice Problems).</p>

            <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg my-8">
              <h4 className="text-primary font-bold m-0 mb-2">Pro Tip</h4>
              <p className="m-0">Always attempt the hardest problems during your peak energy hours, usually early morning or late evening depending on your chronotype.</p>
            </div>
          </div>

          {/* Share Buttons */}
          <div className="flex items-center justify-between border-y border-border py-6 mb-12">
            <span className="font-bold text-text-primary">Share this article:</span>
            <div className="flex gap-3">
              <button className="w-10 h-10 rounded-full bg-[#1877F2]/10 text-[#1877F2] flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-colors"><FaFacebookF /></button>
              <button className="w-10 h-10 rounded-full bg-[#1DA1F2]/10 text-[#1DA1F2] flex items-center justify-center hover:bg-[#1DA1F2] hover:text-white transition-colors"><FaTwitter /></button>
              <button className="w-10 h-10 rounded-full bg-[#0A66C2]/10 text-[#0A66C2] flex items-center justify-center hover:bg-[#0A66C2] hover:text-white transition-colors"><FaLinkedinIn /></button>
              <button className="w-10 h-10 rounded-full bg-[#25D366]/10 text-[#25D366] flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-colors"><FaWhatsapp /></button>
            </div>
          </div>

        </div>
      </Container>
    </article>
  );
};
