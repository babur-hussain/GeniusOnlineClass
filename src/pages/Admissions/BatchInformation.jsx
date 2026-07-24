import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';

export const BatchInformation = () => {
  const batches = [
    { name: "Morning Spark", timing: "08:00 AM - 12:00 PM", mode: "Offline", seats: 12, start: "15 April 2026", color: "text-orange-500", bg: "bg-orange-500/10" },
    { name: "Afternoon Focus", timing: "02:00 PM - 06:00 PM", mode: "Offline", seats: 5, start: "15 April 2026", color: "text-blue-500", bg: "bg-blue-500/10" },
    { name: "Evening Elite", timing: "05:00 PM - 09:00 PM", mode: "Hybrid", seats: 24, start: "20 April 2026", color: "text-purple-500", bg: "bg-purple-500/10" },
    { name: "Weekend Masters", timing: "09:00 AM - 04:00 PM", mode: "Offline", seats: 8, start: "18 April 2026", color: "text-green-500", bg: "bg-green-500/10" },
    { name: "Digital Plus", timing: "Flexible timings", mode: "Online", seats: "Unlimited", start: "Immediate", color: "text-teal-500", bg: "bg-teal-500/10" }
  ];

  return (
    <section className="py-24 bg-card border-t border-border">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Available Batches</SectionHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {batches.map((batch, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-background rounded-2xl p-6 border border-border shadow-soft relative overflow-hidden group"
            >
              <div className={`absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full ${batch.bg} ${batch.color}`}>
                {batch.seats === "Unlimited" ? "Open" : `${batch.seats} Seats Left`}
              </div>
              
              <h4 className="text-xl font-bold font-heading text-text-primary mb-1 mt-2">{batch.name}</h4>
              <p className="text-primary font-bold text-sm mb-6">{batch.timing}</p>
              
              <div className="flex flex-col gap-3 text-sm border-t border-border pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">Mode</span>
                  <span className="font-semibold text-text-primary">{batch.mode}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">Starts On</span>
                  <span className="font-semibold text-text-primary">{batch.start}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
