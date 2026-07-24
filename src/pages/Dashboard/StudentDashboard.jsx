import React from 'react';
import { motion } from 'framer-motion';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { ChartPlaceholder } from '../../components/dashboard/ChartPlaceholder';
import { FaGraduationCap, FaCheckCircle, FaClipboardList, FaBell, FaFilePdf, FaVideo } from 'react-icons/fa';

export const StudentDashboard = () => {
  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary to-accent rounded-3xl p-8 text-white flex justify-between items-center shadow-lg"
      >
        <div>
          <h2 className="text-3xl font-bold font-heading mb-2">Welcome back, Aarav!</h2>
          <p className="text-white/90">You have 2 pending assignments and 1 upcoming test this week.</p>
        </div>
        <div className="hidden md:block w-32 h-32 opacity-20 relative">
           {/* Decorative shape */}
           <div className="absolute inset-0 bg-white rounded-full blur-2xl"></div>
        </div>
      </motion.div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Overall Attendance" value="85%" icon={FaCheckCircle} trend="2%" trendUp={true} colorClass="bg-green-100 text-green-600" />
        <StatsCard title="Current Rank" value="12" icon={FaGraduationCap} trend="3 positions" trendUp={true} colorClass="bg-blue-100 text-blue-600" />
        <StatsCard title="Assignments Pending" value="2" icon={FaClipboardList} colorClass="bg-orange-100 text-orange-600" />
        <StatsCard title="Recent Test Score" value="184/300" icon={FaFilePdf} trend="4%" trendUp={false} colorClass="bg-purple-100 text-purple-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Performance Graph */}
        <div className="lg:col-span-2">
          <DashboardCard title="Performance Trends (Last 5 Tests)" actionLabel="View All Results">
            <ChartPlaceholder type="line" height="h-72" />
          </DashboardCard>
        </div>

        {/* Upcoming Classes */}
        <div>
          <DashboardCard title="Today's Schedule" actionLabel="Full Calendar" className="h-full">
            <div className="space-y-4">
              {[
                { subject: "Physics", topic: "Rotational Mechanics", time: "10:00 AM - 11:30 AM", type: "Live Class", icon: FaVideo },
                { subject: "Chemistry", topic: "Chemical Bonding", time: "12:00 PM - 01:30 PM", type: "Offline", icon: FaGraduationCap },
                { subject: "Maths", topic: "Integration Test", time: "03:00 PM - 04:00 PM", type: "Test", icon: FaClipboardList }
              ].map((cls, i) => (
                <div key={i} className="flex gap-4 p-3 rounded-xl hover:bg-secondary/5 transition-colors border border-transparent hover:border-border">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <cls.icon size={16} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-text-primary">{cls.subject}</h4>
                    <p className="text-xs text-text-secondary">{cls.topic}</p>
                    <p className="text-xs font-semibold text-primary mt-1">{cls.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>
      </div>

      {/* Notices */}
      <DashboardCard title="Recent Announcements" actionLabel="View Notice Board">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map(i => (
            <div key={i} className="bg-background border border-border p-4 rounded-xl flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center shrink-0">
                <FaBell />
              </div>
              <div>
                <h4 className="font-bold text-sm text-text-primary">Phase 2 Test Series Registration Open</h4>
                <p className="text-xs text-text-secondary mt-1">Please register before 25th October to avoid late fees.</p>
                <span className="text-xs text-primary font-bold mt-2 block">2 hours ago</span>
              </div>
            </div>
          ))}
        </div>
      </DashboardCard>

    </div>
  );
};
