import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';

export const EventsTimeline = () => {
  const events = [
    { month: "January", title: "Republic Day Celebration & Marathon", type: "Cultural" },
    { month: "March", title: "Annual Science Exhibition", type: "Academic" },
    { month: "June", title: "Toppers Felicitation Ceremony", type: "Award" },
    { month: "September", title: "Teacher's Day & Cultural Fest", type: "Cultural" },
    { month: "November", title: "National Level Quiz Olympiad", type: "Academic" }
  ];

  return (
    <section className="py-24 bg-card border-t border-border">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Annual Events Calendar</SectionHeading>
        </div>

        <div className="max-w-3xl mx-auto">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex items-center gap-6 mb-8 group"
            >
              <div className="w-32 shrink-0 text-right">
                <span className="text-primary font-bold font-heading text-xl group-hover:text-accent transition-colors">{event.month}</span>
              </div>
              
              <div className="relative flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-border group-hover:bg-accent transition-colors z-10 relative"></div>
                {index !== events.length - 1 && (
                  <div className="absolute top-4 w-px h-20 bg-border group-hover:bg-accent/30 transition-colors"></div>
                )}
              </div>

              <div className="bg-background border border-border rounded-xl p-5 flex-1 shadow-sm group-hover:shadow-md transition-all">
                <span className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-1 block">
                  {event.type}
                </span>
                <h4 className="text-lg font-bold text-text-primary">{event.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
