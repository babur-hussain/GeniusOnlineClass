import React from 'react';
import { motion } from 'framer-motion';
import { FaSearchPlus } from 'react-icons/fa';

export const GalleryCard = ({ item, index, onImageClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: (index % 5) * 0.1 }}
      className={`relative group rounded-2xl overflow-hidden cursor-pointer shadow-soft hover:shadow-large transition-shadow duration-300 break-inside-avoid mb-6 ${item.aspectRatio || 'aspect-square'}`}
      onClick={() => onImageClick(index)}
    >
      <img 
        src={item.src} 
        alt={item.title} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        loading="lazy"
      />
      
      {/* Glass Overlay */}
      <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/60 transition-colors duration-300 flex flex-col justify-end p-6">
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
          <div className="w-12 h-12 bg-primary/90 text-white rounded-full flex items-center justify-center backdrop-blur-sm transform scale-50 group-hover:scale-100 transition-transform duration-300">
            <FaSearchPlus size={20} />
          </div>
        </div>

        <div className="relative z-10 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <span className="inline-block px-2 py-1 bg-primary text-white text-[10px] font-bold uppercase tracking-wider rounded-md mb-2 shadow-sm">
            {item.category}
          </span>
          <h4 className="text-white font-bold text-lg mb-1">{item.title}</h4>
          <p className="text-white/80 text-xs font-medium">{item.date}</p>
        </div>
      </div>
    </motion.div>
  );
};
