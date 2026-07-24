import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';
import { FaBook, FaRocket, FaGraduationCap, FaBolt, FaStar } from 'react-icons/fa';

export const CourseCategories = () => {
  const categories = [
    { title: "Academic Courses", desc: "Class 6th to 12th state and central boards.", icon: FaBook, color: "text-blue-500", bg: "bg-blue-500/10" },
    { title: "Competitive Exams", desc: "JEE, NEET, CUET preparation.", icon: FaRocket, color: "text-red-500", bg: "bg-red-500/10" },
    { title: "Foundation Programs", desc: "Early preparation for Olympiads & NTSE.", icon: FaGraduationCap, color: "text-green-500", bg: "bg-green-500/10" },
    { title: "Crash Courses", desc: "Short term intensive revision batches.", icon: FaBolt, color: "text-orange-500", bg: "bg-orange-500/10" },
    { title: "Scholarship Programs", desc: "Special batches for meritorious students.", icon: FaStar, color: "text-purple-500", bg: "bg-purple-500/10" }
  ];

  return (
    <section className="py-20 bg-card border-t border-border">
      <Container>
        <div className="text-center mb-12">
          <SectionHeading>Explore Categories</SectionHeading>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {categories.map((cat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex-1 min-w-[250px] max-w-[350px] bg-background border border-border rounded-2xl p-6 hover:shadow-large hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
            >
              <div className={`w-14 h-14 rounded-xl ${cat.bg} ${cat.color} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
                <cat.icon size={24} />
              </div>
              <h4 className="text-lg font-bold font-heading text-text-primary mb-2">{cat.title}</h4>
              <p className="text-text-secondary text-sm leading-relaxed">{cat.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
