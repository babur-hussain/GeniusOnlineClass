import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';
import { Button } from '../../components/ui/Button';
import { FaPlay } from 'react-icons/fa';

export const SuccessStories = () => {
  const stories = [
    {
      name: "Anjali Desai",
      exam: "NEET UG 2023",
      journey: "From an average student to a medical college seat.",
      quote: "The personalized doubt solving sessions were the game changer for me. I could ask anything without hesitation.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80"
    },
    {
      name: "Rohan Kapoor",
      exam: "JEE Advanced 2024",
      journey: "Cracked IIT while managing board exams with 95%.",
      quote: "Genius taught me time management. The strict schedule and regular mock tests prepared me for the actual exam pressure.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80"
    }
  ];

  return (
    <section className="py-24 bg-card border-y border-border">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Inspiring Success Stories</SectionHeading>
        </div>

        <div className="flex flex-col gap-12">
          {stories.map((story, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-background rounded-3xl overflow-hidden border border-border shadow-soft flex flex-col md:flex-row group hover:shadow-large transition-all"
            >
              {/* Image/Video Placeholder */}
              <div className="w-full md:w-2/5 relative h-64 md:h-auto overflow-hidden">
                <img 
                  src={story.image} 
                  alt={story.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-secondary/30 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white cursor-pointer hover:bg-primary hover:scale-110 transition-all border border-white/50">
                    <FaPlay className="ml-1" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col justify-center">
                <div className="inline-block px-3 py-1 bg-primary/10 text-primary font-bold text-xs rounded-full mb-4 w-max">
                  {story.exam}
                </div>
                <h3 className="text-2xl md:text-3xl font-heading font-bold text-text-primary mb-2">
                  {story.name}'s Journey
                </h3>
                <p className="text-text-secondary font-medium mb-6">
                  {story.journey}
                </p>
                
                <blockquote className="border-l-4 border-accent pl-4 italic text-text-secondary mb-8">
                  "{story.quote}"
                </blockquote>
                
                <div className="flex gap-4 mt-auto">
                  <Button variant="outline" size="sm">Read Full Story</Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
