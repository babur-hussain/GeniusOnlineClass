import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';
import { FaPlus, FaMinus } from 'react-icons/fa';

export const AdmissionFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    { q: "What is the admission procedure?", a: "The process involves filling the online form, attending a brief counselling session, optionally taking the scholarship test, and then finalizing the enrollment through fee payment." },
    { q: "Can I pay the fees in installments?", a: "Yes, we offer flexible EMI options ranging from 3 to 9 months depending on the course duration." },
    { q: "What if I miss a class?", a: "All our physical classes are recorded. You can access the lecture recordings on our learning portal anytime." },
    { q: "Is the scholarship test mandatory?", a: "No, it's completely optional. However, taking it gives you a chance to avail up to a 100% tuition fee waiver." },
    { q: "Can I change my batch later?", a: "Yes, batch transfers are allowed within the first 30 days of joining, subject to seat availability in the requested batch." },
    { q: "Are study materials provided?", a: "Yes, comprehensive study material including modules, DPPs, and previous year papers are included in the course fee." },
    { q: "What is the average batch size?", a: "To ensure personalized attention, our offline batches are strictly capped at 40 students per batch." },
    { q: "Do you provide hostel facilities?", a: "While we do not have our own hostel, we have tie-ups with premium PG accommodations near the campus." },
    { q: "How are parents informed about progress?", a: "We conduct regular PTMs and also send weekly performance and attendance reports via our parent app." },
    { q: "Is the fee refundable?", a: "We have a transparent refund policy. Up to 70% of the tuition fee can be refunded if you withdraw within the first 15 days." }
  ];

  const toggle = (idx) => setOpenIndex(prev => prev === idx ? null : idx);

  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Frequently Asked Questions</SectionHeading>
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
                transition={{ duration: 0.3, delay: (index % 5) * 0.1 }}
                className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => toggle(index)}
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
