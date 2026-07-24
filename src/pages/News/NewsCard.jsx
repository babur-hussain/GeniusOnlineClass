import React from 'react';
import { motion } from 'framer-motion';

export const NewsCard = ({ news, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-large transition-shadow group flex flex-col sm:flex-row h-full sm:h-48"
    >
      <div className="w-full sm:w-1/3 h-48 sm:h-full relative overflow-hidden shrink-0">
        <img 
          src={news.image} 
          alt={news.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        {news.isAnnouncement && (
          <div className="absolute top-2 left-2 bg-accent text-white text-xs font-bold px-2 py-1 rounded shadow-sm uppercase tracking-wider">
            Announcement
          </div>
        )}
      </div>
      
      <div className="p-6 flex flex-col flex-1 justify-center">
        <div className="flex items-center gap-2 text-xs font-bold text-primary mb-2 uppercase tracking-wider">
          <span>{news.category}</span>
          <span className="text-border">•</span>
          <span className="text-text-secondary">{news.date}</span>
        </div>
        <h3 className="text-xl font-bold font-heading text-text-primary mb-3 line-clamp-2 group-hover:text-primary transition-colors">
          {news.title}
        </h3>
        <p className="text-text-secondary text-sm line-clamp-2 mb-4">
          {news.excerpt}
        </p>
        <span className="text-sm font-bold text-primary uppercase mt-auto self-start group-hover:underline">
          Read More →
        </span>
      </div>
    </motion.div>
  );
};
