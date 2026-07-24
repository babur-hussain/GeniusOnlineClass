import React from 'react';
import { motion } from 'framer-motion';
import { FaRegClock, FaRegUser, FaRegEye, FaShareAlt, FaRegBookmark } from 'react-icons/fa';

export const BlogCard = ({ post, index = 0 }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card rounded-2xl overflow-hidden border border-border shadow-soft hover:shadow-large hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full cursor-pointer"
    >
      <div className="relative h-48 overflow-hidden bg-secondary/5">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
          {post.category}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-4 text-xs text-text-secondary font-medium mb-3">
          <span className="flex items-center gap-1"><FaRegUser /> {post.author}</span>
          <span className="flex items-center gap-1"><FaRegClock /> {post.readTime}</span>
        </div>
        
        <h3 className="text-xl font-bold font-heading text-text-primary mb-3 line-clamp-2 group-hover:text-primary transition-colors">
          {post.title}
        </h3>
        
        <p className="text-text-secondary text-sm line-clamp-3 mb-6 flex-1 leading-relaxed">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between border-t border-border pt-4 mt-auto">
          <div className="flex items-center gap-4 text-text-secondary">
            <span className="text-xs font-medium">{post.date}</span>
            <span className="flex items-center gap-1 text-xs"><FaRegEye /> {post.views}</span>
          </div>
          <div className="flex items-center gap-2 text-text-secondary">
            <button className="p-2 hover:text-primary hover:bg-primary/5 rounded-full transition-colors"><FaShareAlt size={14}/></button>
            <button className="p-2 hover:text-primary hover:bg-primary/5 rounded-full transition-colors"><FaRegBookmark size={14}/></button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
