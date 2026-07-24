import React from 'react';
import { TableToolbar } from '../../components/admin/TableToolbar';
import { DataTable } from '../../components/admin/DataTable';

export const Examinations = () => {
  const columns = [
    { header: "Exam Name", accessor: "name", render: (row) => (
      <div>
        <p className="font-bold">{row.name}</p>
        <p className="text-xs text-text-secondary">{row.type}</p>
      </div>
    )},
    { header: "Target Batch", accessor: "batch" },
    { header: "Date & Time", accessor: "datetime", render: (row) => (
      <div>
        <p className="font-medium text-sm">{row.date}</p>
        <p className="text-xs text-text-secondary">{row.time}</p>
      </div>
    )},
    { header: "Max Marks", accessor: "marks", render: (row) => <span className="font-bold">{row.marks}</span> },
    { header: "Status", accessor: "status", render: (row) => {
      let colorClass = "bg-orange-100 text-orange-600"; // Upcoming
      if (row.status === 'Completed') colorClass = "bg-success/10 text-success";
      if (row.status === 'Draft') colorClass = "bg-secondary/20 text-text-secondary";
      
      return (
        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${colorClass}`}>
          {row.status}
        </span>
      );
    }},
  ];

  const data = [
    { name: "Phase 2 Major Test", type: "Full Syllabus", batch: "J26-A1, J26-A2", date: "Nov 15, 2025", time: "09:00 AM - 12:00 PM", marks: 300, status: "Upcoming" },
    { name: "Weekly Part Test 5", type: "Part Syllabus", batch: "All JEE Batches", date: "Oct 28, 2025", time: "02:00 PM - 05:00 PM", marks: 100, status: "Draft" },
    { name: "Phase 1 Major Test", type: "Full Syllabus", batch: "J26-A1, J26-A2", date: "Oct 15, 2025", time: "09:00 AM - 12:00 PM", marks: 300, status: "Completed" },
    { name: "Monthly Mock Test 1", type: "Full Syllabus", batch: "All NEET Batches", date: "Sep 25, 2025", time: "10:00 AM - 01:20 PM", marks: 720, status: "Completed" },
  ];

  return (
    <div className="space-y-6">
      <TableToolbar 
        title="Examination Management" 
        searchPlaceholder="Search exams..."
        onAdd={() => console.log('Create Exam')}
        addLabel="Create Exam"
      />
      
      <DataTable columns={columns} data={data} actions={['edit', 'delete']} />
    </div>
  );
};
