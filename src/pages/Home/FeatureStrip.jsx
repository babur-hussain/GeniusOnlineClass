import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';
import { FaLaptopCode, FaVideo, FaClipboardList, FaQuestionCircle, FaBook, FaChartLine } from 'react-icons/fa';

export const FeatureStrip = () => {
  const features = [
    { icon: FaLaptopCode, title: "Live Classes", desc: "Interactive sessions" },
    { icon: FaVideo, title: "Recorded Lectures", desc: "Access anytime" },
    { icon: FaClipboardList, title: "Weekly Tests", desc: "Track progress" },
    { icon: FaQuestionCircle, title: "Doubt Solving", desc: "24/7 support" },
    { icon: FaBook, title: "Study Material", desc: "Premium notes" },
    { icon: FaChartLine, title: "Parent Reports", desc: "Monthly PTM" }
  ];

  return (
    <section className="py-20 bg-card border-y border-border">
      <Container>
        <div className="text-center mb-12">
          <SectionHeading>Why Students Love Us</SectionHeading>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-background border border-border hover:shadow-medium hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <feature.icon size={24} />
              </div>
              <h4 className="font-heading font-bold text-text-primary mb-1 text-sm md:text-base">{feature.title}</h4>
              <p className="text-text-secondary text-xs">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
