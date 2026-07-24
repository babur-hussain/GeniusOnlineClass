import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Container } from '../../components/ui/Container';

const Counter = ({ from, to, duration = 2, decimals = 0 }) => {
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

  return <span ref={nodeRef}>{count}</span>;
};

export const HeroStats = () => {
  const stats = [
    { label: "Happy Students", value: 50000, suffix: "+", color: "text-primary", decimals: 0 },
    { label: "Expert Faculty", value: 200, suffix: "+", color: "text-accent", decimals: 0 },
    { label: "Selections", value: 10000, suffix: "+", color: "text-success", decimals: 0 },
    { label: "Google Rating", value: 4.9, suffix: "", color: "text-danger", decimals: 1 }
  ];

  return (
    <section className="py-12 bg-card border-y border-border">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-border">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex flex-col items-center justify-center text-center px-4"
            >
              <h3 className={`text-4xl md:text-5xl font-heading font-bold mb-2 ${stat.color}`}>
                <Counter from={0} to={stat.value} decimals={stat.decimals} />
                {stat.suffix}
              </h3>
              <p className="text-text-secondary font-medium uppercase tracking-wider text-xs md:text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
