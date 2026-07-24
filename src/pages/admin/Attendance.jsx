import React, { useState } from 'react';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';

export const AdminAttendance = () => {
  const [date, setDate] = useState("2025-10-25");
  
  const students = [
    { id: "GEN-001", name: "Aarav Sharma", status: "present" },
    { id: "GEN-002", name: "Priya Singh", status: "absent" },
    { id: "GEN-003", name: "Rahul Verma", status: "present" },
    { id: "GEN-004", name: "Sneha Patil", status: "leave" },
    { id: "GEN-005", name: "Amit Kumar", status: "present" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-2xl font-bold font-heading text-text-primary">Daily Attendance Entry</h2>
      </div>

      <DashboardCard>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Select label="Course" options={[{value: 'jee', label: 'JEE Advanced'}]} />
          <Select label="Batch" options={[{value: 'j26a1', label: 'J26-A1'}]} />
          <div className="flex flex-col justify-end">
            <label className="block text-sm font-bold text-text-primary mb-2">Date</label>
            <input 
              type="date" 
              value={date} 
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-secondary/5 border border-border rounded-xl px-4 h-12 outline-none focus:border-primary text-text-primary"
            />
          </div>
          <div className="flex items-end">
             <Button variant="primary" className="w-full h-12">Fetch Students</Button>
          </div>
        </div>

        <div className="overflow-x-auto border border-border rounded-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-secondary/5 border-b border-border">
                <th className="py-3 px-4 text-xs font-bold text-text-secondary uppercase">ID</th>
                <th className="py-3 px-4 text-xs font-bold text-text-secondary uppercase">Student Name</th>
                <th className="py-3 px-4 text-xs font-bold text-text-secondary uppercase text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, i) => (
                <tr key={i} className="border-b border-border hover:bg-secondary/5">
                  <td className="py-3 px-4 text-sm font-bold text-text-secondary">{student.id}</td>
                  <td className="py-3 px-4 font-bold text-text-primary">{student.name}</td>
                  <td className="py-3 px-4">
                    <div className="flex justify-center gap-2">
                      <button className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${student.status === 'present' ? 'bg-success text-white' : 'bg-secondary/10 text-text-secondary hover:bg-success/20'}`}>
                        Present
                      </button>
                      <button className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${student.status === 'absent' ? 'bg-danger text-white' : 'bg-secondary/10 text-text-secondary hover:bg-danger/20'}`}>
                        Absent
                      </button>
                      <button className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${student.status === 'leave' ? 'bg-accent text-white' : 'bg-secondary/10 text-text-secondary hover:bg-accent/20'}`}>
                        Leave
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-6 flex justify-end">
          <Button variant="primary" size="lg">Save Attendance</Button>
        </div>
      </DashboardCard>
    </div>
  );
};
