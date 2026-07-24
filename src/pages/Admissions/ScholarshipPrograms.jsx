import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';
import { Button } from '../../components/ui/Button';
import { FaGraduationCap, FaMedal, FaPercent, FaFemale } from 'react-icons/fa';

export const ScholarshipPrograms = () => {
  const scholarships = [
    { icon: FaMedal, title: "Merit Scholarship", desc: "Up to 100% fee waiver based on past academic performance and our screening test.", eligibility: "Score > 90% in previous exams", benefits: "10% to 100% Tuition Fee Waiver" },
    { icon: FaGraduationCap, title: "Need Based Support", desc: "Financial assistance for meritorious students from economically weaker sections.", eligibility: "Family income < 3 LPA + Good academics", benefits: "Up to 50% Tuition Fee Waiver" },
    { icon: FaPercent, title: "Early Bird Discount", desc: "Special discount for students enrolling before the early admission deadline.", eligibility: "Enrollment before March 31st", benefits: "Flat 10% Discount on Total Fees" },
    { icon: FaFemale, title: "Girl Child Scholarship", desc: "Our initiative to promote and support girl child education in STEM.", eligibility: "All female applicants", benefits: "Additional 5% Fee Concession" }
  ];

  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Scholarship Programs</SectionHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {scholarships.map((prog, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-3xl p-8 border border-border hover:border-primary/50 shadow-soft hover:shadow-xl transition-all group flex flex-col"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <prog.icon size={24} />
              </div>
              <h4 className="text-xl font-bold font-heading text-text-primary mb-3">{prog.title}</h4>
              <p className="text-text-secondary text-sm mb-6 leading-relaxed flex-1">{prog.desc}</p>
              
              <div className="space-y-4 mb-8 pt-4 border-t border-border">
                <div>
                  <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">Eligibility</p>
                  <p className="text-sm font-semibold text-text-primary">{prog.eligibility}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">Benefits</p>
                  <p className="text-sm font-bold text-success">{prog.benefits}</p>
                </div>
              </div>

              <Button variant="outline" className="w-full mt-auto">Apply Now</Button>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
