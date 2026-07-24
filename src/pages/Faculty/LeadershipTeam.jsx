import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading, Subtitle } from '../../components/ui/Section';
import { FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

export const LeadershipTeam = () => {
  const leaders = [
    {
      name: "Dr. Arvind Sharma",
      designation: "Founder & Managing Director",
      qualification: "Ph.D. in Physics, IIT Delhi",
      experience: "25+ Years",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
      bio: "Visionary educator with a passion for making quality education accessible to every student across the country."
    },
    {
      name: "Mrs. Sneha Desai",
      designation: "Academic Head",
      qualification: "M.Sc. Mathematics, Gold Medalist",
      experience: "18+ Years",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
      bio: "Architect behind the institute's robust curriculum and innovative teaching methodologies."
    }
  ];

  return (
    <section className="py-24 bg-card border-y border-border relative overflow-hidden">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Our Leadership</SectionHeading>
          <Subtitle className="mx-auto">The visionaries guiding our mission of educational excellence.</Subtitle>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {leaders.map((leader, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-background rounded-3xl overflow-hidden border border-border shadow-soft flex flex-col sm:flex-row group hover:shadow-large transition-all duration-300"
            >
              <div className="w-full sm:w-2/5 h-64 sm:h-auto overflow-hidden relative">
                <img 
                  src={leader.image} 
                  alt={leader.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent opacity-60"></div>
              </div>
              
              <div className="w-full sm:w-3/5 p-6 flex flex-col justify-center relative">
                <h3 className="text-2xl font-bold font-heading text-text-primary mb-1">{leader.name}</h3>
                <p className="text-primary font-bold text-sm mb-4">{leader.designation}</p>
                
                <p className="text-text-secondary text-sm mb-6 leading-relaxed flex-1">
                  {leader.bio}
                </p>
                
                <div className="space-y-1 mb-6 text-xs text-text-primary font-medium">
                  <p><span className="text-text-secondary font-normal w-24 inline-block">Education:</span> {leader.qualification}</p>
                  <p><span className="text-text-secondary font-normal w-24 inline-block">Experience:</span> {leader.experience}</p>
                </div>

                <div className="flex gap-3 text-text-secondary">
                  <a href="#" className="w-8 h-8 rounded-full bg-card flex items-center justify-center hover:bg-primary hover:text-white transition-colors border border-border"><FaLinkedin size={14} /></a>
                  <a href="#" className="w-8 h-8 rounded-full bg-card flex items-center justify-center hover:bg-primary hover:text-white transition-colors border border-border"><FaTwitter size={14} /></a>
                  <a href="#" className="w-8 h-8 rounded-full bg-card flex items-center justify-center hover:bg-primary hover:text-white transition-colors border border-border"><FaEnvelope size={14} /></a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
