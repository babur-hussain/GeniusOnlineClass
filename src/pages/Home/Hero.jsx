import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { AiChatBar } from '../../components/ui/AiChatBar';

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
    <section className="relative min-h-[85svh] sm:min-h-[90svh] flex flex-col items-center justify-center pt-16 sm:pt-20 pb-8 overflow-hidden bg-gradient-to-b from-white via-blue-50/30 to-white">
      {/* Vibrant animated background blobs — smaller on mobile */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-5 w-48 sm:w-80 h-48 sm:h-80 bg-blue-200/40 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-32 right-5 sm:right-20 w-40 sm:w-72 h-40 sm:h-72 bg-pink-200/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-56 sm:w-96 h-56 sm:h-96 bg-yellow-100/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-32 right-1/4 w-40 sm:w-64 h-40 sm:h-64 bg-green-100/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      </div>
      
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
            className="absolute -bottom-1 sm:-bottom-4 md:-bottom-6 right-0 sm:right-6 md:right-10 text-lg sm:text-2xl md:text-4xl text-google-blue font-bold tracking-tight"
          >
            Online Class
          </motion.p>
        </div>

        {/* AI Chat Bar */}
        <div className="w-full mt-6 sm:mt-10 md:mt-16">
          <AiChatBar />
        </div>

      </Container>
    </section>
  );
};
