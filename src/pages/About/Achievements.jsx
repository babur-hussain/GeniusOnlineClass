import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';

export const Achievements = () => {
  const achievements = [
    { title: "Best Coaching Award", subtitle: "2023 & 2024", desc: "Recognized as the premier institute for competitive exams by EduExcellence.", color: "from-amber-400 to-orange-500" },
    { title: "1000+ Selections", subtitle: "IIT JEE & NEET", desc: "Consistent top-tier results in national level entrance examinations.", color: "from-blue-400 to-indigo-600" },
    { title: "Top State Rankers", subtitle: "Board Exams", desc: "Produced top 10 state rankers for 5 consecutive years.", color: "from-emerald-400 to-teal-600" },
    { title: "4.9/5 Rating", subtitle: "Google Reviews", desc: "Highest rated educational institute based on 2000+ student reviews.", color: "from-rose-400 to-red-600" }
  ];

  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Our Achievements</SectionHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-8 rounded-3xl bg-card border border-border shadow-soft overflow-hidden group"
            >
              {/* Gradient Overlay on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              <div className="relative z-10">
                <span className="inline-block py-1 px-3 rounded-full bg-background border border-border text-xs font-bold text-text-secondary mb-4 uppercase tracking-wider">
                  {item.subtitle}
                </span>
                <h4 className="text-xl font-bold font-heading text-text-primary mb-3">
                  {item.title}
                </h4>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
