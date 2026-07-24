import React from 'react';
import { FaChartLine, FaChartPie, FaChartBar } from 'react-icons/fa';

export const ChartPlaceholder = ({ type = 'line', height = 'h-64' }) => {
  return (
    <div className={`w-full ${height} bg-secondary/5 rounded-xl border border-border border-dashed flex flex-col items-center justify-center text-text-secondary gap-3`}>
      {type === 'line' && <FaChartLine size={40} className="text-primary/40" />}
      {type === 'pie' && <FaChartPie size={40} className="text-accent/40" />}
      {type === 'bar' && <FaChartBar size={40} className="text-success/40" />}
      
      <p className="text-sm font-medium">Chart visualization will render here</p>
      <p className="text-xs">Awaiting data from API integration.</p>
    </div>
  );
};
