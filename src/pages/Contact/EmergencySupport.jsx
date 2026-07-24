import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { FaHeartbeat, FaPhoneVolume, FaExclamationTriangle } from 'react-icons/fa';

export const EmergencySupport = () => {
  return (
    <section className="py-12 bg-background">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-danger/5 border border-danger/20 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 shadow-sm"
        >
          <div className="w-16 h-16 rounded-full bg-danger/10 text-danger flex items-center justify-center shrink-0">
            <FaHeartbeat size={32} />
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h4 className="text-xl font-bold text-danger mb-1 flex items-center justify-center md:justify-start gap-2">
              <FaExclamationTriangle size={16} /> Emergency Student Support
            </h4>
            <p className="text-text-secondary text-sm">
              For any urgent concerns regarding student safety, health, or critical administration issues, please reach out immediately.
            </p>
          </div>
          
          <div className="shrink-0 flex items-center justify-center gap-2 text-danger font-bold text-xl px-6 py-3 bg-danger/10 rounded-xl hover:bg-danger/20 transition-colors cursor-pointer">
            <FaPhoneVolume /> 1800-123-4567
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
