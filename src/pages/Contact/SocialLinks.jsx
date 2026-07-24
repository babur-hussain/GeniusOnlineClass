import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';
import { FaInstagram, FaFacebookF, FaYoutube, FaLinkedinIn, FaTelegramPlane } from 'react-icons/fa';

export const SocialLinks = () => {
  const socials = [
    { icon: FaInstagram, name: "Instagram", followers: "50K+", link: "#", color: "hover:bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 hover:border-transparent hover:text-white" },
    { icon: FaYoutube, name: "YouTube", followers: "120K+", link: "#", color: "hover:bg-red-600 hover:border-red-600 hover:text-white" },
    { icon: FaFacebookF, name: "Facebook", followers: "80K+", link: "#", color: "hover:bg-blue-600 hover:border-blue-600 hover:text-white" },
    { icon: FaLinkedinIn, name: "LinkedIn", followers: "20K+", link: "#", color: "hover:bg-blue-700 hover:border-blue-700 hover:text-white" },
    { icon: FaTelegramPlane, name: "Telegram", followers: "30K+", link: "#", color: "hover:bg-sky-500 hover:border-sky-500 hover:text-white" }
  ];

  return (
    <section className="py-24 bg-card border-y border-border overflow-hidden">
      <Container>
        <div className="text-center mb-12">
          <SectionHeading>Connect With Us</SectionHeading>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {socials.map((social, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <a 
                href={social.link}
                className={`group flex items-center gap-4 bg-background border border-border rounded-full p-2 pr-6 shadow-sm transition-all duration-300 ${social.color}`}
              >
                <div className="w-12 h-12 rounded-full bg-secondary/5 group-hover:bg-white/20 flex items-center justify-center transition-colors text-text-primary group-hover:text-white shrink-0">
                  <social.icon size={20} />
                </div>
                <div>
                  <p className="font-bold text-sm text-text-primary group-hover:text-white transition-colors">{social.name}</p>
                  <p className="text-xs text-text-secondary group-hover:text-white/80 transition-colors">{social.followers}</p>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
