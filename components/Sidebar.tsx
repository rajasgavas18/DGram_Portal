
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { UserRole } from '../types';

interface SidebarProps {
  userRole: UserRole | null;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ userRole, isOpen, onClose }) => {
  const location = useLocation();

  const menuItems = [
    { label: 'Dashboard', icon: 'dashboard', path: '/admin' },
    { label: 'Service Requests', icon: 'description', path: '/admin/applications' },
    { label: 'Project Manager', icon: 'construction', path: '/admin/projects' },
    { label: 'Complaints', icon: 'report_problem', path: '/admin/complaints' },
    { label: 'Yojana (Schemes)', icon: 'assignment', path: '/admin/schemes' },
    { label: 'Notice Board', icon: 'campaign', path: '/admin/notices' },
    { label: 'Village Info', icon: 'info', path: '/admin/village-info' },
    { label: 'Tourism Manager', icon: 'temple_hindu', path: '/admin/tourism' },
    { label: 'Gallery Manager', icon: 'imagesmode', path: '/admin/gallery' },
    { label: 'Forms & Docs', icon: 'folder_open', path: '/admin/documents' },
    { label: 'Villagers', icon: 'group', path: '/admin/villagers' },
    { label: 'Settings', icon: 'settings', path: '/admin/settings' },
  ];

  const sidebarClasses = `
    fixed inset-y-0 left-0 z-[60] w-72 bg-surface-light dark:bg-surface-dark border-r border-gray-200 dark:border-gray-800 
    transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
  `;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/40 lg:hidden" 
          onClick={onClose}
        ></div>
      )}

      <aside className={sidebarClasses}>
        <div className="flex h-full flex-col justify-between p-4">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between px-2 py-4">
              <div className="flex items-center gap-3">
                <div className="bg-primary/20 p-2 rounded-full text-primary">
                  <span className="material-symbols-outlined">{userRole === UserRole.SARPANCH ? 'account_balance' : 'admin_panel_settings'}</span>
                </div>
                <div className="flex flex-col">
                  <h3 className="text-gray-900 dark:text-white font-bold">{userRole === UserRole.SARPANCH ? 'Sarpanch Ji' : 'Admin Console'}</h3>
                  <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Village System</p>
                </div>
              </div>
              <button onClick={onClose} className="lg:hidden p-1 text-gray-400">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <nav className="flex flex-col gap-1 mt-2 overflow-y-auto max-h-[calc(100vh-200px)]">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={() => { if(window.innerWidth < 1024) onClose(); }}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group ${
                    location.pathname === item.path 
                      ? 'bg-primary text-white font-bold shadow-lg shadow-primary/20' 
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-primary'
                  }`}
                >
                  <span className={`material-symbols-outlined text-[20px] ${location.pathname === item.path ? 'filled' : ''}`}>
                    {item.icon}
                  </span>
                  <p className="text-xs font-bold uppercase tracking-wider">{item.label}</p>
                </Link>
              ))}
            </nav>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700 mt-auto">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">System Online</span>
            </div>
            <p className="text-[10px] text-gray-400">DGram Secure Node v4.1</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
