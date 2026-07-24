import React from 'react';
import { motion } from 'framer-motion';
import { animations } from '../../styles/animations';
import { Container } from './Container';

export const SectionHeading = ({ children, className = '' }) => (
  <h2 className={`text-h2 md:text-display font-heading font-bold mb-4 ${className}`}>
    {children}
  </h2>
);

export const Subtitle = ({ children, className = '' }) => (
  <p className={`text-text-secondary text-large-body mb-8 max-w-2xl ${className}`}>
    {children}
  </p>
);

export const Section = ({ children, className = '', id, containerClassName = '', animate = true }) => {
  const Wrapper = animate ? motion.section : 'section';
  const animationProps = animate ? {
    variants: animations.fadeUp,
    initial: "initial",
    whileInView: "animate",
    viewport: { once: true, margin: "-100px" }
  } : {};

  return (
    <Wrapper id={id} className={`py-16 md:py-24 ${className}`} {...animationProps}>
      <Container className={containerClassName}>
        {children}
      </Container>
    </Wrapper>
  );
};
