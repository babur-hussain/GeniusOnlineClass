import React from 'react';
import { TableToolbar } from '../../components/admin/TableToolbar';
import { DataTable } from '../../components/admin/DataTable';
import { Button } from '../../components/ui/Button';

export const Enquiries = () => {
  const columns = [
    { header: "Contact Details", accessor: "contact", render: (row) => (
      <div>
        <p className="font-bold text-text-primary mb-1">{row.name}</p>
        <p className="text-xs text-text-secondary">{row.email} | {row.phone}</p>
      </div>
    )},
    { header: "Course of Interest", accessor: "course" },
    { header: "Message", accessor: "message", render: (row) => (
      <p className="text-sm line-clamp-1 max-w-[200px]">{row.message}</p>
    )},
    { header: "Date", accessor: "date" },
    { header: "Assigned To", accessor: "assignee", render: (row) => (
      <span className="text-xs font-semibold">{row.assignee}</span>
    )},
    { header: "Status", accessor: "status", render: (row) => {
      let colorClass = "bg-danger/10 text-danger"; // New
      if (row.status === 'Resolved') colorClass = "bg-success/10 text-success";
      if (row.status === 'Follow Up') colorClass = "bg-orange-100 text-orange-600";
      
      return (
        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${colorClass}`}>
          {row.status}
        </span>
      );
    }},
    { header: "Action", accessor: "action", render: () => (
      <Button variant="outline" size="sm">Reply</Button>
    )},
  ];

  const data = [
    { name: "Rahul Verma", email: "rahul@example.com", phone: "+91 9876543210", course: "JEE Main", message: "I want to know about the batch timings for JEE Main.", date: "10 mins ago", assignee: "Unassigned", status: "New" },
    { name: "Sneha Patil", email: "sneha@example.com", phone: "+91 8765432109", course: "NEET UG", message: "What is the fee structure for 2 year program?", date: "1 hour ago", assignee: "Priya (Counselor)", status: "Follow Up" },
    { name: "Amit Singh", email: "amit@example.com", phone: "+91 7654321098", course: "Foundation", message: "Do you provide transport facility?", date: "2 hours ago", assignee: "Raj (Admin)", status: "Resolved" },
  ];

  return (
    <div className="space-y-6">
      <TableToolbar 
        title="Contact Enquiries & Leads" 
        searchPlaceholder="Search leads..."
      />
      
      <DataTable columns={columns} data={data} />
    </div>
  );
};
