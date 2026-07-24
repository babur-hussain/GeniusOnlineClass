import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';

export const BoardResults = () => {
  const sections = [
    {
      title: "Class 12th Science",
      toppers: [
        { name: "Sanya Gupta", score: "98.6%", school: "Delhi Public School" },
        { name: "Karan Singh", score: "98.2%", school: "St. Joseph's Convent" },
        { name: "Riya Jain", score: "97.8%", school: "Kendriya Vidyalaya" },
        { name: "Aman Verma", score: "97.4%", school: "Springdales" }
      ]
    },
    {
      title: "Class 10th",
      toppers: [
        { name: "Neha Sharma", score: "99.4%", school: "DAV Public School" },
        { name: "Arjun Reddy", score: "98.8%", school: "Delhi Public School" },
        { name: "Sneha Patel", score: "98.6%", school: "St. Xavier's" },
        { name: "Vikram Das", score: "98.2%", school: "Don Bosco" }
      ]
    }
  ];

  return (
    <section className="py-24 bg-card border-y border-border relative overflow-hidden">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Exceptional Board Results</SectionHeading>
        </div>

        <div className="flex flex-col gap-16">
          {sections.map((section, idx) => (
            <div key={idx}>
              <h3 className="text-2xl font-bold font-heading text-text-primary mb-8 border-l-4 border-primary pl-4">{section.title} Toppers</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {section.toppers.map((topper, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="bg-background border border-border rounded-2xl p-6 flex flex-col items-center text-center hover:border-primary/50 hover:shadow-large transition-all group"
                  >
                    <div className="w-24 h-24 rounded-full bg-secondary/10 mb-4 overflow-hidden border-2 border-transparent group-hover:border-primary transition-colors">
                      <img 
                        src={`https://placehold.co/100x100/f1f5f9/64748b?text=${topper.name.charAt(0)}`} 
                        alt={topper.name}
                        className="w-full h-full object-cover mix-blend-multiply"
                        loading="lazy"
                      />
                    </div>
                    <div className="text-3xl font-bold text-primary mb-2 font-heading">{topper.score}</div>
                    <h4 className="font-bold text-text-primary text-lg mb-1">{topper.name}</h4>
                    <p className="text-text-secondary text-xs uppercase tracking-wider">{topper.school}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
