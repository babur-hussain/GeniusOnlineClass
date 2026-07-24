import React from 'react';
import { TableToolbar } from '../../components/admin/TableToolbar';
import { DataTable } from '../../components/admin/DataTable';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { FaRupeeSign, FaDownload, FaHistory, FaExclamationCircle } from 'react-icons/fa';

export const Fees = () => {
  const columns = [
    { header: "Transaction ID", accessor: "txnId", render: (row) => <span className="font-bold text-text-secondary text-xs">{row.txnId}</span> },
    { header: "Student", accessor: "student", render: (row) => (
      <div>
        <p className="font-bold">{row.student}</p>
        <p className="text-xs text-text-secondary">{row.enrollmentId}</p>
      </div>
    )},
    { header: "Fee Type", accessor: "type" },
    { header: "Amount", accessor: "amount", render: (row) => <span className="font-bold text-success">{row.amount}</span> },
    { header: "Date", accessor: "date" },
    { header: "Payment Mode", accessor: "mode" },
    { header: "Receipt", accessor: "receipt", render: () => (
      <button className="text-primary hover:text-accent transition-colors"><FaDownload /></button>
    )},
  ];

  const data = [
    { txnId: "TXN-25-1045", student: "Aarav Sharma", enrollmentId: "GEN-26-001", type: "Phase 2 Installment", amount: "₹35,000", date: "Oct 25, 2025", mode: "UPI" },
    { txnId: "TXN-25-1044", student: "Priya Singh", enrollmentId: "GEN-26-002", type: "Admission Fee", amount: "₹10,000", date: "Oct 24, 2025", mode: "Credit Card" },
    { txnId: "TXN-25-1043", student: "Rahul Verma", enrollmentId: "GEN-26-003", type: "Full Course Fee", amount: "₹85,000", date: "Oct 24, 2025", mode: "Net Banking" },
    { txnId: "TXN-25-1042", student: "Sneha Patil", enrollmentId: "GEN-26-004", type: "Phase 1 Installment", amount: "₹30,000", date: "Oct 23, 2025", mode: "Cash" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard title="Total Collection (MTD)" value="₹12.5L" icon={FaRupeeSign} colorClass="bg-green-100 text-green-600" />
        <StatsCard title="Today's Collection" value="₹1.3L" icon={FaHistory} colorClass="bg-blue-100 text-blue-600" />
        <StatsCard title="Overdue Pending Fees" value="₹4.2L" icon={FaExclamationCircle} colorClass="bg-red-100 text-red-600" />
      </div>

      <div className="bg-card border border-border p-6 rounded-2xl shadow-sm mt-8">
        <TableToolbar 
          title="Recent Transactions" 
          searchPlaceholder="Search by TXN ID or Student Name..."
          onAdd={() => console.log('Collect Fee')}
          addLabel="Collect Fee"
          showExport={true}
        />
        
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  );
};
