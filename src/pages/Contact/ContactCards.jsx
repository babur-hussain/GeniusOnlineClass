import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaRegCopy, FaCheck } from 'react-icons/fa';

export const ContactCards = () => {
  const [copied, setCopied] = useState(null);

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const contacts = [
    { id: 'phone', icon: FaPhoneAlt, title: "Phone Support", value: "+91 98765 43210", desc: "Mon-Sat from 8am to 8pm.", copyable: true },
    { id: 'wa', icon: FaWhatsapp, title: "WhatsApp", value: "+91 98765 43210", desc: "Instant replies for quick queries.", copyable: true, color: "text-green-500", bg: "bg-green-500/10" },
    { id: 'email', icon: FaEnvelope, title: "Email Address", value: "admissions@genius.edu.in", desc: "Drop us a line anytime.", copyable: true },
    { id: 'address', icon: FaMapMarkerAlt, title: "Main Office", value: "123 Education Hub, Sector 4", desc: "New Delhi, India 110001", copyable: false }
  ];

  return (
    <section className="py-12 bg-background relative z-20 -mt-10">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contacts.map((contact, index) => (
            <motion.div
              key={contact.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-2xl p-6 md:p-8 border border-border shadow-soft hover:shadow-medium hover:-translate-y-1 transition-all group flex flex-col items-center text-center relative"
            >
              <div className={`w-16 h-16 rounded-2xl ${contact.bg || 'bg-primary/10'} ${contact.color || 'text-primary'} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <contact.icon size={28} />
              </div>
              
              <h4 className="font-bold font-heading text-text-primary mb-2">{contact.title}</h4>
              <p className="font-bold text-lg text-text-primary mb-2">{contact.value}</p>
              <p className="text-sm text-text-secondary mb-4 flex-1">{contact.desc}</p>

              {contact.copyable && (
                <button 
                  onClick={() => handleCopy(contact.value, contact.id)}
                  className="flex items-center justify-center gap-2 text-xs font-bold text-primary bg-primary/5 hover:bg-primary/10 px-4 py-2 rounded-lg transition-colors w-full"
                >
                  <AnimatePresence mode="wait">
                    {copied === contact.id ? (
                      <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-1 text-success">
                        <FaCheck /> Copied
                      </motion.div>
                    ) : (
                      <motion.div key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-1">
                        <FaRegCopy /> Copy
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
