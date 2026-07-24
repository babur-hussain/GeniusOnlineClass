import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';
import { FaPlus, FaMinus } from 'react-icons/fa';

export const ContactFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    { q: "Who do I contact for admission queries?", a: "You can reach out to our admission cell directly at admissions@genius.edu.in or call our helpline +91 98765 43210 during office hours." },
    { q: "How quickly do you respond to emails?", a: "We strive to respond to all email inquiries within 24 working hours." },
    { q: "Is prior appointment needed for campus visit?", a: "While walk-ins are welcome, we highly recommend booking an appointment so our counsellors can dedicate proper time to you." },
    { q: "Do you have a dedicated technical support number?", a: "Yes, enrolled students get access to a dedicated 24/7 technical support number for any issues with the online learning portal." }
  ];

  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="text-center mb-12">
          <SectionHeading>Quick Contact FAQs</SectionHeading>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3 }}
                className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-6 flex justify-between items-center text-left hover:bg-secondary/5 transition-colors"
                >
                  <span className={`font-bold text-lg ${isOpen ? 'text-primary' : 'text-text-primary'}`}>{faq.q}</span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen ? 'bg-primary text-white' : 'bg-secondary/10 text-text-secondary'}`}>
                    {isOpen ? <FaMinus size={12} /> : <FaPlus size={12} />}
                  </div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="p-6 pt-0 text-text-secondary leading-relaxed border-t border-border mt-2">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
