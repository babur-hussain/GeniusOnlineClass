import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading, Subtitle } from '../../components/ui/Section';

export const Infrastructure = () => {
  const infra = [
    { title: "Smart Classrooms", desc: "Air-conditioned rooms with interactive digital boards.", image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=80" },
    { title: "Science & Tech Labs", desc: "Fully equipped for practical experiments.", image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&q=80" },
    { title: "Central Library", desc: "Thousands of reference books and quiet reading zones.", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&q=80" },
    { title: "Discussion Rooms", desc: "Dedicated spaces for group study and doubt solving.", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80" }
  ];

  return (
    <section className="py-24 bg-card border-y border-border">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>World-Class Infrastructure</SectionHeading>
          <Subtitle className="mx-auto">An environment designed to maximize focus and learning.</Subtitle>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {infra.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background rounded-2xl overflow-hidden border border-border shadow-soft group hover:shadow-large transition-all"
            >
              <div className="h-48 overflow-hidden relative">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-80"></div>
              </div>
              <div className="p-6 relative z-10 -mt-8">
                <h4 className="text-xl font-bold font-heading text-text-primary mb-2">{item.title}</h4>
                <p className="text-text-secondary text-sm">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
