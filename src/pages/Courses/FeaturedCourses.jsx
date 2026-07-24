import React, { useState } from 'react';
import { Container } from '../../components/ui/Container';
import { SectionHeading, Subtitle } from '../../components/ui/Section';
import { CourseCard } from './CourseCard';
import { CourseModal } from './CourseModal';

// Mock Data
export const mockCourses = [
  { id: 1, name: "JEE Main & Advanced Complete Course", category: "Competitive", description: "Comprehensive 2-year program for class 11 students aiming for IITs.", duration: "2 Years", batchSize: 40, startDate: "April 10, 2026", facultyCount: 8, fee: "₹1,20,000", image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&q=80", featured: true },
  { id: 2, name: "NEET UG Target Batch", category: "Competitive", description: "Intensive 1-year program for class 12 and drop-outs focusing on medical entrances.", duration: "1 Year", batchSize: 35, startDate: "May 05, 2026", facultyCount: 6, fee: "₹85,000", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80", featured: true },
  { id: 3, name: "Class 10 Board Excellence", category: "Academic", description: "Complete syllabus coverage with extensive practice for 10th boards.", duration: "10 Months", batchSize: 30, startDate: "June 01, 2026", facultyCount: 5, fee: "₹35,000", image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=80", featured: true },
  { id: 4, name: "Class 12 Science PCM/PCB", category: "Academic", description: "Expert guidance for class 12 board exams along with competitive foundation.", duration: "1 Year", batchSize: 40, startDate: "April 15, 2026", facultyCount: 6, fee: "₹45,000", image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&q=80" },
  { id: 5, name: "Olympiad Foundation Batch", category: "Foundation", description: "Build strong concepts early on for Class 8 and 9 students.", duration: "1 Year", batchSize: 25, startDate: "May 20, 2026", facultyCount: 4, fee: "₹30,000", image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80" },
  { id: 6, name: "CUET Crash Course", category: "Crash Course", description: "Fast-track 2-month revision for central universities entrance.", duration: "2 Months", batchSize: 50, startDate: "After Boards", facultyCount: 5, fee: "₹15,000", image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80" }
];

export const FeaturedCourses = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const featured = mockCourses.filter(c => c.featured);

  return (
    <section className="py-24 bg-background">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Featured Programs</SectionHeading>
          <Subtitle className="mx-auto">Our most popular and highly-rated courses.</Subtitle>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((course) => (
            <CourseCard key={course.id} course={course} onOpenModal={setSelectedCourse} />
          ))}
        </div>
      </Container>
      
      <CourseModal 
        isOpen={!!selectedCourse} 
        onClose={() => setSelectedCourse(null)} 
        course={selectedCourse} 
      />
    </section>
  );
};
