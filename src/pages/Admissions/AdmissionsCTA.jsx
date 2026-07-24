import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { Button } from '../../components/ui/Button';

export const AdmissionsCTA = () => {
  // Simple mock countdown for visual impact
  const [timeLeft, setTimeLeft] = useState({ days: 12, hours: 8, mins: 45, secs: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, mins, secs } = prev;
        if (secs > 0) secs--;
        else {
          secs = 59;
          if (mins > 0) mins--;
          else {
            mins = 59;
            if (hours > 0) hours--;
            else {
              hours = 23;
              if (days > 0) days--;
            }
          }
        }
        return { days, hours, mins, secs };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-tr from-accent to-primary -z-20"></div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiNmZmZmZmYiLz48L3N2Zz4=')] opacity-20 -z-10"></div>

      <Container className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto glass-effect rounded-3xl p-10 md:p-16 border border-white/20 shadow-2xl bg-white/10 backdrop-blur-xl"
        >
          <div className="inline-block py-1.5 px-4 rounded-full bg-white/20 text-xs font-bold text-white uppercase tracking-wider mb-6">
            Phase 1 Admissions
          </div>
          
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight drop-shadow-md">
            Admissions Closing Soon
          </h2>
          
          {/* Countdown UI */}
          <div className="flex justify-center gap-4 md:gap-8 mb-10">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="flex flex-col items-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-2xl md:text-3xl font-bold text-white border border-white/30 shadow-lg mb-2">
                  {value.toString().padStart(2, '0')}
                </div>
                <span className="text-white/80 text-xs uppercase font-bold tracking-wider">{unit}</span>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="accent" size="lg" className="w-full sm:w-auto shadow-xl shadow-accent/20 text-secondary">
              Enroll Today
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto bg-white/10 text-white border-white/40 hover:bg-white/20 transition-colors">
              Contact Counsellor
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
