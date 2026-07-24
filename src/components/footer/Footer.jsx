import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../ui/Container';
import { Grid } from '../ui/Grid';
import { Newsletter } from './Newsletter';
import { SocialLinks } from './SocialLinks';
import { MapCard } from './MapCard';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { AnimatedUnderline } from '../ui/AnimatedUnderline';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-white pt-20 pb-8 border-t border-border/10">
      <Container>
        <div className="mb-16">
          <Newsletter />
        </div>
        
        <Grid cols={4} gap={10} className="mb-16">
          {/* Column 1: Institute Info */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-soft">
                G
              </div>
              <span className="font-heading font-bold text-2xl tracking-tight">
                Genius
              </span>
            </Link>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Empowering students to achieve their dreams through world-class education, expert faculties, and a competitive learning environment.
            </p>
            <SocialLinks />
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-white">Quick Links</h4>
            <ul className="flex flex-col gap-3">
              {['About Us', 'Our Faculties', 'Results', 'Gallery', 'Admissions', 'Career'].map((link) => (
                <li key={link}>
                  <Link to={`/${link.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-white transition-colors text-sm w-max inline-block">
                    <AnimatedUnderline>{link}</AnimatedUnderline>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Courses */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-white">Courses</h4>
            <ul className="flex flex-col gap-3 mb-6">
              {['IIT JEE', 'NEET', 'Foundation', 'Class 11 & 12', 'Class 8 to 10'].map((course) => (
                <li key={course}>
                  <Link to={`/courses/${course.toLowerCase().replace(/ /g, '-').replace('&', 'and')}`} className="text-gray-400 hover:text-white transition-colors text-sm w-max inline-block">
                    <AnimatedUnderline>{course}</AnimatedUnderline>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/courses" className="text-primary hover:text-primary/80 transition-colors text-sm font-medium">
              View All Courses &rarr;
            </Link>
          </div>

          {/* Column 4: Contact */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <h4 className="font-heading font-bold text-lg mb-6 text-white">Contact Us</h4>
            <ul className="flex flex-col gap-4 mb-6">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <FaPhoneAlt className="mt-1 text-primary shrink-0" />
                <div>
                  <p className="hover:text-white transition-colors cursor-pointer mb-1">+91 1800-123-4567</p>
                  <p className="hover:text-white transition-colors cursor-pointer">+91 98765-43210</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <FaEnvelope className="mt-1 text-primary shrink-0" />
                <a href="mailto:info@geniusclasses.com" className="hover:text-white transition-colors">info@geniusclasses.com</a>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <FaClock className="mt-1 text-primary shrink-0" />
                <span>Mon - Sat: 8:00 AM - 8:00 PM</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <FaMapMarkerAlt className="mt-1 text-primary shrink-0" />
                <span>123 Education Hub, Knowledge Park, New Delhi - 110001</span>
              </li>
            </ul>
            <MapCard />
          </div>
        </Grid>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            &copy; {currentYear} Genius Online Classes. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link to="/privacy-policy" className="text-gray-500 hover:text-white transition-colors text-sm">Privacy Policy</Link>
            <Link to="/terms" className="text-gray-500 hover:text-white transition-colors text-sm">Terms of Service</Link>
            <span className="text-gray-500 text-sm hidden md:inline">|</span>
            <span className="text-gray-500 text-sm">Developed with ♥</span>
          </div>
        </div>
      </Container>
    </footer>
  );
};
