import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';
import { Button } from '../../components/ui/Button';
import { FaMapMarkerAlt, FaPhoneAlt, FaStar, FaDirections } from 'react-icons/fa';

export const Branches = () => {
  const branches = [
    {
      name: "Delhi Head Office",
      address: "123 Education Hub, Sector 4, New Delhi 110001",
      phone: "+91 98765 43210",
      hours: "8:00 AM - 8:00 PM",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&q=80"
    },
    {
      name: "Mumbai Branch",
      address: "45 Knowledge Park, Andheri West, Mumbai 400053",
      phone: "+91 87654 32109",
      hours: "9:00 AM - 7:00 PM",
      rating: "4.8",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80"
    },
    {
      name: "Bangalore Center",
      address: "78 Tech Layout, Koramangala, Bangalore 560034",
      phone: "+91 76543 21098",
      hours: "8:30 AM - 7:30 PM",
      rating: "4.9",
      image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80"
    }
  ];

  return (
    <section className="py-24 bg-card border-b border-border">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Our Branches</SectionHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {branches.map((branch, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background rounded-2xl overflow-hidden border border-border shadow-soft group hover:shadow-large transition-all"
            >
              <div className="h-48 relative overflow-hidden">
                <img src={branch.image} alt={branch.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-accent flex items-center gap-1 shadow-sm">
                  <FaStar /> {branch.rating}
                </div>
              </div>
              
              <div className="p-6">
                <h4 className="text-xl font-bold font-heading text-text-primary mb-4">{branch.name}</h4>
                
                <div className="space-y-3 mb-6 text-sm text-text-secondary">
                  <div className="flex items-start gap-3">
                    <FaMapMarkerAlt className="text-primary mt-1 shrink-0" />
                    <span>{branch.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <FaPhoneAlt className="text-primary shrink-0" />
                    <span>{branch.phone}</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t border-border">
                  <Button variant="outline" size="sm" className="flex-1 flex items-center justify-center gap-2 text-xs">
                    <FaDirections /> Directions
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
