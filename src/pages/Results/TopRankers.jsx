import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading, Subtitle } from '../../components/ui/Section';
import { FaTrophy } from 'react-icons/fa';

export const TopRankers = () => {
  const rankers = [
    { name: "Rahul Sharma", class: "Class 12", rank: "AIR 45", exam: "JEE Advanced", quote: "The faculty here is unparalleled. They made complex concepts seem easy.", image: "https://placehold.co/400x400/2563eb/ffffff?text=Rahul" },
    { name: "Priya Patel", class: "Class 12", rank: "AIR 112", exam: "NEET UG", quote: "Regular mock tests and personal mentoring helped me achieve my dream.", image: "https://placehold.co/400x400/f59e0b/ffffff?text=Priya" },
    { name: "Aditya Verma", class: "Class 10", rank: "99.2%", exam: "CBSE Boards", quote: "The study material is precise and exactly what is needed for board exams.", image: "https://placehold.co/400x400/16a34a/ffffff?text=Aditya" }
  ];

  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Our Pride: Top Rankers</SectionHeading>
          <Subtitle className="mx-auto">Meet the brightest minds who secured top ranks nationwide.</Subtitle>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rankers.map((ranker, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-3xl overflow-hidden border border-border shadow-soft hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
            >
              {/* Image Section */}
              <div className="relative h-64 bg-secondary/10 overflow-hidden">
                <img 
                  src={ranker.image} 
                  alt={ranker.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 mix-blend-multiply"
                  loading="lazy"
                />
                <div className="absolute top-4 right-4 bg-accent text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
                  <FaTrophy size={20} />
                </div>
                {/* Gradient fade */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-card to-transparent"></div>
              </div>

              {/* Content Section */}
              <div className="p-8 pt-0 relative z-10 text-center -mt-8">
                <div className="inline-block px-4 py-1.5 bg-primary text-white font-bold text-lg rounded-full mb-4 shadow-md border-2 border-card">
                  {ranker.rank}
                </div>
                <h4 className="text-2xl font-heading font-bold text-text-primary mb-1">{ranker.name}</h4>
                <p className="text-primary font-semibold text-sm mb-6">{ranker.exam} | {ranker.class}</p>
                
                <div className="bg-background rounded-2xl p-4 border border-border italic text-text-secondary text-sm relative">
                  <span className="text-4xl absolute -top-4 left-2 text-border font-serif">"</span>
                  <p className="relative z-10">"{ranker.quote}"</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
