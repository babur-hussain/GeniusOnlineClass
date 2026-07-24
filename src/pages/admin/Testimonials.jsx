import React from 'react';
import { TableToolbar } from '../../components/admin/TableToolbar';
import { DataTable } from '../../components/admin/DataTable';
import { FaStar } from 'react-icons/fa';

export const Testimonials = () => {
  const columns = [
    { header: "Reviewer", accessor: "name", render: (row) => (
      <div>
        <p className="font-bold text-text-primary mb-1">{row.name}</p>
        <p className="text-xs text-text-secondary">{row.role}</p>
      </div>
    )},
    { header: "Rating", accessor: "rating", render: (row) => (
      <div className="flex text-accent text-xs">
        {[...Array(5)].map((_, i) => <FaStar key={i} className={i < row.rating ? 'opacity-100' : 'opacity-30'} />)}
      </div>
    )},
    { header: "Testimonial Content", accessor: "content", render: (row) => (
      <p className="text-sm line-clamp-2 max-w-sm">{row.content}</p>
    )},
    { header: "Date", accessor: "date" },
    { header: "Status", accessor: "status", render: (row) => (
      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
        row.status === 'Approved' ? 'bg-success/10 text-success' : 'bg-orange-100 text-orange-600'
      }`}>
        {row.status}
      </span>
    )},
  ];

  const data = [
    { name: "Aarav Sharma", role: "JEE Topper 2025", rating: 5, content: "Genius Online Classes transformed my preparation. The faculty is amazing and the study material is top-notch.", date: "Oct 20, 2025", status: "Approved" },
    { name: "Rajesh Kumar", role: "Parent", rating: 5, content: "Very happy with the progress my daughter has made. The parent portal keeps me updated every day.", date: "Oct 18, 2025", status: "Approved" },
    { name: "Sneha Patil", role: "NEET Aspirant", rating: 4, content: "Great test series and analysis. The mock tests are very close to the actual exam pattern.", date: "Oct 15, 2025", status: "Pending" },
  ];

  return (
    <div className="space-y-6">
      <TableToolbar 
        title="Testimonial Management" 
        searchPlaceholder="Search testimonials..."
        onAdd={() => console.log('Add Testimonial')}
        addLabel="Add Testimonial"
      />
      
      <DataTable columns={columns} data={data} actions={['edit', 'delete']} />
    </div>
  );
};
