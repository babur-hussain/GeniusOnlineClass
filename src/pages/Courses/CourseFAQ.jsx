import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaMinus } from 'react-icons/fa';
import { Container } from '../../components/ui/Container';
import { SectionHeading, Subtitle } from '../../components/ui/Section';

export const CourseFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    { q: "How do I enroll in a course?", a: "You can enroll online through our website by clicking the 'Enroll Now' button on the course page, or visit our nearest center for offline admission." },
    { q: "Are there any scholarships available?", a: "Yes, we conduct GNST (Genius National Scholarship Test) regularly where students can win up to 100% fee waiver based on their performance." },
    { q: "What is the batch size?", a: "We maintain a strict batch size of 30-40 students to ensure personal attention and effective doubt clearing." },
    { q: "Do you provide study material?", a: "Yes, comprehensive printed and digital study materials, including DPPs (Daily Practice Problems) and modules, are provided to all enrolled students." },
    { q: "Are the classes live or recorded?", a: "We offer both! Offline/Live online classes are conducted daily, and their recordings are available on the app for revision." },
    { q: "How are doubts resolved?", a: "We have dedicated doubt clearing counters offline, and a 24/7 doubt solving feature on our mobile app." },
    { q: "Is there an EMI option for fee payment?", a: "Yes, we offer flexible payment plans including 0% interest EMI options for parents." },
    { q: "What happens if I miss a class?", a: "You can access the recorded lecture of the missed class on our app. Additionally, you can attend backup classes scheduled on weekends." },
    { q: "How are parents informed about progress?", a: "We conduct monthly PTMs (Parent-Teacher Meetings) and provide detailed analytical reports on our Parent App." },
    { q: "Can I switch my batch or mode of study later?", a: "Yes, batch transfers and switching between online/offline modes are permitted subject to seat availability and management approval." }
  ];

  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Frequently Asked Questions</SectionHeading>
          <Subtitle className="mx-auto">Everything you need to know about our courses and admission process.</Subtitle>
        </div>

        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'border-primary shadow-soft bg-card' : 'border-border bg-background hover:border-primary/50'}`}
              >
                <button
                  className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span className={`font-bold font-heading text-base md:text-lg pr-4 ${isOpen ? 'text-primary' : 'text-text-primary'}`}>
                    {faq.q}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen ? 'bg-primary text-white' : 'bg-secondary/5 text-text-secondary'}`}>
                    {isOpen ? <FaMinus size={12} /> : <FaPlus size={12} />}
                  </div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-0 text-text-secondary leading-relaxed border-t border-border/50 mt-2">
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
