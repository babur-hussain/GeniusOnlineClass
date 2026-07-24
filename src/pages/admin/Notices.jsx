import React from 'react';
import { TableToolbar } from '../../components/admin/TableToolbar';
import { DataTable } from '../../components/admin/DataTable';
import { FaThumbtack } from 'react-icons/fa';

export const AdminNotices = () => {
  const columns = [
    { header: "Notice Title", accessor: "title", render: (row) => (
      <div className="flex items-center gap-2">
        {row.isPinned && <FaThumbtack className="text-accent" size={12} />}
        <p className="font-bold text-text-primary line-clamp-1">{row.title}</p>
      </div>
    )},
    { header: "Category", accessor: "category", render: (row) => (
      <span className="px-2 py-1 bg-secondary/10 rounded font-semibold text-xs text-text-primary">{row.category}</span>
    )},
    { header: "Target Audience", accessor: "audience" },
    { header: "Publish Date", accessor: "date" },
    { header: "Expiry Date", accessor: "expiry" },
    { header: "Status", accessor: "status", render: (row) => (
      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
        row.status === 'Active' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
      }`}>
        {row.status}
      </span>
    )},
  ];

  const data = [
    { title: "Revised Schedule for Pre-Board Examinations", category: "Exam Schedule", audience: "Class 10 & 12", date: "Oct 28, 2025", expiry: "Nov 15, 2025", isPinned: true, status: "Active" },
    { title: "Diwali Holidays Announcement", category: "Holiday", audience: "Everyone", date: "Oct 25, 2025", expiry: "Nov 06, 2025", isPinned: true, status: "Active" },
    { title: "Last Date for Phase 2 Admission Fee Submission", category: "Admission", audience: "Phase 2 Students", date: "Oct 20, 2025", expiry: "Nov 01, 2025", isPinned: false, status: "Active" },
    { title: "Scholarship Test Results Declared", category: "Scholarship", audience: "Applicants", date: "Oct 15, 2025", expiry: "Oct 31, 2025", isPinned: false, status: "Expired" },
  ];

  return (
    <div className="space-y-6">
      <TableToolbar 
        title="Notice Board Management" 
        searchPlaceholder="Search notices..."
        onAdd={() => console.log('Create Notice')}
        addLabel="Create Notice"
      />
      
      <DataTable columns={columns} data={data} actions={['edit', 'delete']} />
    </div>
  );
};
