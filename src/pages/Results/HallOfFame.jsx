import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading, Subtitle } from '../../components/ui/Section';

export const HallOfFame = () => {
  const students = [
    { name: "Kavya M.", achievement: "100% Scholarship Winner", height: "h-64", bg: "bg-blue-100" },
    { name: "Suresh P.", achievement: "Perfect Attendance 2024", height: "h-48", bg: "bg-green-100" },
    { name: "Nitin B.", achievement: "Highest Mock Score", height: "h-72", bg: "bg-amber-100" },
    { name: "Ananya K.", achievement: "Olympiad Gold", height: "h-56", bg: "bg-purple-100" },
    { name: "Rajat V.", achievement: "Most Improved Student", height: "h-64", bg: "bg-pink-100" },
    { name: "Pooja D.", achievement: "State Debate Winner", height: "h-48", bg: "bg-teal-100" },
  ];

  return (
    <section className="py-24 bg-card border-t border-border">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Hall of Fame</SectionHeading>
          <Subtitle className="mx-auto">Recognizing outstanding achievements beyond academics.</Subtitle>
        </div>

        {/* CSS Column Masonry Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {students.map((student, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className={`relative rounded-2xl overflow-hidden shadow-soft group break-inside-avoid ${student.height} ${student.bg}`}
            >
              {/* Dummy Image Pattern overlay */}
              <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMTAiIGN5PSIxMCIgcj0iMiIgZmlsbD0iIzAwMCIvPjwvc3ZnPg==')]"></div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <h4 className="text-xl font-bold font-heading mb-1">{student.name}</h4>
                <p className="text-sm font-medium opacity-90">{student.achievement}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
