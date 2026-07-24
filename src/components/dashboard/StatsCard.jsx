import React from 'react';
import { motion } from 'framer-motion';

export const StatsCard = ({ title, value, icon: Icon, trend, trendUp, colorClass = "text-primary bg-primary/10" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card p-6 rounded-2xl border border-border shadow-sm flex items-center gap-4"
    >
      <div className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 ${colorClass}`}>
        <Icon size={24} />
      </div>
      <div className="flex-1">
        <p className="text-sm font-bold text-text-secondary mb-1">{title}</p>
        <div className="flex items-end gap-3">
          <h4 className="text-2xl font-bold font-heading text-text-primary leading-none">{value}</h4>
          {trend && (
            <span className={`text-xs font-bold ${trendUp ? 'text-success' : 'text-danger'}`}>
              {trendUp ? '↑' : '↓'} {trend}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};
