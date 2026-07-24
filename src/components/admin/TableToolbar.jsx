import React from 'react';
import { FaSearch, FaFilter, FaPlus, FaDownload } from 'react-icons/fa';
import { Button } from '../ui/Button';

export const TableToolbar = ({ title, searchPlaceholder = "Search...", onAdd, addLabel = "Add New", showExport = true }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
      
      {title && (
        <h2 className="text-xl font-bold font-heading text-text-primary">{title}</h2>
      )}

      <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
        <div className="relative w-full sm:w-64">
          <input 
            type="text" 
            placeholder={searchPlaceholder}
            className="w-full bg-card border border-border rounded-lg pl-10 pr-4 py-2 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all text-text-primary"
          />
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary text-sm" />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button variant="outline" className="flex-1 sm:flex-none flex items-center justify-center gap-2">
            <FaFilter size={12} /> Filter
          </Button>
          
          {showExport && (
            <Button variant="outline" className="flex-1 sm:flex-none flex items-center justify-center gap-2">
              <FaDownload size={12} /> Export
            </Button>
          )}

          {onAdd && (
            <Button variant="primary" onClick={onAdd} className="flex-1 sm:flex-none flex items-center justify-center gap-2 shadow-md">
              <FaPlus size={12} /> {addLabel}
            </Button>
          )}
        </div>
      </div>
      
    </div>
  );
};
