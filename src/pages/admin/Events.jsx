import React from 'react';
import { TableToolbar } from '../../components/admin/TableToolbar';
import { DataTable } from '../../components/admin/DataTable';

export const AdminEvents = () => {
  const columns = [
    { header: "Event Title", accessor: "title", render: (row) => (
      <p className="font-bold text-text-primary line-clamp-1">{row.title}</p>
    )},
    { header: "Date & Time", accessor: "datetime", render: (row) => (
      <div>
        <p className="font-medium text-sm">{row.date}</p>
        <p className="text-xs text-text-secondary">{row.time}</p>
      </div>
    )},
    { header: "Location", accessor: "location" },
    { header: "Registrations", accessor: "registrations", render: (row) => <span className="font-bold text-primary">{row.registrations}</span> },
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
    { title: "Mega Career Counselling Seminar 2026", date: "Nov 15, 2025", time: "10:00 AM - 02:00 PM", location: "Main Auditorium, Delhi", registrations: 450, status: "Upcoming" },
    { title: "Genius National Scholarship Test (GNST)", date: "Nov 20, 2025", time: "09:00 AM - 12:00 PM", location: "All Centers", registrations: 1200, status: "Upcoming" },
    { title: "Parent-Teacher Interaction Meet", date: "Dec 05, 2025", time: "11:00 AM onwards", location: "Mumbai Campus", registrations: 0, status: "Draft" },
    { title: "Annual Felicitation Ceremony", date: "Aug 15, 2025", time: "05:00 PM - 09:00 PM", location: "Hyatt Regency", registrations: 850, status: "Completed" },
  ];

  return (
    <div className="space-y-6">
      <TableToolbar 
        title="Event Management" 
        searchPlaceholder="Search events..."
        onAdd={() => console.log('Create Event')}
        addLabel="Create Event"
      />
      
      <DataTable columns={columns} data={data} actions={['edit', 'delete']} />
    </div>
  );
};
