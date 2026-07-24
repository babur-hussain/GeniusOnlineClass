import React from 'react';
import { Container } from '../../components/ui/Container';
import { motion } from 'framer-motion';

export const EventTimeline = () => {
  const pastEvents = [
    { year: "2025", title: "Annual Felicitation Ceremony", desc: "Celebrating the success of our JEE & NEET toppers.", date: "Aug 15, 2025" },
    { year: "2024", title: "Science Innovation Fair", desc: "Over 500 working models showcased by foundation batch students.", date: "Dec 10, 2024" },
    { year: "2024", title: "Launch of Digital Plus App", desc: "Our premium online learning platform went live.", date: "Jun 01, 2024" }
  ];

  return (
    <section className="py-16 bg-card border-t border-border">
      <Container>
        <h2 className="text-2xl font-bold font-heading text-text-primary mb-12 text-center">Past Highlights</h2>
        
        <div className="max-w-3xl mx-auto relative border-l-2 border-primary/20 pl-8 ml-4 md:ml-auto">
          {pastEvents.map((event, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="mb-10 relative"
            >
              <div className="absolute -left-[41px] top-1 w-5 h-5 bg-card border-4 border-primary rounded-full"></div>
              <span className="text-sm font-bold text-primary mb-1 block">{event.date}</span>
              <h4 className="text-xl font-bold text-text-primary mb-2">{event.title}</h4>
              <p className="text-text-secondary">{event.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
