import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading, Subtitle } from '../../components/ui/Section';
import { FacultyCard } from './FacultyCard';
import { FacultyModal } from './FacultyModal';
import { mockFaculty } from './FacultyGrid';

export const SubjectExperts = () => {
  const [selectedFaculty, setSelectedFaculty] = useState(null);

  // Group faculty by subject to show a showcase section for each
  const physicsExperts = mockFaculty.filter(f => f.subject === 'Physics').slice(0, 2);
  const mathExperts = mockFaculty.filter(f => f.subject === 'Mathematics').slice(0, 2);

  return (
    <section className="py-24 bg-card border-y border-border">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Department Heads</SectionHeading>
          <Subtitle className="mx-auto">Meet the visionary leaders driving our academic excellence.</Subtitle>
        </div>

        <div className="flex flex-col gap-16">
          {/* Physics Dept */}
          <div>
            <div className="flex items-center gap-4 mb-8 border-b border-border pb-4">
              <h3 className="text-2xl font-heading font-bold text-text-primary">Department of Physics</h3>
              <div className="h-px bg-primary/20 flex-1"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {physicsExperts.map(faculty => (
                <FacultyCard key={faculty.id} faculty={faculty} onOpenModal={setSelectedFaculty} />
              ))}
              <div className="bg-background rounded-2xl border border-dashed border-border flex flex-col items-center justify-center text-center p-6 h-[400px]">
                <div className="text-3xl text-primary font-bold mb-2">12+</div>
                <p className="text-text-secondary font-medium">Expert Physics<br/>Educators</p>
                <button className="text-primary text-sm font-bold mt-4 hover:underline">View All</button>
              </div>
            </div>
          </div>

          {/* Math Dept */}
          <div>
            <div className="flex items-center gap-4 mb-8 border-b border-border pb-4">
              <h3 className="text-2xl font-heading font-bold text-text-primary">Department of Mathematics</h3>
              <div className="h-px bg-primary/20 flex-1"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {mathExperts.map(faculty => (
                <FacultyCard key={faculty.id} faculty={faculty} onOpenModal={setSelectedFaculty} />
              ))}
              <div className="bg-background rounded-2xl border border-dashed border-border flex flex-col items-center justify-center text-center p-6 h-[400px]">
                <div className="text-3xl text-primary font-bold mb-2">15+</div>
                <p className="text-text-secondary font-medium">Expert Math<br/>Educators</p>
                <button className="text-primary text-sm font-bold mt-4 hover:underline">View All</button>
              </div>
            </div>
          </div>
        </div>
      </Container>
      
      <FacultyModal 
        isOpen={!!selectedFaculty} 
        onClose={() => setSelectedFaculty(null)} 
        faculty={selectedFaculty} 
      />
    </section>
  );
};
