import React, { useState } from 'react';
import { Container } from '../../components/ui/Container';
import { GalleryCard } from './GalleryCard';
import { GalleryFilters } from './GalleryFilters';
import { LightboxModal } from './LightboxModal';

// Mock Gallery Data
export const mockGalleryItems = [
  { id: 1, title: "Annual Prize Distribution", category: "Annual Function", date: "Jan 15, 2026", src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80", aspectRatio: "aspect-video" },
  { id: 2, title: "Advanced Physics Lab", category: "Labs", date: "Feb 10, 2026", src: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80", aspectRatio: "aspect-[3/4]" },
  { id: 3, title: "Career Counselling Seminar", category: "Seminars", date: "Mar 05, 2026", src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80", aspectRatio: "aspect-square" },
  { id: 4, title: "Interactive Smart Class", category: "Classrooms", date: "Mar 20, 2026", src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&q=80", aspectRatio: "aspect-video" },
  { id: 5, title: "Inter-school Basketball", category: "Sports", date: "Apr 12, 2026", src: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80", aspectRatio: "aspect-[4/5]" },
  { id: 6, title: "Campus Central Library", category: "Library", date: "May 01, 2026", src: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=80", aspectRatio: "aspect-square" },
  { id: 7, title: "Toppers Felicitation", category: "Toppers", date: "May 15, 2026", src: "https://images.unsplash.com/photo-1523580494112-020fd1813f28?w=800&q=80", aspectRatio: "aspect-video" },
  { id: 8, title: "Science Exhibition", category: "Events", date: "Jun 10, 2026", src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80", aspectRatio: "aspect-[3/4]" },
  { id: 9, title: "Teacher's Day Celebration", category: "Faculty", date: "Sep 05, 2025", src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&q=80", aspectRatio: "aspect-video" }
];

export const MasonryGallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const categories = ["All", "Campus", "Classrooms", "Events", "Annual Function", "Seminars", "Sports", "Labs", "Library", "Toppers", "Faculty"];

  const filteredItems = mockGalleryItems.filter(item => 
    activeCategory === "All" || item.category === activeCategory
  );

  const handleImageClick = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section className="py-24 bg-card border-y border-border">
      <Container>
        <GalleryFilters 
          categories={categories} 
          activeCategory={activeCategory} 
          setActiveCategory={setActiveCategory} 
        />

        {filteredItems.length > 0 ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map((item, index) => (
              <GalleryCard 
                key={item.id} 
                item={item} 
                index={index} 
                onImageClick={handleImageClick} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-background rounded-2xl border border-dashed border-border">
            <p className="text-text-secondary text-lg">No media found for this category.</p>
          </div>
        )}
      </Container>
      
      <LightboxModal 
        isOpen={lightboxOpen} 
        onClose={() => setLightboxOpen(false)} 
        images={filteredItems} 
        currentIndex={currentIndex} 
        setCurrentIndex={setCurrentIndex} 
      />
    </section>
  );
};
