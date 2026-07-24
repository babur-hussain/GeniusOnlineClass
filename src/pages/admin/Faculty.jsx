import React from 'react';
import { TableToolbar } from '../../components/admin/TableToolbar';
import { DataTable } from '../../components/admin/DataTable';

export const Faculty = () => {
  const columns = [
    { header: "Faculty Name", accessor: "name", render: (row) => (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs">
          {row.name.charAt(0)}
        </div>
        <div>
          <p className="font-bold">{row.name}</p>
          <p className="text-xs text-text-secondary">{row.email}</p>
        </div>
      </div>
    )},
    { header: "Department", accessor: "department", render: (row) => (
      <span className="px-2 py-1 bg-secondary/10 rounded font-semibold text-xs text-text-primary">{row.department}</span>
    )},
    { header: "Experience", accessor: "experience" },
    { header: "Batches Assigned", accessor: "batches", render: (row) => (
      <span className="font-bold text-primary">{row.batches}</span>
    )},
  ];

  const data = [
    { name: "Dr. Arvind Sharma", email: "arvind@genius.com", department: "Physics", experience: "15 Years", batches: 4 },
    { name: "Mr. Rajeev Kumar", email: "rajeev@genius.com", department: "Mathematics", experience: "12 Years", batches: 5 },
    { name: "Dr. Neha Gupta", email: "neha@genius.com", department: "Chemistry", experience: "8 Years", batches: 3 },
    { name: "Ms. Anjali Desai", email: "anjali@genius.com", department: "Biology", experience: "10 Years", batches: 4 },
  ];

  return (
    <div className="space-y-6">
      <TableToolbar 
        title="Faculty Management" 
        searchPlaceholder="Search faculty..."
        onAdd={() => console.log('Open Add Faculty Drawer')}
        addLabel="Add Faculty"
      />
      
      <DataTable 
        columns={columns} 
        data={data} 
        actions={['edit', 'delete']} 
      />
    </div>
  );
};
