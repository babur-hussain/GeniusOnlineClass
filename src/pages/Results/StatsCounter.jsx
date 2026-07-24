import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { Grid } from '../../components/ui/Grid';

const AnimatedNumber = ({ from = 0, to, duration = 2, suffix = '', decimals = 0 }) => {
  const [count, setCount] = useState(from);
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView) {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        const currentCount = progress * (to - from) + from;
        setCount(decimals > 0 ? parseFloat(currentCount.toFixed(decimals)) : Math.floor(currentCount));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [inView, from, to, duration, decimals]);

  return <span ref={nodeRef}>{count}{suffix}</span>;
};

export const StatsCounter = () => {
  const stats = [
    { value: 1000, suffix: "+", label: "Students Qualified", color: "text-primary" },
    { value: 95, suffix: "%", label: "Success Rate", color: "text-success" },
    { value: 500, suffix: "+", label: "Board Distinctions", color: "text-accent" },
    { value: 250, suffix: "+", label: "Competitive Selections", color: "text-purple-500" },
    { value: 4.9, suffix: "★", label: "Google Rating", color: "text-orange-500", decimals: 1 },
    { value: 15, suffix: "+", label: "Years Experience", color: "text-danger" }
  ];

  return (
    <section className="py-16 bg-card border-b border-border -mt-8 relative z-20">
      <Container>
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-background rounded-3xl p-8 md:p-12 shadow-floating border border-border"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <h3 className={`text-3xl md:text-5xl font-heading font-bold mb-2 ${stat.color}`}>
                  <AnimatedNumber to={stat.value} suffix={stat.suffix} decimals={stat.decimals || 0} />
                </h3>
                <p className="text-text-secondary font-semibold text-xs md:text-sm uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
