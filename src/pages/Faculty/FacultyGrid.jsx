import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';
import { FacultyCard } from './FacultyCard';
import { FacultyModal } from './FacultyModal';

export const mockFaculty = [
  { id: 1, name: "Dr. Sandeep Maheshwari", subject: "Physics", qualification: "Ph.D., IIT Kanpur", experience: "15 Years", rating: "4.9", languages: ["English", "Hindi"], achievements: ["Mentored 50+ Top 100 AIR", "Author of Advanced Physics"], specialization: ["Mechanics", "Electromagnetism"], image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80" },
  { id: 2, name: "Dr. Ritu Sharma", subject: "Chemistry", qualification: "M.Sc., Ph.D.", experience: "12 Years", rating: "4.8", languages: ["English"], achievements: ["Best Teacher Award 2022", "100+ selections in NEET"], specialization: ["Organic Chemistry", "Physical Chemistry"], image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80" },
  { id: 3, name: "Mr. Vikram Singh", subject: "Mathematics", qualification: "B.Tech, IIT Delhi", experience: "10 Years", rating: "4.9", languages: ["English", "Hindi"], achievements: ["100% scorer in JEE Math", "Creator of MathTricks"], specialization: ["Calculus", "Algebra"], image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
  { id: 4, name: "Dr. Ananya Roy", subject: "Biology", qualification: "MBBS, MD", experience: "8 Years", rating: "4.7", languages: ["English", "Bengali"], achievements: ["Gold Medalist", "Medical Research Fellow"], specialization: ["Human Physiology", "Genetics"], image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
  { id: 5, name: "Mr. Sameer Desai", subject: "Physics", qualification: "M.Tech, NIT Surathkal", experience: "9 Years", rating: "4.8", languages: ["English", "Hindi", "Gujarati"], achievements: ["Taught 5000+ Students", "Olympiad Expert"], specialization: ["Optics", "Modern Physics"], image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { id: 6, name: "Ms. Kavita Jain", subject: "Mathematics", qualification: "M.Sc. Mathematics", experience: "11 Years", rating: "4.9", languages: ["English", "Hindi"], achievements: ["CBSE Board Evaluator", "Perfect Scorer Mentor"], specialization: ["Trigonometry", "Coordinate Geometry"], image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80" }
];

export const FacultyGrid = () => {
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Physics", "Chemistry", "Mathematics", "Biology"];

  const filteredFaculty = mockFaculty.filter(fac => 
    activeFilter === "All" || fac.subject === activeFilter
  );

  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <SectionHeading className="mb-0">Our Core Faculty</SectionHeading>
          
          {/* Filters */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeFilter === filter 
                  ? "bg-primary text-white shadow-md" 
                  : "bg-card border border-border text-text-secondary hover:border-primary hover:text-primary"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredFaculty.map((faculty) => (
              <FacultyCard key={faculty.id} faculty={faculty} onOpenModal={setSelectedFaculty} />
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
      
      <FacultyModal 
        isOpen={!!selectedFaculty} 
        onClose={() => setSelectedFaculty(null)} 
        faculty={selectedFaculty} 
      />
    </section>
  );
};
