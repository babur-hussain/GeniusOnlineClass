import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';

export const FacultyAchievements = () => {
  const achievements = [
    { title: "250+ Years", desc: "Combined teaching experience across the core faculty team.", color: "from-blue-400 to-indigo-600" },
    { title: "50+ Top 100 AIRs", desc: "Mentored top rankers in JEE Advanced & NEET UG.", color: "from-amber-400 to-orange-500" },
    { title: "10,000+", desc: "Total competitive selections produced over the years.", color: "from-emerald-400 to-teal-600" },
    { title: "20+ Research Papers", desc: "Published in international journals by our PhD faculties.", color: "from-purple-400 to-pink-600" }
  ];

  return (
    <section className="py-24 bg-card border-y border-border">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Faculty Achievements</SectionHeading>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-8 rounded-3xl bg-background border border-border shadow-soft overflow-hidden group"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-5 group-hover:opacity-15 transition-opacity duration-300`}></div>
              
              <div className="relative z-10 text-center">
                <h4 className={`text-3xl md:text-4xl font-bold font-heading mb-3 text-transparent bg-clip-text bg-gradient-to-br ${item.color}`}>
                  {item.title}
                </h4>
                <p className="text-text-secondary text-sm font-medium leading-relaxed">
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
