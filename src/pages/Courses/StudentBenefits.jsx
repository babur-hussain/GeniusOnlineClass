import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading, Subtitle } from '../../components/ui/Section';
import { FaLaptop, FaAward, FaHeadset, FaPrint, FaVideo, FaMobileAlt, FaMapSigns, FaUserGraduate } from 'react-icons/fa';

export const StudentBenefits = () => {
  const benefits = [
    { icon: FaLaptop, title: "Free Demo Classes", desc: "Experience our teaching methodology before enrolling." },
    { icon: FaAward, title: "Scholarship Tests", desc: "Up to 100% fee waiver for meritorious students." },
    { icon: FaMapSigns, title: "Career Guidance", desc: "Expert counseling for right career choices." },
    { icon: FaUserGraduate, title: "Personal Mentor", desc: "One-on-one guidance for academic growth." },
    { icon: FaHeadset, title: "Online Support", desc: "24/7 doubt clearing and academic assistance." },
    { icon: FaPrint, title: "Printed Notes", desc: "Comprehensive study material delivered home." },
    { icon: FaVideo, title: "Recorded Lectures", desc: "Access to premium video library for revision." },
    { icon: FaMobileAlt, title: "App Access", desc: "Premium features on our dedicated learning app." }
  ];

  return (
    <section className="py-24 bg-card border-y border-border relative">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Exclusive Student Benefits</SectionHeading>
          <Subtitle className="mx-auto">Additional perks that make learning with us a premium experience.</Subtitle>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-background rounded-2xl p-6 border border-border flex flex-col items-start hover:shadow-large hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-secondary/5 text-primary flex items-center justify-center mb-4">
                <benefit.icon size={22} />
              </div>
              <h4 className="text-lg font-bold font-heading text-text-primary mb-2">{benefit.title}</h4>
              <p className="text-text-secondary text-sm leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
