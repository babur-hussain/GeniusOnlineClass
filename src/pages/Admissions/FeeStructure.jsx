import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';
import { Button } from '../../components/ui/Button';
import { FaCheck } from 'react-icons/fa';

export const FeeStructure = () => {
  const plans = [
    {
      title: "Foundation",
      for: "Class 8, 9, 10",
      price: "₹35,000",
      duration: "1 Year",
      emi: "EMI starting at ₹3,200/mo",
      features: ["Complete NCERT Coverage", "Weekly Objective Tests", "Board Exam Prep", "Study Material Included", "Doubt Clearing Sessions"],
      popular: false
    },
    {
      title: "Competitive",
      for: "JEE / NEET Target",
      price: "₹85,000",
      duration: "1 Year",
      emi: "EMI starting at ₹7,500/mo",
      features: ["Advanced Level Curriculum", "Daily Practice Problems (DPP)", "All India Test Series (AITS)", "Personalized Mentoring", "Library Access"],
      popular: true
    },
    {
      title: "Crash Course",
      for: "Class 12 / Droppers",
      price: "₹25,000",
      duration: "3 Months",
      emi: "One-time payment",
      features: ["Intensive Revision", "Previous Year Questions", "15+ Full Mock Tests", "Exam Strategy Sessions", "Quick Revision Notes"],
      popular: false
    }
  ];

  return (
    <section className="py-24 bg-card border-y border-border">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Transparent Fee Structure</SectionHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-3xl p-8 border ${
                plan.popular 
                ? 'bg-background border-primary shadow-2xl scale-105 z-10' 
                : 'bg-background border-border shadow-soft'
              } flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full shadow-md">
                  Most Popular
                </div>
              )}

              <div className="text-center mb-8 border-b border-border pb-8">
                <h4 className="text-2xl font-bold font-heading text-text-primary mb-1">{plan.title}</h4>
                <p className="text-text-secondary text-sm mb-6">{plan.for}</p>
                
                <div className="flex items-end justify-center gap-1 mb-2">
                  <span className="text-4xl font-bold text-text-primary font-heading">{plan.price}</span>
                  <span className="text-text-secondary font-medium">/ {plan.duration}</span>
                </div>
                <p className="text-primary text-sm font-semibold">{plan.emi}</p>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <FaCheck className={`shrink-0 mt-1 ${plan.popular ? 'text-primary' : 'text-success'}`} size={14} />
                    <span className="text-text-primary text-sm font-medium">{feat}</span>
                  </li>
                ))}
              </ul>

              <Button variant={plan.popular ? 'primary' : 'outline'} className="w-full">
                Enroll Now
              </Button>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
