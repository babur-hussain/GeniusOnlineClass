import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';
import { FaComments, FaQuestionCircle, FaUsers, FaCompass, FaChartPie, FaRegSmile } from 'react-icons/fa';

export const StudentInteraction = () => {
  const points = [
    { icon: FaComments, title: "One-to-One Mentoring", desc: "Personalized guidance outside classroom hours." },
    { icon: FaQuestionCircle, title: "Doubt Sessions", desc: "Dedicated offline and online doubt clearing." },
    { icon: FaUsers, title: "Parent Meetings", desc: "Regular PTMs for collaborative progress tracking." },
    { icon: FaCompass, title: "Career Counseling", desc: "Expert advice on college selection and exams." },
    { icon: FaChartPie, title: "Performance Reviews", desc: "Detailed breakdown of test performances." },
    { icon: FaRegSmile, title: "Weekly Feedback", desc: "Constructive feedback to improve study habits." }
  ];

  return (
    <section className="py-24 bg-card border-y border-border">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Student-Faculty Interaction</SectionHeading>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-background rounded-2xl p-6 border border-border hover:border-primary/50 hover:shadow-medium transition-all group flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <point.icon size={24} />
              </div>
              <h4 className="text-lg font-bold font-heading text-text-primary mb-2">{point.title}</h4>
              <p className="text-text-secondary text-sm leading-relaxed">{point.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
