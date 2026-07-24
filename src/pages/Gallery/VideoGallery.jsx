import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';
import { FaPlay, FaTimes } from 'react-icons/fa';

export const VideoGallery = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  const videos = [
    { id: 1, title: "Annual Day Highlights 2025", category: "Events", duration: "4:30", thumb: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80" },
    { id: 2, title: "Campus Tour Walkthrough", category: "Campus", duration: "2:15", thumb: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80" },
    { id: 3, title: "Student Success Stories", category: "Testimonials", duration: "5:45", thumb: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80" }
  ];

  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Featured Videos</SectionHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
              onClick={() => setActiveVideo(video)}
            >
              <div className="relative rounded-2xl overflow-hidden aspect-video shadow-soft border border-border mb-4">
                <img src={video.thumb} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/50 group-hover:scale-110 group-hover:bg-primary transition-all shadow-lg">
                    <FaPlay className="ml-1" size={20} />
                  </div>
                </div>
                <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded">
                  {video.duration}
                </div>
              </div>
              <div className="px-1">
                <span className="text-primary text-xs font-bold uppercase tracking-wider">{video.category}</span>
                <h4 className="text-lg font-bold font-heading text-text-primary mt-1 group-hover:text-primary transition-colors">{video.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>

      {/* Video Modal Placeholder */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex flex-col justify-center items-center p-4 backdrop-blur-sm"
            onClick={() => setActiveVideo(null)}
          >
            <button className="absolute top-6 right-6 text-white hover:text-danger transition-colors z-50">
              <FaTimes size={32} />
            </button>
            <div 
              className="w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative flex items-center justify-center text-white/50"
              onClick={(e) => e.stopPropagation()}
            >
              <FaPlay size={48} className="opacity-20" />
              <div className="absolute bottom-8 text-center w-full">
                <p>Video Player Integration Required</p>
                <p className="text-sm">Playing: {activeVideo.title}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
