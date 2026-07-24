import React from 'react';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';
import { JobCard } from './JobCard';

export const JobGrid = () => {
  const jobs = [
    { id: 1, title: "Senior Physics Faculty (JEE Adv)", department: "Academic", location: "New Delhi (On-site)", type: "Full-Time", experience: "5+ Years", salary: "₹15L - ₹25L PA", posted: "2 days ago" },
    { id: 2, title: "Frontend React Developer", department: "Engineering", location: "Remote", type: "Full-Time", experience: "3-5 Years", salary: "Competitive", posted: "1 week ago" },
    { id: 3, title: "Student Counsellor", department: "Admissions", location: "Mumbai (On-site)", type: "Full-Time", experience: "1-3 Years", salary: "₹4L - ₹6L PA", posted: "Just now" },
    { id: 4, title: "Digital Marketing Manager", department: "Marketing", location: "Bangalore (Hybrid)", type: "Full-Time", experience: "4+ Years", salary: "Competitive", posted: "3 days ago" }
  ];

  return (
    <section className="py-24 bg-card border-y border-border">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Open Positions</SectionHeading>
        </div>
        
        <div className="max-w-5xl mx-auto flex flex-col gap-6">
          {jobs.map((job, index) => (
            <JobCard key={job.id} job={job} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
};
