import React from 'react';
import { TableToolbar } from '../../components/admin/TableToolbar';
import { DataTable } from '../../components/admin/DataTable';

export const Batches = () => {
  const columns = [
    { header: "Batch Code", accessor: "code", render: (row) => <span className="font-bold text-primary">{row.code}</span> },
    { header: "Course", accessor: "course" },
    { header: "Timing", accessor: "timing" },
    { header: "Students", accessor: "students", render: (row) => (
      <div>
        <span className="font-bold">{row.enrolled}</span>
        <span className="text-xs text-text-secondary"> / {row.capacity}</span>
      </div>
    )},
    { header: "Primary Faculty", accessor: "faculty" },
    { header: "Status", accessor: "status", render: (row) => (
      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
        row.status === 'Active' ? 'bg-success/10 text-success' : 'bg-orange-100 text-orange-600'
      }`}>
        {row.status}
      </span>
    )},
  ];

  const data = [
    { code: "J26-A1", course: "JEE Advanced", timing: "08:00 AM - 01:00 PM", enrolled: 45, capacity: 50, faculty: "Dr. Arvind Sharma", status: "Active" },
    { code: "J26-A2", course: "JEE Advanced", timing: "04:00 PM - 08:30 PM", enrolled: 50, capacity: 50, faculty: "Mr. Rajeev Kumar", status: "Full" },
    { code: "N26-B1", course: "NEET UG", timing: "09:00 AM - 02:00 PM", enrolled: 62, capacity: 80, faculty: "Ms. Anjali Desai", status: "Active" },
    { code: "F26-C1", course: "Foundation (Cl 10)", timing: "04:30 PM - 07:30 PM", enrolled: 30, capacity: 40, faculty: "Dr. Neha Gupta", status: "Active" },
  ];

  return (
    <div className="space-y-6">
      <TableToolbar 
        title="Batch Management" 
        searchPlaceholder="Search batches..."
        onAdd={() => console.log('Add Batch')}
        addLabel="Create Batch"
      />
      
      <DataTable columns={columns} data={data} actions={['edit', 'delete']} />
    </div>
  );
};
