import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading, Subtitle } from '../../components/ui/Section';

const BarChartMock = ({ label, percentage }) => (
  <div className="mb-6">
    <div className="flex justify-between text-sm font-bold text-text-primary mb-2">
      <span>{label}</span>
      <span>{percentage}%</span>
    </div>
    <div className="w-full h-3 bg-secondary/10 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
      ></motion.div>
    </div>
  </div>
);

export const PerformanceDashboard = () => {
  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Consistent Growth</SectionHeading>
          <Subtitle className="mx-auto">Our performance metrics showcase our commitment to excellence year after year.</Subtitle>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-3xl p-8 shadow-soft"
          >
            <h4 className="text-xl font-heading font-bold text-text-primary mb-8 border-b border-border pb-4">Year on Year Selection Rate</h4>
            <BarChartMock label="2021" percentage={65} />
            <BarChartMock label="2022" percentage={78} />
            <BarChartMock label="2023" percentage={85} />
            <BarChartMock label="2024" percentage={95} />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-3xl p-8 shadow-soft flex flex-col justify-center"
          >
            <h4 className="text-xl font-heading font-bold text-text-primary mb-8 text-center">Student Satisfaction</h4>
            
            <div className="flex justify-center items-center">
              <div className="relative w-48 h-48 rounded-full bg-secondary/10 flex items-center justify-center">
                {/* SVG Circular Progress Mock */}
                <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                  <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="16" fill="transparent" className="text-secondary/10" />
                  <motion.circle 
                    cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="16" fill="transparent" 
                    strokeDasharray="552"
                    initial={{ strokeDashoffset: 552 }}
                    whileInView={{ strokeDashoffset: 552 - (552 * 0.98) }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                    className="text-success stroke-current"
                  />
                </svg>
                <div className="text-center">
                  <span className="text-4xl font-bold font-heading text-text-primary block">98%</span>
                  <span className="text-xs text-text-secondary font-medium uppercase tracking-wider">Satisfied</span>
                </div>
              </div>
            </div>
            <p className="text-center text-text-secondary mt-8 max-w-sm mx-auto text-sm">
              Based on end-of-year surveys collected from over 5000 enrolled students.
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
