import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { Button } from '../../components/ui/Button';
import { FaGraduationCap, FaMoneyBillWave, FaSmile, FaLaptop, FaBookOpen } from 'react-icons/fa';

export const JoinFaculty = () => {
  const benefits = [
    { icon: FaGraduationCap, text: "Professional Growth" },
    { icon: FaMoneyBillWave, text: "Competitive Salary" },
    { icon: FaSmile, text: "Friendly Environment" },
    { icon: FaLaptop, text: "Training Programs" },
    { icon: FaBookOpen, text: "Research Opportunities" }
  ];

  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="bg-card rounded-3xl p-8 md:p-16 border border-border shadow-large flex flex-col lg:flex-row items-center justify-between gap-12">
          
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-text-primary mb-4">Join Our Academic Family</h2>
              <p className="text-text-secondary mb-8 text-lg">
                We are always looking for passionate educators who want to make a real difference in students' lives. Come be a part of an institution that values teaching above all.
              </p>
              
              <ul className="space-y-4 mb-8">
                {benefits.map((ben, i) => (
                  <li key={i} className="flex items-center gap-3 text-text-primary font-medium">
                    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                      <ben.icon size={14} />
                    </div>
                    {ben.text}
                  </li>
                ))}
              </ul>

              <Button variant="primary" size="lg">Apply Now</Button>
            </motion.div>
          </div>
          
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden aspect-video shadow-lg"
            >
              <img 
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80" 
                alt="Faculty Team" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
            </motion.div>
          </div>

        </div>
      </Container>
    </section>
  );
};
