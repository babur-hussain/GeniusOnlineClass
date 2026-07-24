import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading, Subtitle } from '../../components/ui/Section';
import { FaUserPlus, FaUsersCog, FaChalkboardTeacher, FaClipboardCheck, FaChartLine, FaHandshake, FaTrophy } from 'react-icons/fa';

export const LearningProcess = () => {
  const steps = [
    { icon: FaUserPlus, title: "Admission", desc: "Counseling and enrollment process." },
    { icon: FaUsersCog, title: "Orientation", desc: "Introduction to faculty and methodology." },
    { icon: FaChalkboardTeacher, title: "Daily Classes", desc: "Interactive and conceptual learning." },
    { icon: FaClipboardCheck, title: "Weekly Tests", desc: "Regular assessment of understanding." },
    { icon: FaChartLine, title: "Performance Review", desc: "Detailed analytical reports." },
    { icon: FaHandshake, title: "Parent Meeting", desc: "Monthly progress discussions." },
    { icon: FaTrophy, title: "Final Results", desc: "Achieving academic excellence." }
  ];

  return (
    <section className="py-24 bg-background overflow-hidden relative">
      <Container>
        <div className="text-center mb-16 relative z-10">
          <SectionHeading>Our Learning Process</SectionHeading>
          <Subtitle className="mx-auto">A structured methodology designed for guaranteed improvement.</Subtitle>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Horizontal Line for Desktop */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-primary/20 via-primary to-primary/20 -translate-y-1/2 hidden lg:block rounded-full"></div>
          
          <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start gap-8 lg:gap-0 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center group w-full lg:w-auto"
              >
                {/* Connector for Mobile */}
                {index !== 0 && (
                  <div className="w-1 h-8 bg-border block lg:hidden my-2"></div>
                )}
                
                <div className="w-16 h-16 rounded-full bg-card border-4 border-background shadow-soft flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300 relative z-10 mb-4">
                  <step.icon size={24} />
                </div>
                
                <h4 className="font-heading font-bold text-text-primary mb-2 text-sm lg:text-base">{step.title}</h4>
                <p className="text-text-secondary text-xs max-w-[120px] hidden lg:block">{step.desc}</p>
                <p className="text-text-secondary text-sm block lg:hidden">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
