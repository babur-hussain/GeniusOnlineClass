import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';

export const JourneyTimeline = () => {
  const milestones = [
    { year: "2014", title: "Institute Founded", desc: "Started with a vision in a small classroom." },
    { year: "2016", title: "100 Students", desc: "Reached our first major milestone of enrollments." },
    { year: "2018", title: "1000 Students", desc: "Expanded our faculty and student base." },
    { year: "2020", title: "New Campus", desc: "Moved to a state-of-the-art learning facility." },
    { year: "2022", title: "State Rankers", desc: "Produced top 10 rankers in competitive exams." },
    { year: "2024", title: "Digital Learning", desc: "Launched our premium online learning platform." },
    { year: "2026", title: "Current Year", desc: "Continuing the legacy of educational excellence." }
  ];

  return (
    <section className="py-24 bg-card border-y border-border relative overflow-hidden">
      <Container>
        <div className="text-center mb-16 relative z-10">
          <SectionHeading>Our Journey</SectionHeading>
          <p className="text-text-secondary max-w-2xl mx-auto">A decade of transforming education and building careers.</p>
        </div>
        
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[50%] top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-accent to-primary transform -translate-x-1/2 rounded-full opacity-20 hidden md:block"></div>
          
          <div className="flex flex-col gap-12 md:gap-0">
            {milestones.map((milestone, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-[50%] transform -translate-x-1/2 w-4 h-4 rounded-full bg-primary ring-4 ring-primary/20 hidden md:block z-10"></div>
                  
                  {/* Content Card */}
                  <div className={`w-full md:w-1/2 flex ${isEven ? 'md:justify-start md:pl-12' : 'md:justify-end md:pr-12'}`}>
                    <div className="bg-background border border-border rounded-2xl p-6 shadow-soft hover:shadow-large transition-all duration-300 w-full md:max-w-md group hover:-translate-y-1 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-1 h-full bg-primary transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300"></div>
                      <span className="text-primary font-bold text-xl mb-2 block font-heading">{milestone.year}</span>
                      <h4 className="text-lg font-bold text-text-primary mb-2">{milestone.title}</h4>
                      <p className="text-text-secondary text-sm leading-relaxed">{milestone.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};
