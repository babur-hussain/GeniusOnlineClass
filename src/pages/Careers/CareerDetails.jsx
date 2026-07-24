import React from 'react';
import { Container } from '../../components/ui/Container';

export const CareerDetails = () => {
  return (
    <article className="py-16 bg-background">
      <Container>
        <div className="max-w-4xl mx-auto bg-card border border-border p-8 md:p-12 rounded-3xl shadow-soft">
          
          <div className="mb-10 pb-10 border-b border-border">
            <h1 className="text-3xl md:text-5xl font-heading font-bold text-text-primary mb-4">Senior Physics Faculty (JEE Adv)</h1>
            <p className="text-xl text-text-secondary mb-6">Academic Department</p>
            <div className="flex flex-wrap gap-4 text-sm text-text-secondary font-medium">
              <span className="bg-secondary/5 px-3 py-1.5 rounded-md">New Delhi (On-site)</span>
              <span className="bg-secondary/5 px-3 py-1.5 rounded-md">Full-Time</span>
              <span className="bg-secondary/5 px-3 py-1.5 rounded-md">5+ Years Exp</span>
              <span className="bg-primary/10 text-primary px-3 py-1.5 rounded-md">₹15L - ₹25L PA</span>
            </div>
          </div>

          <div className="prose prose-lg prose-blue max-w-none text-text-secondary">
            <h2>Job Description</h2>
            <p>We are looking for a highly passionate and experienced Physics Faculty to lead our JEE Advanced batches. You will be responsible for delivering high-quality lectures, designing curriculum, and mentoring top-performing students to achieve under AIR 100 ranks.</p>
            
            <h2>Key Responsibilities</h2>
            <ul>
              <li>Deliver engaging lectures for Class 11, 12, and Dropper batches targeting JEE Main & Advanced.</li>
              <li>Develop comprehensive study materials, DPPs, and mock test papers.</li>
              <li>Conduct doubt-clearing sessions and provide one-on-one mentorship.</li>
              <li>Analyze student performance and provide constructive feedback.</li>
            </ul>

            <h2>Requirements</h2>
            <ul>
              <li>B.Tech/M.Tech from IIT/NIT or M.Sc in Physics from a reputed university.</li>
              <li>Minimum 5 years of teaching experience specifically for JEE Advanced.</li>
              <li>Proven track record of producing top ranks.</li>
              <li>Excellent communication skills and strong command over the subject.</li>
            </ul>

            <h2>Benefits</h2>
            <ul>
              <li>Industry-leading compensation package with performance bonuses.</li>
              <li>Comprehensive health insurance.</li>
              <li>Relocation assistance if moving to New Delhi.</li>
              <li>Supportive and intellectually stimulating work environment.</li>
            </ul>
          </div>

        </div>
      </Container>
    </article>
  );
};
