import React from 'react';
import { FaBars, FaSearch, FaBell, FaMoon, FaUserCircle, FaKeyboard } from 'react-icons/fa';

export const AdminTopbar = ({ toggleSidebar }) => {
  return (
    <header className="h-16 bg-card border-b border-border shadow-sm flex items-center justify-between px-4 sm:px-6 z-30 sticky top-0">
      
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="lg:hidden p-2 text-text-secondary hover:bg-secondary/5 rounded-lg transition-colors"
        >
          <FaBars size={20} />
        </button>
        
        {/* Command Palette Placeholder */}
        <div className="hidden md:flex items-center bg-background border border-border rounded-lg px-3 py-1.5 w-64 lg:w-96 text-sm group focus-within:border-primary transition-colors cursor-text">
          <FaSearch className="text-text-secondary mr-2 group-focus-within:text-primary" />
          <input 
            type="text" 
            placeholder="Search students, fees, or hit ⌘K..." 
            className="bg-transparent border-none outline-none w-full text-text-primary placeholder:text-text-secondary/70"
          />
          <div className="flex items-center gap-1 text-[10px] text-text-secondary font-bold bg-secondary/10 px-1.5 py-0.5 rounded border border-border">
            <span>⌘</span><span>K</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        <button className="p-2 text-text-secondary hover:bg-secondary/5 rounded-full transition-colors hidden sm:block">
          <FaMoon size={18} />
        </button>
        
        <button className="relative p-2 text-text-secondary hover:bg-secondary/5 rounded-full transition-colors">
          <FaBell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full border border-card"></span>
        </button>
        
        <div className="flex items-center gap-3 border-l border-border pl-3 md:pl-5 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-bold text-text-primary leading-none mb-1">Super Admin</p>
            <p className="text-[10px] text-text-secondary uppercase tracking-wider font-bold">Director</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center shadow-sm">
            <span className="font-bold text-sm">SA</span>
          </div>
        </div>
      </div>
      
    </header>
  );
};
