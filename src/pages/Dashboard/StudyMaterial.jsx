import React, { useState } from 'react';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { FaFilePdf, FaVideo, FaSearch, FaBookmark, FaRegBookmark, FaDownload } from 'react-icons/fa';

export const StudyMaterial = () => {
  const [filter, setFilter] = useState('All');
  
  const materials = [
    { id: 1, title: "Kinematics Notes (Chapter 3)", subject: "Physics", type: "pdf", size: "2.4 MB", date: "Oct 22", bookmarked: true },
    { id: 2, title: "Lecture 14: Thermodynamics Laws", subject: "Physics", type: "video", duration: "1h 45m", date: "Oct 21", bookmarked: false },
    { id: 3, title: "Mole Concept Mind Map", subject: "Chemistry", type: "pdf", size: "1.1 MB", date: "Oct 20", bookmarked: true },
    { id: 4, title: "Integration Formulas Cheat Sheet", subject: "Maths", type: "pdf", size: "0.5 MB", date: "Oct 18", bookmarked: false },
    { id: 5, title: "Lecture 8: Permutation & Combination", subject: "Maths", type: "video", duration: "2h 10m", date: "Oct 15", bookmarked: false },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-2xl font-bold font-heading text-text-primary">Study Material</h2>
        
        <div className="flex items-center bg-card border border-border rounded-full px-4 py-2 w-full md:w-80">
          <FaSearch className="text-text-secondary text-sm mr-2" />
          <input 
            type="text" 
            placeholder="Search notes, videos..." 
            className="bg-transparent border-none outline-none text-sm w-full text-text-primary"
          />
        </div>
      </div>

      <div className="flex gap-2 border-b border-border pb-4 overflow-x-auto no-scrollbar">
        {['All', 'Physics', 'Chemistry', 'Maths', 'Videos', 'PDFs', 'Bookmarks'].map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${
              filter === cat 
              ? 'bg-primary text-white' 
              : 'bg-card border border-border text-text-secondary hover:bg-secondary/5'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {materials.map(item => (
          <div key={item.id} className="bg-card border border-border p-6 rounded-2xl hover:shadow-medium transition-shadow group flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                item.type === 'pdf' ? 'bg-red-100 text-red-500' : 'bg-blue-100 text-blue-500'
              }`}>
                {item.type === 'pdf' ? <FaFilePdf size={24} /> : <FaVideo size={24} />}
              </div>
              <button className="text-text-secondary hover:text-accent transition-colors">
                {item.bookmarked ? <FaBookmark className="text-accent" /> : <FaRegBookmark />}
              </button>
            </div>
            
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-secondary mb-1">{item.subject}</span>
            <h4 className="font-bold text-text-primary mb-4 line-clamp-2">{item.title}</h4>
            
            <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
              <span className="text-xs text-text-secondary">{item.date} • {item.type === 'pdf' ? item.size : item.duration}</span>
              <button className="w-8 h-8 rounded-full bg-secondary/5 hover:bg-primary/10 flex items-center justify-center text-primary transition-colors">
                <FaDownload size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
