import React from 'react';
import { TableToolbar } from '../../components/admin/TableToolbar';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { FaGraduationCap, FaEdit, FaTrash } from 'react-icons/fa';

export const Courses = () => {
  const courses = [
    { id: 1, name: "JEE Advanced Target", duration: "2 Years", students: 450, price: "₹1,20,000", status: "Active" },
    { id: 2, name: "NEET UG Foundation", duration: "2 Years", students: 620, price: "₹1,10,000", status: "Active" },
    { id: 3, name: "Class 10 Board Booster", duration: "1 Year", students: 300, price: "₹45,000", status: "Active" },
    { id: 4, name: "CUET Crash Course", duration: "3 Months", students: 150, price: "₹15,000", status: "Draft" },
  ];

  return (
    <div className="space-y-6">
      <TableToolbar 
        title="Course Management" 
        searchPlaceholder="Search courses..."
        onAdd={() => console.log('Add Course')}
        addLabel="Create Course"
        showExport={false}
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => (
          <DashboardCard key={course.id} className="relative group hover:border-primary/50 transition-colors">
            
            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-1.5 text-text-secondary hover:text-accent hover:bg-accent/10 rounded transition-colors"><FaEdit size={14} /></button>
              <button className="p-1.5 text-text-secondary hover:text-danger hover:bg-danger/10 rounded transition-colors"><FaTrash size={14} /></button>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <FaGraduationCap size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-text-primary leading-tight">{course.name}</h3>
                <span className={`text-[10px] font-bold uppercase ${course.status === 'Active' ? 'text-success' : 'text-text-secondary'}`}>{course.status}</span>
              </div>
            </div>
            
            <div className="space-y-2 text-sm border-t border-border pt-4">
              <div className="flex justify-between">
                <span className="text-text-secondary">Duration</span>
                <span className="font-bold text-text-primary">{course.duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Active Students</span>
                <span className="font-bold text-text-primary">{course.students}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-2 mt-2">
                <span className="text-text-secondary">Course Fee</span>
                <span className="font-bold text-primary">{course.price}</span>
              </div>
            </div>
          </DashboardCard>
        ))}
      </div>
    </div>
  );
};
