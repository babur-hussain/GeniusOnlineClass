import React from 'react';
import { Container } from '../../components/ui/Container';
import { EventCard } from './EventCard';

export const EventsGrid = () => {
  const upcomingEvents = [
    { id: 1, title: "Mega Career Counselling Seminar 2026", month: "NOV", day: "15", time: "10:00 AM - 02:00 PM", location: "Main Auditorium, Delhi Branch", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80", isUpcoming: true },
    { id: 2, title: "Genius National Scholarship Test (GNST)", month: "NOV", day: "20", time: "09:00 AM - 12:00 PM", location: "All Centers (Offline & Online)", image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80", isUpcoming: true },
    { id: 3, title: "Parent-Teacher Interaction Meet", month: "DEC", day: "05", time: "11:00 AM onwards", location: "Mumbai Campus", image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80", isUpcoming: true },
  ];

  return (
    <section className="py-16 bg-background">
      <Container>
        <h2 className="text-2xl font-bold font-heading text-text-primary mb-8 border-b border-border pb-4">Upcoming Events</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingEvents.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
};
