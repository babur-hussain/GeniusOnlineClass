import React from 'react';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { ChartPlaceholder } from '../../components/dashboard/ChartPlaceholder';
import { FaUserGraduate, FaUserTie, FaMoneyBillWave, FaChartLine, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

export const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-2">
        <div>
          <h2 className="text-2xl font-bold font-heading text-text-primary">Institute Overview</h2>
          <p className="text-sm text-text-secondary">Here's what's happening at Genius today.</p>
        </div>
        <div className="flex gap-2">
          <select className="bg-card border border-border rounded-lg px-4 py-2 text-sm outline-none">
            <option>Today</option>
            <option>This Week</option>
            <option>This Month</option>
            <option>This Year</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Active Students" value="2,450" icon={FaUserGraduate} trend="12%" trendUp={true} colorClass="bg-blue-100 text-blue-600" />
        <StatsCard title="Total Faculty" value="124" icon={FaUserTie} trend="2" trendUp={true} colorClass="bg-purple-100 text-purple-600" />
        <StatsCard title="Revenue (MTD)" value="₹1.2Cr" icon={FaMoneyBillWave} trend="5%" trendUp={true} colorClass="bg-green-100 text-green-600" />
        <StatsCard title="Avg. Attendance" value="92%" icon={FaChartLine} trend="1%" trendUp={false} colorClass="bg-orange-100 text-orange-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <DashboardCard title="Revenue & Admissions Growth" actionLabel="Full Report">
            <ChartPlaceholder type="line" height="h-72" />
          </DashboardCard>
        </div>
        
        <div>
          <DashboardCard title="Quick Actions" className="h-full">
            <div className="space-y-3">
              {[
                { label: "New Admission", icon: FaUserGraduate },
                { label: "Collect Fee", icon: FaMoneyBillWave },
                { label: "Mark Attendance", icon: FaCheckCircle },
                { label: "Send Notice", icon: FaExclamationCircle }
              ].map((action, i) => (
                <button key={i} className="w-full flex items-center justify-between p-3 rounded-xl border border-border hover:border-primary/50 hover:bg-secondary/5 transition-colors group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center text-text-secondary group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                      <action.icon size={14} />
                    </div>
                    <span className="font-bold text-sm text-text-primary">{action.label}</span>
                  </div>
                  <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </button>
              ))}
            </div>
          </DashboardCard>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard title="Recent Enquiries">
          <table className="w-full text-left border-collapse">
            <tbody>
              {[
                { name: "Rahul Verma", course: "JEE Main", status: "Hot", date: "10 mins ago" },
                { name: "Sneha Patil", course: "NEET UG", status: "Follow Up", date: "1 hour ago" },
                { name: "Amit Singh", course: "Foundation", status: "New", date: "2 hours ago" },
              ].map((lead, i) => (
                <tr key={i} className="border-b border-border last:border-0">
                  <td className="py-3">
                    <p className="font-bold text-sm text-text-primary">{lead.name}</p>
                    <p className="text-xs text-text-secondary">{lead.course}</p>
                  </td>
                  <td className="py-3 text-right">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${lead.status === 'Hot' ? 'bg-danger/10 text-danger' : lead.status === 'New' ? 'bg-success/10 text-success' : 'bg-orange-100 text-orange-600'}`}>{lead.status}</span>
                    <p className="text-xs text-text-secondary mt-1">{lead.date}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </DashboardCard>

        <DashboardCard title="Fee Defaulters (Critical)">
           <table className="w-full text-left border-collapse">
            <tbody>
              {[
                { name: "Vikram Yadav", batch: "J24-A1", amount: "₹25,000", days: "15 Days" },
                { name: "Pooja Sharma", batch: "N24-B2", amount: "₹18,000", days: "12 Days" },
                { name: "Karan Johar", batch: "F25-C1", amount: "₹12,000", days: "8 Days" },
              ].map((defaulter, i) => (
                <tr key={i} className="border-b border-border last:border-0">
                  <td className="py-3">
                    <p className="font-bold text-sm text-text-primary">{defaulter.name}</p>
                    <p className="text-xs text-text-secondary">Batch: {defaulter.batch}</p>
                  </td>
                  <td className="py-3 text-right">
                    <p className="font-bold text-sm text-danger">{defaulter.amount}</p>
                    <p className="text-xs text-text-secondary mt-1">Overdue: {defaulter.days}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </DashboardCard>
      </div>

    </div>
  );
};
