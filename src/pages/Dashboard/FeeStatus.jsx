import React from 'react';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { Button } from '../../components/ui/Button';
import { FaRupeeSign, FaDownload, FaHistory, FaExclamationCircle } from 'react-icons/fa';

export const FeeStatus = () => {
  const transactions = [
    { id: "TXN10045", date: "Oct 05, 2025", amount: "₹35,000", type: "Phase 1 Installment", status: "Paid", method: "UPI" },
    { id: "TXN08932", date: "Aug 12, 2025", amount: "₹10,000", type: "Admission Fee", status: "Paid", method: "Credit Card" }
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold font-heading text-text-primary">Fee Status & Payments</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard title="Total Course Fee" value="₹85,000" icon={FaRupeeSign} colorClass="bg-blue-100 text-blue-600" />
        <StatsCard title="Amount Paid" value="₹45,000" icon={FaHistory} colorClass="bg-green-100 text-green-600" />
        <StatsCard title="Pending Amount" value="₹40,000" icon={FaExclamationCircle} colorClass="bg-orange-100 text-orange-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Next Installment */}
        <div className="lg:col-span-1 space-y-6">
          <DashboardCard title="Upcoming Installment" className="border-accent/30 bg-accent/5">
            <div className="text-center py-4">
              <span className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-2 block">Phase 2 Fee</span>
              <h3 className="text-4xl font-bold font-heading text-text-primary mb-2">₹20,000</h3>
              <p className="text-danger text-sm font-bold flex justify-center items-center gap-1 mb-6">
                <FaExclamationCircle /> Due by Oct 31, 2025
              </p>
              <Button variant="primary" className="w-full">Pay Now Securely</Button>
            </div>
          </DashboardCard>
          
          <DashboardCard title="Payment Support">
            <p className="text-sm text-text-secondary mb-4">
              Facing issues with payment or need an EMI option? Reach out to our accounts department.
            </p>
            <Button variant="outline" className="w-full text-sm">Contact Accounts</Button>
          </DashboardCard>
        </div>

        {/* Transaction History */}
        <div className="lg:col-span-2">
          <DashboardCard title="Transaction History">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-background">
                    <th className="py-4 px-4 text-sm font-bold text-text-secondary uppercase">Transaction ID</th>
                    <th className="py-4 px-4 text-sm font-bold text-text-secondary uppercase">Date</th>
                    <th className="py-4 px-4 text-sm font-bold text-text-secondary uppercase">Type</th>
                    <th className="py-4 px-4 text-sm font-bold text-text-secondary uppercase">Amount</th>
                    <th className="py-4 px-4 text-sm font-bold text-text-secondary uppercase">Receipt</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((txn, i) => (
                    <tr key={i} className="border-b border-border hover:bg-secondary/5 transition-colors">
                      <td className="py-4 px-4">
                        <span className="font-bold text-text-primary text-sm">{txn.id}</span>
                        <span className="block text-[10px] text-text-secondary uppercase">{txn.method}</span>
                      </td>
                      <td className="py-4 px-4 text-sm text-text-secondary">{txn.date}</td>
                      <td className="py-4 px-4 text-sm font-medium text-text-primary">{txn.type}</td>
                      <td className="py-4 px-4 font-bold text-success">{txn.amount}</td>
                      <td className="py-4 px-4">
                        <button className="text-primary hover:text-accent transition-colors">
                          <FaDownload />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DashboardCard>
        </div>

      </div>
    </div>
  );
};
