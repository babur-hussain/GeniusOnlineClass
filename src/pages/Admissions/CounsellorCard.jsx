import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { Button } from '../../components/ui/Button';
import { FaWhatsapp, FaPhoneAlt, FaCalendarCheck } from 'react-icons/fa';

export const CounsellorCard = () => {
  return (
    <section className="py-24 bg-card border-y border-border">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-background rounded-3xl p-8 md:p-12 border border-border shadow-large flex flex-col md:flex-row items-center gap-10"
        >
          <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-card shadow-md shrink-0">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80" alt="Admission Counsellor" className="w-full h-full object-cover" />
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-bold font-heading text-text-primary mb-2">Still Have Questions?</h3>
            <p className="text-text-secondary mb-6 text-lg">
              Talk to our expert admission counsellor, Ms. Priya Sharma. She will guide you through the entire process and help you choose the best batch for your child.
            </p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <Button variant="primary" className="flex items-center gap-2">
                <FaPhoneAlt /> Call Now
              </Button>
              <Button variant="outline" className="flex items-center gap-2 text-green-600 border-green-600 hover:bg-green-50">
                <FaWhatsapp /> WhatsApp
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <FaCalendarCheck /> Book Appointment
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
