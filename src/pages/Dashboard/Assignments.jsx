import React from 'react';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { Button } from '../../components/ui/Button';
import { FaClock, FaCheckCircle, FaCloudUploadAlt, FaFilePdf } from 'react-icons/fa';

export const Assignments = () => {
  const assignments = [
    { id: 1, title: "DPP 12: Rotational Dynamics", subject: "Physics", deadline: "Today, 11:59 PM", status: "pending", type: "Subjective" },
    { id: 2, title: "Assignment 4: Chemical Kinetics", subject: "Chemistry", deadline: "Tomorrow, 11:59 PM", status: "pending", type: "Objective" },
    { id: 3, title: "DPP 11: Center of Mass", subject: "Physics", deadline: "Oct 20, 2025", status: "completed", type: "Subjective", score: "9/10" },
    { id: 4, title: "Assignment 3: Electrochemistry", subject: "Chemistry", deadline: "Oct 18, 2025", status: "completed", type: "Subjective", score: "8.5/10" }
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold font-heading text-text-primary">Assignments & DPPs</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Pending Assignments */}
        <DashboardCard title="Pending Submissions">
          <div className="space-y-4">
            {assignments.filter(a => a.status === 'pending').map(assignment => (
              <div key={assignment.id} className="bg-background border border-border p-5 rounded-2xl flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-orange-100 text-orange-600 text-[10px] font-bold px-2 py-1 rounded uppercase">{assignment.subject}</span>
                    <span className="bg-secondary/10 text-text-secondary text-[10px] font-bold px-2 py-1 rounded uppercase">{assignment.type}</span>
                  </div>
                  <h4 className="font-bold text-text-primary mb-1">{assignment.title}</h4>
                  <p className="text-xs text-danger font-semibold flex items-center gap-1">
                    <FaClock /> Due: {assignment.deadline}
                  </p>
                </div>
                
                <div className="w-full sm:w-auto flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 sm:flex-none flex items-center justify-center gap-2">
                    <FaFilePdf className="text-red-500" /> View
                  </Button>
                  <Button variant="primary" size="sm" className="flex-1 sm:flex-none flex items-center justify-center gap-2">
                    <FaCloudUploadAlt /> Submit
                  </Button>
                </div>
              </div>
            ))}
            
            {assignments.filter(a => a.status === 'pending').length === 0 && (
              <div className="text-center py-8 text-text-secondary">
                <FaCheckCircle className="text-success text-4xl mx-auto mb-2" />
                <p>All caught up! No pending assignments.</p>
              </div>
            )}
          </div>
        </DashboardCard>

        {/* Completed Assignments */}
        <DashboardCard title="Recently Evaluated">
          <div className="space-y-4">
            {assignments.filter(a => a.status === 'completed').map(assignment => (
              <div key={assignment.id} className="bg-background border border-border p-5 rounded-2xl flex justify-between items-center opacity-80 hover:opacity-100 transition-opacity">
                <div>
                  <h4 className="font-bold text-text-primary mb-1 line-through decoration-text-secondary/50">{assignment.title}</h4>
                  <p className="text-xs text-text-secondary">Submitted on {assignment.deadline}</p>
                </div>
                <div className="text-right">
                  <span className="block text-xs text-text-secondary mb-1">Score</span>
                  <span className="bg-success/10 text-success font-bold px-3 py-1 rounded-full text-sm">
                    {assignment.score}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>
    </div>
  );
};
