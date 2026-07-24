import React from 'react';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { ChartPlaceholder } from '../../components/dashboard/ChartPlaceholder';
import { FaDownload } from 'react-icons/fa';
import { Button } from '../../components/ui/Button';

export const Reports = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold font-heading text-text-primary">Institute Reports</h2>
        <Button variant="outline" className="flex items-center gap-2">
          <FaDownload /> Export All Data
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard title="Revenue Analytics (YTD)" actionLabel="Download CSV">
          <ChartPlaceholder type="bar" height="h-72" />
        </DashboardCard>

        <DashboardCard title="Admissions Growth" actionLabel="Download CSV">
          <ChartPlaceholder type="line" height="h-72" />
        </DashboardCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <DashboardCard title="Course Distribution">
          <ChartPlaceholder type="pie" height="h-64" />
        </DashboardCard>
        
        <DashboardCard title="Attendance Trends">
          <ChartPlaceholder type="line" height="h-64" />
        </DashboardCard>
        
        <DashboardCard title="Batch Performance">
          <ChartPlaceholder type="bar" height="h-64" />
        </DashboardCard>
      </div>
    </div>
  );
};
