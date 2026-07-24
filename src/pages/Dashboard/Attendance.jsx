import React from 'react';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { FaCalendarCheck, FaCalendarTimes, FaCalendarMinus } from 'react-icons/fa';

export const Attendance = () => {
  // Mock Calendar Generation
  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);
  const getStatus = (day) => {
    if (day % 7 === 0) return 'holiday';
    if (day === 12 || day === 24) return 'absent';
    if (day === 5) return 'leave';
    return 'present';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold font-heading text-text-primary">Attendance Record</h2>
        <select className="bg-card border border-border rounded-lg px-4 py-2 text-sm text-text-primary outline-none">
          <option>October 2025</option>
          <option>September 2025</option>
          <option>August 2025</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard title="Total Present" value="23 Days" icon={FaCalendarCheck} colorClass="bg-green-100 text-green-600" />
        <StatsCard title="Total Absent" value="2 Days" icon={FaCalendarTimes} colorClass="bg-red-100 text-red-600" />
        <StatsCard title="Leaves Taken" value="1 Day" icon={FaCalendarMinus} colorClass="bg-orange-100 text-orange-600" />
      </div>

      <DashboardCard title="Monthly Calendar View">
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-4 text-xs font-bold">
            <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-success"></div> Present</span>
            <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-danger"></div> Absent</span>
            <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-accent"></div> Leave</span>
            <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-border"></div> Holiday</span>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 md:gap-4 text-center">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="font-bold text-text-secondary text-sm py-2">{day}</div>
          ))}
          
          {/* Empty slots for starting day */}
          <div className="p-2 md:p-4"></div>
          <div className="p-2 md:p-4"></div>
          
          {daysInMonth.map(day => {
            const status = getStatus(day);
            let bgClass = "bg-background border-border text-text-primary";
            if (status === 'present') bgClass = "bg-success/10 border-success/30 text-success";
            if (status === 'absent') bgClass = "bg-danger/10 border-danger/30 text-danger";
            if (status === 'leave') bgClass = "bg-accent/10 border-accent/30 text-accent";
            if (status === 'holiday') bgClass = "bg-secondary/5 border-transparent text-text-secondary opacity-50";

            return (
              <div 
                key={day} 
                className={`p-2 md:p-4 rounded-xl border flex flex-col items-center justify-center aspect-square ${bgClass}`}
              >
                <span className="font-bold">{day}</span>
              </div>
            );
          })}
        </div>
      </DashboardCard>
    </div>
  );
};
