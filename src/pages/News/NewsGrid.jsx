import React from 'react';
import { Container } from '../../components/ui/Container';
import { NewsCard } from './NewsCard';

export const NewsGrid = () => {
  const newsItems = [
    { id: 1, title: "Genius Students Secure Top 10 Ranks in JEE Advanced 2025", category: "Results", date: "Oct 25, 2025", excerpt: "A historic moment for the institute as 8 students secure ranks under AIR 10.", image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&q=80", isAnnouncement: true },
    { id: 2, title: "New AI-Powered Learning Module Launched for NEET Batch", category: "Technology", date: "Oct 20, 2025", excerpt: "Our new AI system will track student weaknesses and generate personalized DPPs.", image: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=600&q=80", isAnnouncement: false },
    { id: 3, title: "State Education Minister Visits Genius Headquarters", category: "Events", date: "Oct 15, 2025", excerpt: "The honorable minister felicitated our top performing students and faculties.", image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=600&q=80", isAnnouncement: false },
    { id: 4, title: "Scholarship Test Date Extended to November 10", category: "Admissions", date: "Oct 10, 2025", excerpt: "Due to high demand, the final date for applying to the Genius Scholarship Test is extended.", image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&q=80", isAnnouncement: true },
  ];

  return (
    <section className="py-16 bg-background">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {newsItems.map((news, index) => (
            <NewsCard key={news.id} news={news} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
};
