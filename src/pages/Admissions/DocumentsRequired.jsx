import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';
import { FaIdCard, FaFileAlt, FaImages, FaBirthdayCake, FaMapMarkerAlt } from 'react-icons/fa';

export const DocumentsRequired = () => {
  const docs = [
    { icon: FaImages, title: "Passport Photographs", desc: "4 recent color photographs of the student." },
    { icon: FaIdCard, title: "Aadhar Card", desc: "Copy of student's and parent's Aadhar card." },
    { icon: FaFileAlt, title: "Previous Marksheet", desc: "Copy of the last qualified examination marksheet." },
    { icon: FaFileAlt, title: "Transfer Certificate", desc: "Original TC from the previous school (if applicable)." },
    { icon: FaBirthdayCake, title: "Birth Certificate", desc: "Copy of the municipal birth certificate." },
    { icon: FaMapMarkerAlt, title: "Address Proof", desc: "Electricity bill, Passport, or Voter ID of parents." }
  ];

  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Documents Required</SectionHeading>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {docs.map((doc, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border shadow-sm hover:border-primary/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-secondary/5 text-text-secondary flex items-center justify-center shrink-0">
                <doc.icon size={20} />
              </div>
              <div>
                <h4 className="font-bold text-text-primary mb-1">{doc.title}</h4>
                <p className="text-sm text-text-secondary">{doc.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
