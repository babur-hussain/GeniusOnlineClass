import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';
import { FaMedal, FaStar, FaAward, FaCertificate } from 'react-icons/fa';

export const AwardsTimeline = () => {
  const awards = [
    { year: "2024", title: "Best Coaching Institute in State", org: "EduExcellence Awards", icon: FaMedal },
    { year: "2023", title: "Highest Selection Ratio", org: "National Education Summit", icon: FaStar },
    { year: "2021", title: "Excellence in Digital Learning", org: "TechEdu Conference", icon: FaAward },
    { year: "2019", title: "Top Results in Board Exams", org: "State Education Board", icon: FaCertificate }
  ];

  return (
    <section className="py-24 bg-card border-y border-border overflow-hidden">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Awards & Recognition</SectionHeading>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-border md:-translate-x-1/2"></div>

          <div className="flex flex-col gap-8 md:gap-16">
            {awards.map((award, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Icon Node */}
                  <div className="absolute left-0 md:left-1/2 w-14 h-14 bg-background border-4 border-card rounded-full flex items-center justify-center text-primary shadow-soft z-10 transform md:-translate-x-1/2">
                    <award.icon size={20} />
                  </div>

                  {/* Content */}
                  <div className={`w-full md:w-1/2 pl-20 md:pl-0 ${isEven ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'}`}>
                    <div className="bg-background rounded-2xl p-6 border border-border shadow-soft hover:shadow-medium hover:border-primary/50 transition-all">
                      <span className="inline-block px-3 py-1 bg-primary/10 text-primary font-bold text-xs rounded-full mb-3">
                        {award.year}
                      </span>
                      <h4 className="text-xl font-bold font-heading text-text-primary mb-1">{award.title}</h4>
                      <p className="text-text-secondary font-medium">{award.org}</p>
                    </div>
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
