import React, { useState } from 'react';
import { TableToolbar } from '../../components/admin/TableToolbar';
import { DataTable } from '../../components/admin/DataTable';
import { useNavigate } from 'react-router-dom';

export const Students = () => {
  const navigate = useNavigate();

  const columns = [
    { header: "Enrollment ID", accessor: "id" },
    { header: "Student Name", accessor: "name", render: (row) => (
      <div>
        <p className="font-bold">{row.name}</p>
        <p className="text-xs text-text-secondary">{row.email}</p>
      </div>
    )},
    { header: "Course", accessor: "course" },
    { header: "Batch", accessor: "batch" },
    { header: "Status", accessor: "status", render: (row) => (
      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
        row.status === 'Active' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
      }`}>
        {row.status}
      </span>
    )},
  ];

  const data = [
    { id: "GEN-26-001", name: "Aarav Sharma", email: "aarav@example.com", course: "JEE Advanced", batch: "J26-A1", status: "Active" },
    { id: "GEN-26-002", name: "Priya Singh", email: "priya@example.com", course: "NEET UG", batch: "N26-B1", status: "Active" },
    { id: "GEN-26-003", name: "Rahul Verma", email: "rahul@example.com", course: "Foundation", batch: "F26-C1", status: "Inactive" },
    { id: "GEN-26-004", name: "Sneha Patil", email: "sneha@example.com", course: "JEE Main", batch: "J26-A2", status: "Active" },
    { id: "GEN-26-005", name: "Amit Kumar", email: "amit@example.com", course: "NEET UG", batch: "N26-B2", status: "Active" },
  ];

  return (
    <div className="space-y-6">
      <TableToolbar 
        title="Student Management" 
        searchPlaceholder="Search by name, ID or email..."
        onAdd={() => navigate('/admin/students/new')}
        addLabel="New Admission"
      />
      
      <DataTable 
        columns={columns} 
        data={data} 
        actions={['view', 'edit', 'delete']} 
      />
    </div>
  );
};
