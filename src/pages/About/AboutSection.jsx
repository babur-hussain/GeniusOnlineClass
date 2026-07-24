import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { Badge } from '../../components/ui/Badge';
import { Grid } from '../../components/ui/Grid';

const Counter = ({ from, to, duration = 2, suffix = '' }) => {
  const [count, setCount] = useState(from);
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, { once: true });

  useEffect(() => {
    if (inView) {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        setCount(Math.floor(progress * (to - from) + from));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [inView, from, to, duration]);

  return <span ref={nodeRef}>{count}{suffix}</span>;
};

export const AboutSection = () => {
  const stats = [
    { label: "Years Experience", value: 10, suffix: "+", color: "text-primary" },
    { label: "Happy Students", value: 5000, suffix: "+", color: "text-accent" },
    { label: "Success Rate", value: 95, suffix: "%", color: "text-success" },
    { label: "Expert Faculty", value: 200, suffix: "+", color: "text-danger" }
  ];

  return (
    <section className="py-20 bg-background overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Premium Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-large z-10">
              <img 
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Genius Institute Campus" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/50 to-transparent"></div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl -z-10"></div>
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-accent/20 rounded-full blur-3xl -z-10"></div>
          </motion.div>

          {/* Right: Content */}
          <div className="flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-4"
            >
              <Badge variant="primary" className="px-3 py-1">About Our Institute</Badge>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-h2 md:text-h1 font-heading font-bold mb-6 text-text-primary leading-tight"
            >
              Transforming Dreams <br className="hidden md:block" />
              <span className="text-gradient">Into Success</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-large-body text-text-secondary mb-10 leading-relaxed"
            >
              Founded with the vision to provide quality education and unparalleled mentorship, Genius Online Classes has been at the forefront of shaping the future of thousands of aspiring students. We believe in nurturing talent, building character, and delivering academic excellence through innovative teaching methodologies.
            </motion.p>
            
            <Grid cols={2} gap={6}>
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + (index * 0.1) }}
                  className="bg-card border border-border rounded-xl p-5 shadow-soft hover:shadow-medium transition-shadow"
                >
                  <h4 className={`text-3xl font-heading font-bold mb-1 ${stat.color}`}>
                    <Counter from={0} to={stat.value} suffix={stat.suffix} />
                  </h4>
                  <p className="text-sm font-medium text-text-secondary uppercase tracking-wider">{stat.label}</p>
                </motion.div>
              ))}
            </Grid>
          </div>
        </div>
      </Container>
    </section>
  );
};
