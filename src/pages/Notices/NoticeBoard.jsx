import React, { useState } from 'react';
import { Container } from '../../components/ui/Container';
import { NoticeCard } from './NoticeCard';
import { FaSearch } from 'react-icons/fa';

export const NoticeBoard = () => {
  const [filter, setFilter] = useState("All");

  const notices = [
    { id: 1, title: "Revised Schedule for Pre-Board Examinations (Class 10 & 12)", category: "Exam Schedule", date: "Oct 28, 2025", desc: "Please find the attached PDF for the revised pre-board dates and syllabus coverage.", isPinned: true },
    { id: 2, title: "Diwali Holidays Announcement", category: "Holiday", date: "Oct 25, 2025", desc: "Institute will remain closed from Nov 1 to Nov 5 on account of Diwali.", isPinned: false },
    { id: 3, title: "Last Date for Phase 2 Admission Fee Submission", category: "Admission", date: "Oct 20, 2025", desc: "A gentle reminder that the deadline for fee submission for Phase 2 is Oct 31.", isPinned: false },
    { id: 4, title: "Scholarship Test Results Declared", category: "Scholarship", date: "Oct 15, 2025", desc: "Results for the GNST held on Oct 10 have been published. Check your portals.", isPinned: false },
    { id: 5, title: "New Transport Routes Added for Noida Sector", category: "Circular", date: "Oct 10, 2025", desc: "Two new buses added. Contact transport department for route details.", isPinned: false },
  ];

  const categories = ["All", "Exam Schedule", "Holiday", "Admission", "Scholarship", "Circular"];
  const filteredNotices = filter === "All" ? notices : notices.filter(n => n.category === filter);

  return (
    <section className="py-16 bg-background min-h-screen">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                  filter === cat ? 'bg-primary text-white' : 'bg-card border border-border text-text-secondary hover:border-primary hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <input 
              type="text" 
              placeholder="Search notices..." 
              className="w-full bg-card border border-border rounded-full pl-10 pr-4 py-2 text-sm outline-none focus:border-primary"
            />
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary text-sm" />
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotices.map((notice, index) => (
            <NoticeCard key={notice.id} notice={notice} index={index} />
          ))}
        </div>

        {filteredNotices.length === 0 && (
          <div className="text-center py-20 text-text-secondary">
            No notices found for this category.
          </div>
        )}
      </Container>
    </section>
  );
};
