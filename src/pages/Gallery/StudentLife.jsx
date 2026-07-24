import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';

export const StudentLife = () => {
  const activities = [
    { title: "Sports & Athletics", desc: "Annual sports meet and regular inter-batch tournaments.", image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&q=80" },
    { title: "Debate & Quizzes", desc: "Sharpening minds through healthy competition.", image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80" },
    { title: "Cultural Festivals", desc: "Celebrating diversity and artistic talents.", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80" },
    { title: "Educational Trips", desc: "Learning beyond the four walls of a classroom.", image: "https://images.unsplash.com/photo-1503437313881-503a9122640e?w=600&q=80" }
  ];

  return (
    <section className="py-24 bg-background border-y border-border">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Vibrant Student Life</SectionHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden h-72 shadow-soft hover:shadow-large transition-shadow"
            >
              <img src={activity.image} alt={activity.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-6 text-white">
                <h4 className="text-xl font-bold font-heading mb-1">{activity.title}</h4>
                <p className="text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 font-medium text-white/80">
                  {activity.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
