import React from 'react';

export const DashboardCard = ({ title, actionLabel, onAction, children, className = "" }) => {
  return (
    <div className={`bg-card rounded-2xl border border-border shadow-sm overflow-hidden flex flex-col ${className}`}>
      <div className="px-6 py-4 border-b border-border flex justify-between items-center bg-background/50">
        <h3 className="font-bold text-text-primary">{title}</h3>
        {actionLabel && (
          <button 
            onClick={onAction}
            className="text-xs font-bold text-primary hover:underline"
          >
            {actionLabel}
          </button>
        )}
      </div>
      <div className="p-6 flex-1">
        {children}
      </div>
    </div>
  );
};
