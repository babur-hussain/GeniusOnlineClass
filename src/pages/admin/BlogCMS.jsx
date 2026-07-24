import React from 'react';
import { TableToolbar } from '../../components/admin/TableToolbar';
import { DataTable } from '../../components/admin/DataTable';

export const BlogCMS = () => {
  const columns = [
    { header: "Article Title", accessor: "title", render: (row) => (
      <div>
        <p className="font-bold text-text-primary mb-1 line-clamp-1">{row.title}</p>
        <p className="text-xs text-text-secondary">{row.slug}</p>
      </div>
    )},
    { header: "Category", accessor: "category", render: (row) => (
      <span className="px-2 py-1 bg-secondary/10 rounded font-semibold text-xs text-text-primary">{row.category}</span>
    )},
    { header: "Author", accessor: "author" },
    { header: "Publish Date", accessor: "date" },
    { header: "Views", accessor: "views", render: (row) => <span className="font-bold">{row.views}</span> },
    { header: "Status", accessor: "status", render: (row) => {
      let colorClass = "bg-secondary/20 text-text-secondary"; // Draft
      if (row.status === 'Published') colorClass = "bg-success/10 text-success";
      
      return (
        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${colorClass}`}>
          {row.status}
        </span>
      );
    }},
  ];

  const data = [
    { title: "How to Crack JEE Advanced in 6 Months", slug: "/blog/crack-jee-advanced", category: "Exam Tips", author: "Dr. Arvind Sharma", date: "Oct 25, 2025", views: "1.2k", status: "Published" },
    { title: "Time Management Strategies for NEET Aspirants", slug: "/blog/neet-time-management", category: "Study Habits", author: "Ms. Anjali Desai", date: "Oct 20, 2025", views: "850", status: "Published" },
    { title: "Understanding the New Board Pattern", slug: "/blog/new-board-pattern-2026", category: "Announcements", author: "Admin Team", date: "Oct 15, 2025", views: "2.1k", status: "Published" },
    { title: "Top Engineering Colleges in India", slug: "/blog/top-engineering-colleges", category: "Career Guidance", author: "Rohan Kapoor", date: "Oct 28, 2025", views: "-", status: "Draft" },
  ];

  return (
    <div className="space-y-6">
      <TableToolbar 
        title="Blog & Articles CMS" 
        searchPlaceholder="Search articles..."
        onAdd={() => console.log('Create Post')}
        addLabel="Create Post"
      />
      
      <DataTable columns={columns} data={data} actions={['view', 'edit', 'delete']} />
    </div>
  );
};
