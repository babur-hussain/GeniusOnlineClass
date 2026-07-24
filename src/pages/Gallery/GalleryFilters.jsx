import React from 'react';

export const GalleryFilters = ({ categories, activeCategory, setActiveCategory }) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
            activeCategory === category 
            ? "bg-primary text-white shadow-lg shadow-primary/30" 
            : "bg-background border border-border text-text-secondary hover:border-primary hover:text-primary"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};
