import React from 'react';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { ChartPlaceholder } from '../../components/dashboard/ChartPlaceholder';
import { FaDownload } from 'react-icons/fa';
import { Button } from '../../components/ui/Button';

export const Results = () => {
  const tests = [
    { name: "Phase 1 Major Test", date: "Oct 15, 2025", type: "Full Syllabus", score: "245", total: "300", rank: "12", perc: "81.6%" },
    { name: "Weekly Part Test 4", date: "Oct 08, 2025", type: "Part Syllabus", score: "88", total: "100", rank: "5", perc: "88.0%" },
    { name: "Weekly Part Test 3", date: "Oct 01, 2025", type: "Part Syllabus", score: "76", total: "100", rank: "24", perc: "76.0%" },
    { name: "Monthly Mock Test 1", date: "Sep 25, 2025", type: "Full Syllabus", score: "210", total: "300", rank: "45", perc: "70.0%" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold font-heading text-text-primary">Test Results & Analytics</h2>
        <Button variant="outline" className="flex items-center gap-2 text-sm">
          <FaDownload /> Download Report
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard title="Performance Trend">
          <ChartPlaceholder type="line" height="h-64" />
        </DashboardCard>
        <DashboardCard title="Subject Wise Accuracy">
          <ChartPlaceholder type="bar" height="h-64" />
        </DashboardCard>
      </div>

      <DashboardCard title="Recent Test Scores">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-background">
                <th className="py-4 px-4 text-sm font-bold text-text-secondary uppercase">Test Name</th>
                <th className="py-4 px-4 text-sm font-bold text-text-secondary uppercase">Date</th>
                <th className="py-4 px-4 text-sm font-bold text-text-secondary uppercase">Score</th>
                <th className="py-4 px-4 text-sm font-bold text-text-secondary uppercase">Percentage</th>
                <th className="py-4 px-4 text-sm font-bold text-text-secondary uppercase">Batch Rank</th>
                <th className="py-4 px-4 text-sm font-bold text-text-secondary uppercase">Action</th>
              </tr>
            </thead>
            <tbody>
              {tests.map((test, i) => (
                <tr key={i} className="border-b border-border hover:bg-secondary/5 transition-colors">
                  <td className="py-4 px-4">
                    <p className="font-bold text-text-primary">{test.name}</p>
                    <p className="text-xs text-text-secondary">{test.type}</p>
                  </td>
                  <td className="py-4 px-4 text-sm text-text-secondary">{test.date}</td>
                  <td className="py-4 px-4">
                    <span className="font-bold text-text-primary">{test.score}</span>
                    <span className="text-xs text-text-secondary">/{test.total}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="bg-success/10 text-success text-xs font-bold px-2 py-1 rounded">
                      {test.perc}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-bold text-primary">#{test.rank}</td>
                  <td className="py-4 px-4">
                    <button className="text-primary hover:underline text-sm font-bold">View Analysis</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashboardCard>
    </div>
  );
};
