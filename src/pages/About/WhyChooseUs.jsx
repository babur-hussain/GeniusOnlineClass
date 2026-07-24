import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading, Subtitle } from '../../components/ui/Section';
import { FaUserGraduate, FaUsers, FaChalkboardTeacher, FaClipboardCheck, FaChartLine, FaWallet, FaCompass, FaHeart, FaQuestionCircle, FaAward, FaBookReader, FaLaptop } from 'react-icons/fa';

export const WhyChooseUs = () => {
  const features = [
    { icon: FaUserGraduate, title: "Experienced Faculty", desc: "Learn from top educators and subject matter experts." },
    { icon: FaUsers, title: "Small Batch Size", desc: "Personalized attention for every single student." },
    { icon: FaChalkboardTeacher, title: "Smart Classroom", desc: "Equipped with modern digital learning tools." },
    { icon: FaClipboardCheck, title: "Regular Tests", desc: "Weekly and monthly assessments to track progress." },
    { icon: FaChartLine, title: "Performance Tracking", desc: "Detailed analytics on student performance." },
    { icon: FaWallet, title: "Affordable Fees", desc: "Premium education that doesn't break the bank." },
    { icon: FaCompass, title: "Career Guidance", desc: "Expert counseling for future career paths." },
    { icon: FaHeart, title: "Personal Attention", desc: "One-on-one mentorship programs." },
    { icon: FaQuestionCircle, title: "Doubt Sessions", desc: "Dedicated doubt clearing classes every week." },
    { icon: FaAward, title: "Scholarships", desc: "Merit-based scholarships for deserving students." },
    { icon: FaBookReader, title: "Library Access", desc: "Extensive collection of reference books." },
    { icon: FaLaptop, title: "Digital Learning", desc: "Access to premium recorded lectures and app." }
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Why Choose Genius?</SectionHeading>
          <Subtitle className="mx-auto">We provide a comprehensive ecosystem designed for student success.</Subtitle>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (index % 4) * 0.1 }}
              className="bg-card rounded-2xl p-6 border border-border hover:border-primary/50 hover:shadow-[0_0_30px_rgba(37,99,235,0.15)] transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <feature.icon size={24} />
              </div>
              <h4 className="text-lg font-bold font-heading text-text-primary mb-2">{feature.title}</h4>
              <p className="text-text-secondary text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
