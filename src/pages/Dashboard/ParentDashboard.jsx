import React from 'react';
import { motion } from 'framer-motion';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { ChartPlaceholder } from '../../components/dashboard/ChartPlaceholder';
import { FaChartLine, FaCheckCircle, FaMoneyBillWave, FaComments } from 'react-icons/fa';

export const ParentDashboard = () => {
  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border border-border rounded-3xl p-8 flex flex-col md:flex-row justify-between items-center shadow-sm"
      >
        <div className="flex items-center gap-6 mb-6 md:mb-0">
          <div className="w-20 h-20 rounded-full bg-secondary overflow-hidden border-4 border-background shadow-md shrink-0">
            <img src="https://ui-avatars.com/api/?name=Aarav+Sharma&background=2563EB&color=fff" alt="Child" className="w-full h-full object-cover"/>
          </div>
          <div>
            <h2 className="text-2xl font-bold font-heading text-text-primary">Aarav's Academic Profile</h2>
            <p className="text-text-secondary">Class 11 - JEE Main & Advanced Batch</p>
          </div>
        </div>
        <div>
          <button className="bg-primary/10 text-primary font-bold px-4 py-2 rounded-lg hover:bg-primary/20 transition-colors">
            Switch Child Profile
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Attendance" value="85%" icon={FaCheckCircle} trend="Needs Attention" trendUp={false} colorClass="bg-orange-100 text-orange-600" />
        <StatsCard title="Overall Grade" value="B+" icon={FaChartLine} trend="Improving" trendUp={true} colorClass="bg-blue-100 text-blue-600" />
        <StatsCard title="Fee Status" value="Paid" icon={FaMoneyBillWave} colorClass="bg-green-100 text-green-600" />
        <StatsCard title="PTM Meeting" value="Scheduled" icon={FaComments} colorClass="bg-purple-100 text-purple-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard title="Academic Progress" actionLabel="Detailed Report">
          <ChartPlaceholder type="bar" height="h-64" />
        </DashboardCard>
        
        <DashboardCard title="Subject Wise Analysis">
          <ChartPlaceholder type="pie" height="h-64" />
        </DashboardCard>
      </div>

      <DashboardCard title="Teacher Feedback">
        <div className="space-y-4">
          {[
            { subject: "Physics", teacher: "Dr. Arvind Sharma", feedback: "Aarav is grasping rotational mechanics well but needs to improve calculation speed during tests." },
            { subject: "Mathematics", teacher: "Mr. Rajeev Kumar", feedback: "Excellent performance in Calculus. Need to focus more on Coordinate Geometry assignments." }
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-xl border border-border bg-background">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-sm bg-primary/10 text-primary px-2 py-1 rounded">{item.subject}</span>
                <span className="text-xs text-text-secondary font-medium">{item.teacher}</span>
              </div>
              <p className="text-sm text-text-secondary">{item.feedback}</p>
            </div>
          ))}
        </div>
      </DashboardCard>

    </div>
  );
};
