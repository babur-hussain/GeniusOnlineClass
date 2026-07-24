import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch } from 'react-icons/fa';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';
import { CourseCard } from './CourseCard';
import { CourseModal } from './CourseModal';
import { mockCourses } from './FeaturedCourses';

export const CourseGrid = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filters = ["All", "Academic", "Competitive", "Foundation", "Crash Course"];

  const filteredCourses = mockCourses.filter(course => {
    const matchesFilter = activeFilter === "All" || course.category === activeFilter;
    const matchesSearch = course.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section className="py-24 bg-card border-y border-border">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <SectionHeading className="mb-0">All Courses</SectionHeading>
          
          <div className="relative w-full md:w-80">
            <input 
              type="text" 
              placeholder="Search courses..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-background border border-border rounded-full py-3 px-5 pl-12 text-sm text-text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
            <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-text-secondary" />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-10">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeFilter === filter 
                ? "bg-primary text-white shadow-md" 
                : "bg-background border border-border text-text-secondary hover:border-primary hover:text-primary"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filteredCourses.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} onOpenModal={setSelectedCourse} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-20 bg-background rounded-2xl border border-dashed border-border">
            <p className="text-text-secondary text-lg">No courses found matching your criteria.</p>
          </div>
        )}
      </Container>
      
      <CourseModal 
        isOpen={!!selectedCourse} 
        onClose={() => setSelectedCourse(null)} 
        course={selectedCourse} 
      />
    </section>
  );
};
