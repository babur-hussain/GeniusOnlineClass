import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FaHome, FaUsers, FaUserTie, FaBookOpen, 
  FaLayerGroup, FaUserGraduate, FaCalendarCheck, 
  FaFileAlt, FaMoneyBillWave, FaBook, FaImages, 
  FaBlog, FaCalendarAlt, FaBullhorn, FaQuoteLeft, 
  FaEnvelope, FaBell, FaChartPie, FaCog, FaSignOutAlt 
} from 'react-icons/fa';

export const AdminSidebar = ({ isOpen, toggleSidebar }) => {
  const navGroups = [
    {
      title: "Core",
      items: [
        { icon: FaHome, label: 'Dashboard', path: '/admin/dashboard' },
      ]
    },
    {
      title: "Academics",
      items: [
        { icon: FaUsers, label: 'Students', path: '/admin/students' },
        { icon: FaUserTie, label: 'Faculty', path: '/admin/faculty' },
        { icon: FaBookOpen, label: 'Courses', path: '/admin/courses' },
        { icon: FaLayerGroup, label: 'Batches', path: '/admin/batches' },
        { icon: FaUserGraduate, label: 'Admissions', path: '/admin/admissions' },
        { icon: FaCalendarCheck, label: 'Attendance', path: '/admin/attendance' },
        { icon: FaFileAlt, label: 'Examinations', path: '/admin/examinations' },
        { icon: FaMoneyBillWave, label: 'Fees', path: '/admin/fees' },
      ]
    },
    {
      title: "Content & CMS",
      items: [
        { icon: FaBook, label: 'Study Material', path: '/admin/study-material' },
        { icon: FaImages, label: 'Gallery', path: '/admin/gallery' },
        { icon: FaBlog, label: 'Blog', path: '/admin/blog' },
        { icon: FaCalendarAlt, label: 'Events', path: '/admin/events' },
        { icon: FaBullhorn, label: 'Notices', path: '/admin/notices' },
        { icon: FaQuoteLeft, label: 'Testimonials', path: '/admin/testimonials' },
      ]
    },
    {
      title: "System",
      items: [
        { icon: FaEnvelope, label: 'Enquiries', path: '/admin/enquiries' },
        { icon: FaBell, label: 'Notifications', path: '/admin/notifications' },
        { icon: FaChartPie, label: 'Reports', path: '/admin/reports' },
        { icon: FaCog, label: 'Settings', path: '/admin/settings' },
      ]
    }
  ];

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      <aside className={`fixed top-0 left-0 h-full w-64 bg-card border-r border-border shadow-soft z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        
        <div className="h-16 flex items-center px-6 border-b border-border bg-background/50 backdrop-blur-md">
          <div className="text-2xl font-heading font-bold text-primary flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg shadow-sm"></div>
            Admin
          </div>
        </div>

        <div className="h-[calc(100%-4rem)] overflow-y-auto py-6 px-4 flex flex-col no-scrollbar">
          <nav className="flex-1 space-y-6">
            {navGroups.map((group, idx) => (
              <div key={idx}>
                <h4 className="px-4 text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">{group.title}</h4>
                <div className="space-y-1">
                  {group.items.map((item) => (
                    <NavLink
                      key={item.label}
                      to={item.path}
                      className={({ isActive }) => 
                        `flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all font-medium text-sm ${
                          isActive 
                          ? 'bg-primary text-white shadow-md' 
                          : 'text-text-secondary hover:bg-secondary/10 hover:text-text-primary'
                        }`
                      }
                    >
                      <item.icon size={16} />
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            ))}
          </nav>

          <div className="mt-8 pt-6 border-t border-border">
            <button className="flex items-center gap-3 px-4 py-2.5 rounded-xl transition-colors font-medium text-sm text-danger hover:bg-danger/10 w-full">
              <FaSignOutAlt size={16} />
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
