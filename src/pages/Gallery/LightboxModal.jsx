import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaChevronLeft, FaChevronRight, FaDownload, FaShareAlt, FaSearchPlus } from 'react-icons/fa';

export const LightboxModal = ({ isOpen, onClose, images, currentIndex, setCurrentIndex }) => {
  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext(e);
      if (e.key === 'ArrowLeft') handlePrev(e);
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, images.length, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/95 flex flex-col justify-center items-center backdrop-blur-sm"
          onClick={onClose}
        >
          {/* Header Controls */}
          <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent z-50">
            <div className="text-white/80 text-sm font-medium">
              {currentIndex + 1} / {images.length}
            </div>
            <div className="flex gap-4">
              <button className="text-white hover:text-primary transition-colors" onClick={(e) => e.stopPropagation()}>
                <FaDownload size={20} />
              </button>
              <button className="text-white hover:text-primary transition-colors" onClick={(e) => e.stopPropagation()}>
                <FaShareAlt size={20} />
              </button>
              <button className="text-white hover:text-danger transition-colors ml-2" onClick={onClose}>
                <FaTimes size={24} />
              </button>
            </div>
          </div>

          {/* Main Image Container */}
          <div className="relative w-full max-w-6xl max-h-[80vh] flex justify-center items-center p-4">
            <motion.img
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              src={currentImage.src}
              alt={currentImage.title}
              className="max-w-full max-h-[75vh] object-contain select-none"
              onClick={(e) => e.stopPropagation()}
            />
            
            {/* Nav Buttons */}
            <button 
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all shadow-lg"
              onClick={handlePrev}
            >
              <FaChevronLeft size={20} />
            </button>
            <button 
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all shadow-lg"
              onClick={handleNext}
            >
              <FaChevronRight size={20} />
            </button>
          </div>

          {/* Image Info Footer */}
          <div className="absolute bottom-0 left-0 w-full p-6 text-center bg-gradient-to-t from-black/90 to-transparent z-50">
            <h3 className="text-white font-bold text-xl mb-1">{currentImage.title}</h3>
            <p className="text-white/60 text-sm font-medium">{currentImage.date} • {currentImage.category}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
