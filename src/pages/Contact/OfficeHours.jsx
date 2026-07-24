import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';

export const OfficeHours = () => {
  const hours = [
    { day: "Monday", time: "8:00 AM - 8:00 PM" },
    { day: "Tuesday", time: "8:00 AM - 8:00 PM" },
    { day: "Wednesday", time: "8:00 AM - 8:00 PM" },
    { day: "Thursday", time: "8:00 AM - 8:00 PM" },
    { day: "Friday", time: "8:00 AM - 8:00 PM" },
    { day: "Saturday", time: "9:00 AM - 6:00 PM" },
    { day: "Sunday", time: "Closed (Support Available Online)", isClosed: true }
  ];

  return (
    <section className="py-24 bg-card border-b border-border">
      <Container>
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          
          <div className="w-full md:w-1/2 text-center md:text-left">
            <SectionHeading className="mb-4 text-center md:text-left">Office Timings</SectionHeading>
            <p className="text-text-secondary leading-relaxed mb-6">
              Our administrative and counselling desks are open during these hours. Online support and emergency helplines are available 24/7.
            </p>
            <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 text-primary text-sm font-semibold inline-block">
              Note: Office remains closed on national holidays.
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 bg-background rounded-3xl p-6 md:p-8 border border-border shadow-soft"
          >
            <ul className="space-y-4">
              {hours.map((item, index) => (
                <li key={index} className={`flex justify-between items-center pb-4 ${index !== hours.length - 1 ? 'border-b border-border' : ''}`}>
                  <span className="font-semibold text-text-primary">{item.day}</span>
                  <span className={`text-sm font-medium ${item.isClosed ? 'text-danger' : 'text-text-secondary'}`}>
                    {item.time}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </Container>
    </section>
  );
};
