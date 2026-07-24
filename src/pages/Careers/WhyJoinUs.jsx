import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';
import { FaHeartbeat, FaGraduationCap, FaLaptopCode, FaChartLine } from 'react-icons/fa';

export const WhyJoinUs = () => {
  const benefits = [
    { icon: FaChartLine, title: "Career Growth", desc: "Fast-track promotions based purely on merit and performance." },
    { icon: FaHeartbeat, title: "Health & Wellness", desc: "Comprehensive health insurance for you and your family." },
    { icon: FaGraduationCap, title: "Continuous Learning", desc: "Sponsored certifications and upskilling programs." },
    { icon: FaLaptopCode, title: "Modern Tech Stack", desc: "Work with the latest tools and hardware." }
  ];

  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Why Join Us?</SectionHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-card p-8 rounded-3xl border border-border text-center hover:shadow-large transition-shadow group"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all">
                <benefit.icon size={24} />
              </div>
              <h4 className="text-xl font-bold font-heading text-text-primary mb-3">{benefit.title}</h4>
              <p className="text-sm text-text-secondary">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
