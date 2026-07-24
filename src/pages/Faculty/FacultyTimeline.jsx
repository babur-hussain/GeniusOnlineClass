import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';

export const FacultyTimeline = () => {
  const milestones = [
    { year: "2014", title: "Foundation Team Assembled", desc: "Top 5 educators came together to form the core team." },
    { year: "2017", title: "Digital Transformation", desc: "Faculty adapted to smart boards and digital pedagogy." },
    { year: "2020", title: "Online Excellence", desc: "Seamlessly transitioned to online teaching during the pandemic." },
    { year: "2023", title: "National Recognition", desc: "Core faculty awarded Best EdTech Teaching Team." }
  ];

  return (
    <section className="py-24 bg-background overflow-hidden">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Faculty Journey & Evolution</SectionHeading>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-border md:-translate-x-1/2"></div>

          <div className="flex flex-col gap-12">
            {milestones.map((milestone, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="absolute left-0 md:left-1/2 w-14 h-14 bg-card border-4 border-background rounded-full flex items-center justify-center shadow-soft z-10 transform md:-translate-x-1/2 text-primary font-bold text-sm">
                    {milestone.year}
                  </div>

                  <div className={`w-full md:w-1/2 pl-20 md:pl-0 ${isEven ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'}`}>
                    <div className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all shadow-sm">
                      <h4 className="text-lg font-bold font-heading text-text-primary mb-2">{milestone.title}</h4>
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
