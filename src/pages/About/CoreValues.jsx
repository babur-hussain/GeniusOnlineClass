import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading, Subtitle } from '../../components/ui/Section';
import { FaShieldAlt, FaStar, FaLightbulb, FaUserTie, FaUsers, FaChartLine, FaHandshake, FaHandsHelping } from 'react-icons/fa';

export const CoreValues = () => {
  const values = [
    { icon: FaShieldAlt, title: "Integrity", desc: "Honesty and transparency in all actions.", color: "text-blue-500", bg: "bg-blue-500/10" },
    { icon: FaStar, title: "Excellence", desc: "Striving for the highest quality in education.", color: "text-amber-500", bg: "bg-amber-500/10" },
    { icon: FaLightbulb, title: "Innovation", desc: "Adapting modern teaching methodologies.", color: "text-purple-500", bg: "bg-purple-500/10" },
    { icon: FaUserTie, title: "Discipline", desc: "Fostering focus and consistency.", color: "text-red-500", bg: "bg-red-500/10" },
    { icon: FaUsers, title: "Student First", desc: "Prioritizing student welfare and success.", color: "text-green-500", bg: "bg-green-500/10" },
    { icon: FaChartLine, title: "Growth", desc: "Continuous learning and improvement.", color: "text-teal-500", bg: "bg-teal-500/10" },
    { icon: FaHandshake, title: "Respect", desc: "Mutual respect among peers and mentors.", color: "text-pink-500", bg: "bg-pink-500/10" },
    { icon: FaHandsHelping, title: "Teamwork", desc: "Collaborative approach to problem-solving.", color: "text-orange-500", bg: "bg-orange-500/10" }
  ];

  return (
    <section className="py-24 bg-card border-t border-border">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Our Core Values</SectionHeading>
          <Subtitle className="mx-auto">The principles that guide our institution and shape our culture.</Subtitle>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background rounded-2xl p-8 border border-border hover:shadow-large hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 ${val.bg} rounded-bl-full -mr-16 -mt-16 transition-transform duration-500 group-hover:scale-150`}></div>
              
              <div className={`w-14 h-14 rounded-xl ${val.bg} ${val.color} flex items-center justify-center mb-6 relative z-10`}>
                <val.icon size={28} />
              </div>
              <h4 className="text-xl font-bold font-heading text-text-primary mb-3 relative z-10">{val.title}</h4>
              <p className="text-text-secondary text-sm leading-relaxed relative z-10">{val.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
