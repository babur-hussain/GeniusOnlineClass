import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FaHome, FaUser, FaBook, FaCalendarCheck, 
  FaClipboardList, FaChartBar, FaFilePdf, 
  FaRupeeSign, FaCertificate, FaCog, FaSignOutAlt 
} from 'react-icons/fa';

export const Sidebar = ({ isOpen, toggleSidebar }) => {
  const menuItems = [
    { icon: FaHome, label: 'Dashboard', path: '/student/dashboard' },
    { icon: FaUser, label: 'Profile', path: '/student/profile' },
    { icon: FaBook, label: 'Courses', path: '/student/courses' },
    { icon: FaCalendarCheck, label: 'Attendance', path: '/student/attendance' },
    { icon: FaClipboardList, label: 'Assignments', path: '/student/assignments' },
    { icon: FaChartBar, label: 'Results', path: '/student/results' },
    { icon: FaFilePdf, label: 'Study Material', path: '/student/study-material' },
    { icon: FaRupeeSign, label: 'Fee Status', path: '/student/fees' },
    { icon: FaCertificate, label: 'Certificates', path: '/student/certificates' },
    { icon: FaCog, label: 'Settings', path: '/student/settings' },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-card border-r border-border shadow-soft z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        
        <div className="h-16 flex items-center px-6 border-b border-border">
          <div className="text-2xl font-heading font-bold text-primary flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg"></div>
            Genius
          </div>
        </div>

        <div className="h-[calc(100%-4rem)] overflow-y-auto py-6 px-4 flex flex-col">
          <nav className="flex-1 space-y-1">
            {menuItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.path}
                className={({ isActive }) => 
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium text-sm ${
                    isActive 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-text-secondary hover:bg-secondary/5 hover:text-text-primary'
                  }`
                }
              >
                <item.icon size={16} />
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-8 pt-6 border-t border-border">
            <button className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium text-sm text-danger hover:bg-danger/10 w-full">
              <FaSignOutAlt size={16} />
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
