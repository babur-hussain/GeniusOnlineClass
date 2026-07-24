import React, { useState } from 'react';
import { Container } from '../../components/ui/Container';
import { BlogCard } from './BlogCard';

export const mockPosts = [
  { id: 1, title: "10 Common Mistakes to Avoid in NEET Biology", category: "Tips & Tricks", excerpt: "Avoid these frequent errors that cost students precious marks in the botany and zoology sections.", author: "Dr. Ananya Roy", readTime: "5 min", date: "Oct 20, 2025", views: "2.4K", image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&q=80" },
  { id: 2, title: "Understanding the New CBSE Board Pattern", category: "News", excerpt: "A detailed breakdown of the latest changes announced by CBSE for the upcoming board examinations.", author: "Mrs. Sneha Desai", readTime: "4 min", date: "Oct 18, 2025", views: "5.1K", image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80" },
  { id: 3, title: "How I Scored 99.9 Percentile: A Topper's Journey", category: "Success Stories", excerpt: "An exclusive interview with our star student detailing their daily routine, motivation, and revision strategy.", author: "Editorial Team", readTime: "7 min", date: "Oct 15, 2025", views: "8.9K", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80" },
  { id: 4, title: "Best Books for JEE Preparation (Subject-wise)", category: "Resources", excerpt: "A curated list of the most recommended reference books by our HODs for Physics, Chemistry, and Mathematics.", author: "Mr. Vikram Singh", readTime: "6 min", date: "Oct 12, 2025", views: "12K", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&q=80" },
  { id: 5, title: "Managing Stress During Peak Revision Phase", category: "Mental Health", excerpt: "Practical psychological techniques to stay calm, focused, and healthy during the final month before exams.", author: "Counselling Cell", readTime: "5 min", date: "Oct 10, 2025", views: "3.2K", image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600&q=80" },
  { id: 6, title: "Mastering Organic Chemistry Reactions", category: "Subject Guide", excerpt: "A step-by-step approach to memorizing and understanding complex organic chemistry mechanisms.", author: "Dr. Ritu Sharma", readTime: "8 min", date: "Oct 05, 2025", views: "4.5K", image: "https://images.unsplash.com/photo-1603126859738-4b95fbb379b3?w=600&q=80" }
];

export const BlogGrid = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "Tips & Tricks", "News", "Success Stories", "Resources", "Mental Health", "Subject Guide"];

  const filteredPosts = activeCategory === "All" ? mockPosts : mockPosts.filter(p => p.category === activeCategory);

  return (
    <section className="py-16 bg-background">
      <Container>
        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === category 
                ? "bg-primary text-white shadow-md shadow-primary/20" 
                : "bg-card border border-border text-text-secondary hover:border-primary hover:text-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, index) => (
            <BlogCard key={post.id} post={post} index={index} />
          ))}
        </div>

        {/* Pagination Placeholder */}
        <div className="flex justify-center mt-16 gap-2">
          <button className="w-10 h-10 rounded-full bg-primary text-white font-bold shadow-md">1</button>
          <button className="w-10 h-10 rounded-full bg-card border border-border text-text-secondary hover:bg-primary/10 transition-colors">2</button>
          <button className="w-10 h-10 rounded-full bg-card border border-border text-text-secondary hover:bg-primary/10 transition-colors">3</button>
          <span className="flex items-center text-text-secondary">...</span>
          <button className="w-10 h-10 rounded-full bg-card border border-border text-text-secondary hover:bg-primary/10 transition-colors">&gt;</button>
        </div>
      </Container>
    </section>
  );
};
