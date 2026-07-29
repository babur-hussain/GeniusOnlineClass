import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { AiChatBar } from '../../components/ui/AiChatBar';
import { AnimatedBackground } from './AnimatedBackground';
import { FloatingIcons } from '../../components/ui/FloatingIcons';
import { QuickActions } from '../../components/ui/QuickActions';

export const Hero = () => {
  const letterVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.08,
        type: 'spring',
        stiffness: 120,
        damping: 12
      }
    })
  };

  return (
    <section className="relative min-h-[85svh] sm:min-h-[90svh] flex flex-col items-center justify-center pt-16 sm:pt-20 pb-16 overflow-hidden">
      <AnimatedBackground />
      <FloatingIcons />
      
      <Container className="relative z-10 w-full flex flex-col items-center justify-center px-4">
        
        {/* Giant Typographical Logo — scales for mobile */}
        <div className="relative text-center mb-4 sm:mb-6">
          <motion.h1 
            initial="hidden"
            animate="visible"
            className="text-[72px] xs:text-[90px] sm:text-[140px] md:text-[180px] lg:text-[220px] font-sans font-black leading-none tracking-tighter flex items-center justify-center"
          >
            <motion.span custom={0} variants={letterVariants} className="text-google-green">G</motion.span>
            <motion.span custom={1} variants={letterVariants} className="text-google-red">e</motion.span>
            <motion.span custom={2} variants={letterVariants} className="text-google-yellow">n</motion.span>
            <motion.span custom={3} variants={letterVariants} className="text-google-green">i</motion.span>
            <motion.span custom={4} variants={letterVariants} className="text-google-blue">u</motion.span>
            <motion.span custom={5} variants={letterVariants} className="text-google-red">s</motion.span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="absolute -bottom-6 sm:-bottom-10 md:-bottom-14 right-0 sm:right-6 md:right-10 text-xl sm:text-3xl md:text-5xl text-white/90 font-bold tracking-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]"
          >
            Online Class
          </motion.p>
        </div>

        {/* AI Chat Bar */}
        <div className="w-full mt-4 sm:mt-8 md:mt-12 z-20">
          <AiChatBar />
          <QuickActions />
        </div>

      </Container>
    </section>
  );
};
