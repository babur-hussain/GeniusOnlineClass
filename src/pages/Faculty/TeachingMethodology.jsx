import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading, Subtitle } from '../../components/ui/Section';
import { FaLightbulb, FaChalkboardTeacher, FaPencilAlt, FaClipboardCheck, FaChartBar, FaUserCheck, FaBookOpen, FaTrophy } from 'react-icons/fa';

export const TeachingMethodology = () => {
  const steps = [
    { icon: FaLightbulb, title: "Concept Learning", desc: "Building a strong foundation from the ground up." },
    { icon: FaChalkboardTeacher, title: "Interactive Classes", desc: "Engaging sessions with real-life examples." },
    { icon: FaPencilAlt, title: "Regular Practice", desc: "Daily practice problems (DPPs) and assignments." },
    { icon: FaClipboardCheck, title: "Weekly Tests", desc: "Evaluating retention and understanding." },
    { icon: FaChartBar, title: "Performance Analysis", desc: "Identifying weak areas for targeted improvement." },
    { icon: FaUserCheck, title: "Personal Guidance", desc: "One-on-one mentoring and doubt solving." },
    { icon: FaBookOpen, title: "Extensive Revision", desc: "Structured revision plans before exams." },
    { icon: FaTrophy, title: "Final Assessment", desc: "Full-length mock tests simulating real exams." }
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <Container>
        <div className="text-center mb-16 relative z-10">
          <SectionHeading>Our Teaching Methodology</SectionHeading>
          <Subtitle className="mx-auto">A proven scientific approach to mastering any subject.</Subtitle>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-[24px] md:left-1/2 top-4 bottom-4 w-1 bg-border md:-translate-x-1/2 hidden md:block"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
                  className={`relative flex items-center gap-6 ${isEven ? 'md:flex-row-reverse md:text-right' : 'md:flex-row'}`}
                >
                  {/* Icon Node */}
                  <div className="w-12 h-12 rounded-full bg-card border-4 border-background flex items-center justify-center text-primary shadow-soft shrink-0 relative z-10 md:absolute md:top-1/2 md:-translate-y-1/2 md:left-1/2 md:-translate-x-1/2">
                    <step.icon size={16} />
                  </div>

                  {/* Content Card */}
                  <div className={`bg-card rounded-2xl p-6 border border-border shadow-sm flex-1 hover:border-primary/50 hover:shadow-medium transition-all ${isEven ? 'md:mr-10' : 'md:ml-10'}`}>
                    <h4 className="text-lg font-bold font-heading text-text-primary mb-2 flex items-center gap-2 justify-start md:justify-start">
                      <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">{index + 1}</span>
                      {step.title}
                    </h4>
                    <p className="text-text-secondary text-sm">{step.desc}</p>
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
