import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading, Subtitle } from '../../components/ui/Section';
import { FaPhoneAlt, FaComments, FaPenNib, FaCheckCircle, FaUsers, FaGraduationCap } from 'react-icons/fa';

export const AdmissionProcess = () => {
  const steps = [
    { icon: FaPhoneAlt, title: "Enquiry", desc: "Submit an online enquiry or call our admissions desk." },
    { icon: FaComments, title: "Counselling", desc: "Expert guidance to choose the right batch and course." },
    { icon: FaPenNib, title: "Scholarship Test", desc: "Optional screening for merit-based fee waivers." },
    { icon: FaCheckCircle, title: "Admission", desc: "Document verification and fee payment." },
    { icon: FaUsers, title: "Orientation", desc: "Welcome session for students and parents." },
    { icon: FaGraduationCap, title: "Start Learning", desc: "Begin your journey towards academic excellence." }
  ];

  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Simple 6-Step Admission Process</SectionHeading>
          <Subtitle className="mx-auto">We've made our enrollment process completely transparent and hassle-free.</Subtitle>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Horizontal Line for Desktop */}
          <div className="hidden md:block absolute top-[40px] left-10 right-10 h-1 bg-gradient-to-r from-primary/20 via-primary to-primary/20 -z-10"></div>
          
          {/* Vertical Line for Mobile */}
          <div className="md:hidden absolute left-[32px] top-10 bottom-10 w-1 bg-primary/20 -z-10"></div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-8 md:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex flex-row md:flex-col items-center md:text-center group"
              >
                {/* Icon Node */}
                <div className="w-16 h-16 shrink-0 rounded-full bg-card border-4 border-background flex items-center justify-center text-primary shadow-soft group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300 z-10 mb-0 md:mb-6 mr-6 md:mr-0">
                  <step.icon size={24} />
                </div>

                {/* Content */}
                <div className="flex-1 md:flex-none">
                  <span className="text-xs font-bold text-primary mb-1 block uppercase tracking-wider">Step {index + 1}</span>
                  <h4 className="text-lg font-bold font-heading text-text-primary mb-2">{step.title}</h4>
                  <p className="text-text-secondary text-sm">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
