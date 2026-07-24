import React from 'react';
import { TableToolbar } from '../../components/admin/TableToolbar';
import { DataTable } from '../../components/admin/DataTable';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { FaUserPlus, FaCheckCircle, FaTimesCircle, FaClock } from 'react-icons/fa';

export const Admissions = () => {
  const columns = [
    { header: "Application ID", accessor: "appId", render: (row) => <span className="font-bold text-text-secondary">{row.appId}</span> },
    { header: "Applicant Name", accessor: "name", render: (row) => (
      <div>
        <p className="font-bold">{row.name}</p>
        <p className="text-xs text-text-secondary">{row.phone}</p>
      </div>
    )},
    { header: "Applied For", accessor: "course" },
    { header: "Submission Date", accessor: "date" },
    { header: "Status", accessor: "status", render: (row) => {
      let colorClass = "bg-orange-100 text-orange-600"; // Pending
      if (row.status === 'Approved') colorClass = "bg-success/10 text-success";
      if (row.status === 'Rejected') colorClass = "bg-danger/10 text-danger";
      
      return (
        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${colorClass}`}>
          {row.status}
        </span>
      );
    }},
  ];

  const data = [
    { appId: "APP-2025-0891", name: "Suresh Menon", phone: "+91 9876543210", course: "JEE Advanced", date: "Oct 24, 2025", status: "Pending" },
    { appId: "APP-2025-0890", name: "Kritika Roy", phone: "+91 8765432109", course: "NEET UG", date: "Oct 23, 2025", status: "Approved" },
    { appId: "APP-2025-0889", name: "Mohit Das", phone: "+91 7654321098", course: "Foundation", date: "Oct 22, 2025", status: "Rejected" },
    { appId: "APP-2025-0888", name: "Riya Sharma", phone: "+91 6543210987", course: "JEE Main", date: "Oct 22, 2025", status: "Pending" },
  ];

  return (
    <div className="space-y-6">
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Total Applications" value="1,245" icon={FaUserPlus} colorClass="bg-blue-100 text-blue-600" />
        <StatsCard title="Approved" value="850" icon={FaCheckCircle} colorClass="bg-green-100 text-green-600" />
        <StatsCard title="Pending Review" value="320" icon={FaClock} colorClass="bg-orange-100 text-orange-600" />
        <StatsCard title="Rejected" value="75" icon={FaTimesCircle} colorClass="bg-red-100 text-red-600" />
      </div>

      <div className="bg-card border border-border p-6 rounded-2xl shadow-sm mt-8">
        <TableToolbar 
          title="Recent Applications" 
          searchPlaceholder="Search by name or App ID..."
          showExport={true}
        />
        
        <DataTable columns={columns} data={data} actions={['view', 'edit']} />
      </div>
    </div>
  );
};
