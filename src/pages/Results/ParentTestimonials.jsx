import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading, Subtitle } from '../../components/ui/Section';
import { FaChevronLeft, FaChevronRight, FaStar } from 'react-icons/fa';

export const ParentTestimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      parent: "Mr. Rajeev Verma",
      student: "Aditya Verma (Class 10)",
      review: "The faculty at Genius is incredibly supportive. They don't just teach; they mentor. Aditya's confidence has grown tremendously, and his 99.2% in boards is a testament to their hard work.",
      rating: 5,
      image: "https://placehold.co/100x100/f1f5f9/64748b?text=RV"
    },
    {
      parent: "Mrs. Meena Sharma",
      student: "Rahul Sharma (JEE)",
      review: "We are grateful to the entire team. The rigorous testing schedule and personalized doubt clearing sessions helped Rahul stay focused and crack JEE Advanced with an excellent rank.",
      rating: 5,
      image: "https://placehold.co/100x100/f1f5f9/64748b?text=MS"
    },
    {
      parent: "Dr. Anil Patel",
      student: "Priya Patel (NEET)",
      review: "Being a doctor myself, I knew the competition Priya would face. Genius provided the exact academic ecosystem she needed to secure a top rank in NEET.",
      rating: 5,
      image: "https://placehold.co/100x100/f1f5f9/64748b?text=AP"
    }
  ];

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-background overflow-hidden">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Parent Testimonials</SectionHeading>
          <Subtitle className="mx-auto">Hear what parents have to say about their child's transformation.</Subtitle>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="glass-effect rounded-3xl p-8 md:p-12 border border-border shadow-large text-center relative"
            >
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full border-4 border-background overflow-hidden bg-secondary">
                <img src={testimonials[currentIndex].image} alt="Parent" className="w-full h-full object-cover" />
              </div>
              
              <div className="flex justify-center gap-1 text-accent mb-6 mt-8">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <FaStar key={i} size={20} />
                ))}
              </div>

              <p className="text-lg md:text-xl text-text-secondary leading-relaxed italic mb-8">
                "{testimonials[currentIndex].review}"
              </p>

              <div>
                <h4 className="font-bold font-heading text-text-primary text-lg">{testimonials[currentIndex].parent}</h4>
                <p className="text-sm text-primary font-medium">Parent of {testimonials[currentIndex].student}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex justify-center gap-4 mt-8">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center text-text-secondary hover:bg-primary hover:text-white hover:border-primary transition-colors shadow-sm"
            >
              <FaChevronLeft />
            </button>
            <button 
              onClick={next}
              className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center text-text-secondary hover:bg-primary hover:text-white hover:border-primary transition-colors shadow-sm"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
};
