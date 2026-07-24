import React from 'react';
import { FaBars, FaBell, FaSearch, FaUserCircle } from 'react-icons/fa';

export const Topbar = ({ toggleSidebar }) => {
  return (
    <header className="h-16 bg-card border-b border-border shadow-sm flex items-center justify-between px-4 sm:px-6 lg:px-8 z-30 sticky top-0">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="lg:hidden p-2 text-text-secondary hover:bg-secondary/5 rounded-lg transition-colors"
        >
          <FaBars size={20} />
        </button>
        
        {/* Global Search */}
        <div className="hidden md:flex items-center bg-background border border-border rounded-full px-4 py-2 w-64 lg:w-96">
          <FaSearch className="text-text-secondary text-sm mr-2" />
          <input 
            type="text" 
            placeholder="Search anything..." 
            className="bg-transparent border-none outline-none text-sm w-full text-text-primary"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-text-secondary hover:bg-secondary/5 rounded-full transition-colors">
          <FaBell size={20} />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-danger rounded-full border-2 border-card"></span>
        </button>
        
        <div className="flex items-center gap-3 border-l border-border pl-4">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-bold text-text-primary leading-tight">Aarav Sharma</p>
            <p className="text-xs text-text-secondary">Class 11 - JEE Batch</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center overflow-hidden border border-primary/30">
            <FaUserCircle size={40} className="mt-2" />
          </div>
        </div>
      </div>
    </header>
  );
};
