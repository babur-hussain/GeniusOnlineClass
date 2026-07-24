import React, { useState } from 'react';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { FaBullhorn, FaThumbtack } from 'react-icons/fa';

export const NoticeBoard = () => {
  const notices = [
    { id: 1, title: "Diwali Holidays Announcement", date: "Oct 25, 2025", desc: "Classes will remain suspended from Nov 1 to Nov 5 on account of Diwali.", isPinned: true },
    { id: 2, title: "Revision Classes Schedule", date: "Oct 22, 2025", desc: "Special revision classes for Physics will be held this weekend.", isPinned: true },
    { id: 3, title: "Phase 2 Fee Reminder", date: "Oct 20, 2025", desc: "Last date to submit Phase 2 installment is Oct 31, 2025.", isPinned: false },
    { id: 4, title: "Monthly Mock Test Results", date: "Oct 18, 2025", desc: "Results for MMT-4 have been published. Check the results section.", isPinned: false }
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold font-heading text-text-primary">Notice Board</h2>

      <DashboardCard title="All Notices">
        <div className="space-y-4">
          {notices.map(notice => (
            <div key={notice.id} className={`p-5 rounded-2xl border ${notice.isPinned ? 'bg-accent/5 border-accent/20' : 'bg-background border-border'} relative overflow-hidden group`}>
              
              {notice.isPinned && (
                <div className="absolute top-0 right-0 w-10 h-10 bg-accent/10 flex items-center justify-center rounded-bl-2xl text-accent text-sm">
                  <FaThumbtack />
                </div>
              )}

              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${notice.isPinned ? 'bg-accent text-white' : 'bg-primary/10 text-primary'}`}>
                  <FaBullhorn />
                </div>
                <div>
                  <h4 className="font-bold text-text-primary mb-1 pr-6">{notice.title}</h4>
                  <p className="text-sm text-text-secondary mb-2">{notice.desc}</p>
                  <span className="text-xs font-bold text-primary">{notice.date}</span>
                </div>
              </div>

            </div>
          ))}
        </div>
      </DashboardCard>
    </div>
  );
};
