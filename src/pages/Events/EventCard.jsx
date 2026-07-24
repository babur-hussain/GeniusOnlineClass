import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { Button } from '../../components/ui/Button';

export const EventCard = ({ event, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-background border border-border rounded-2xl overflow-hidden hover:border-primary/50 hover:shadow-large transition-all group flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={event.image} 
          alt={event.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md rounded-xl text-center overflow-hidden border border-white/50 shadow-sm flex flex-col w-14">
          <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-wider py-1">{event.month}</span>
          <span className="text-xl font-bold font-heading text-text-primary py-1">{event.day}</span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold font-heading text-text-primary mb-4 line-clamp-2">{event.title}</h3>
        
        <div className="space-y-2 mb-6">
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <FaClock className="text-primary shrink-0" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <FaMapMarkerAlt className="text-primary shrink-0" />
            <span className="line-clamp-1">{event.location}</span>
          </div>
        </div>
        
        <div className="mt-auto pt-4 border-t border-border">
          <Button variant={event.isUpcoming ? "primary" : "outline"} className="w-full">
            {event.isUpcoming ? "Register Now" : "View Highlights"}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
