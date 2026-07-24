import React from 'react';
import { Button } from '../../components/ui/Button';

export const BlogSidebar = () => {
  const categories = ["Tips & Tricks", "Success Stories", "News", "Resources", "Mental Health"];
  const tags = ["JEE", "NEET", "CBSE", "Strategy", "Physics", "Motivation", "Study Plan"];

  return (
    <aside className="w-full lg:w-1/3 space-y-8 sticky top-24">
      
      {/* Newsletter Widget */}
      <div className="bg-gradient-to-br from-primary to-accent rounded-3xl p-8 text-white shadow-large text-center">
        <h4 className="text-2xl font-bold font-heading mb-2">Weekly Insights</h4>
        <p className="text-white/80 text-sm mb-6">Get top strategies delivered straight to your inbox.</p>
        <div className="flex flex-col gap-3">
          <input 
            type="email" 
            placeholder="Your email address" 
            className="w-full px-4 py-3 rounded-xl text-text-primary outline-none"
          />
          <Button variant="primary" className="w-full bg-secondary text-white hover:bg-secondary/90 border-none">
            Subscribe
          </Button>
        </div>
      </div>

      {/* Categories Widget */}
      <div className="bg-card rounded-3xl p-8 border border-border shadow-soft">
        <h4 className="text-lg font-bold font-heading text-text-primary mb-4 pb-2 border-b border-border">Categories</h4>
        <ul className="space-y-3">
          {categories.map((cat, i) => (
            <li key={i}>
              <a href="#" className="flex items-center justify-between text-text-secondary hover:text-primary transition-colors text-sm font-medium">
                {cat}
                <span className="bg-secondary/5 px-2 py-0.5 rounded text-xs">{(i+1)*5}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Popular Tags Widget */}
      <div className="bg-card rounded-3xl p-8 border border-border shadow-soft">
        <h4 className="text-lg font-bold font-heading text-text-primary mb-4 pb-2 border-b border-border">Popular Tags</h4>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <a href="#" key={i} className="bg-secondary/5 hover:bg-primary hover:text-white text-text-secondary px-3 py-1.5 rounded-full text-xs font-semibold transition-colors">
              #{tag}
            </a>
          ))}
        </div>
      </div>
      
    </aside>
  );
};
