import React from 'react';
import { TableToolbar } from '../../components/admin/TableToolbar';
import { DataTable } from '../../components/admin/DataTable';
import { FaFilePdf, FaVideo, FaDownload } from 'react-icons/fa';

export const AdminStudyMaterial = () => {
  const columns = [
    { header: "Title", accessor: "title", render: (row) => (
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded flex items-center justify-center shrink-0 ${
          row.type === 'PDF' ? 'bg-red-100 text-red-500' : 'bg-blue-100 text-blue-500'
        }`}>
          {row.type === 'PDF' ? <FaFilePdf size={20} /> : <FaVideo size={20} />}
        </div>
        <div>
          <p className="font-bold text-text-primary line-clamp-1">{row.title}</p>
          <p className="text-xs text-text-secondary">{row.type} • {row.size}</p>
        </div>
      </div>
    )},
    { header: "Subject", accessor: "subject", render: (row) => <span className="font-semibold">{row.subject}</span> },
    { header: "Target Batches", accessor: "batches" },
    { header: "Uploaded By", accessor: "uploadedBy" },
    { header: "Upload Date", accessor: "date" },
    { header: "Downloads", accessor: "downloads", render: (row) => (
      <span className="flex items-center gap-1 font-bold"><FaDownload size={10} className="text-primary"/> {row.downloads}</span>
    )},
  ];

  const data = [
    { title: "Kinematics Notes (Chapter 3)", type: "PDF", size: "2.4 MB", subject: "Physics", batches: "J26-A1, J26-A2", uploadedBy: "Dr. Arvind Sharma", date: "Oct 22, 2025", downloads: 450 },
    { title: "Lecture 14: Thermodynamics Laws", type: "Video", size: "1h 45m", subject: "Physics", batches: "J26-A1", uploadedBy: "Dr. Arvind Sharma", date: "Oct 21, 2025", downloads: 320 },
    { title: "Mole Concept Mind Map", type: "PDF", size: "1.1 MB", subject: "Chemistry", batches: "All NEET", uploadedBy: "Dr. Neha Gupta", date: "Oct 20, 2025", downloads: 680 },
    { title: "Integration Formulas Cheat Sheet", type: "PDF", size: "0.5 MB", subject: "Mathematics", batches: "All JEE", uploadedBy: "Mr. Rajeev Kumar", date: "Oct 18, 2025", downloads: 890 },
  ];

  return (
    <div className="space-y-6">
      <TableToolbar 
        title="Study Material CMS" 
        searchPlaceholder="Search materials..."
        onAdd={() => console.log('Upload Material')}
        addLabel="Upload Material"
      />
      
      <DataTable columns={columns} data={data} actions={['edit', 'delete']} />
    </div>
  );
};
