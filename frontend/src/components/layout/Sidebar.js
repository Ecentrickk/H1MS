import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Stethoscope,
  Building2,
  Receipt,
  Pill,
  ShieldCheck,
  UserCheck,
  LogOut
} from 'lucide-react';

export const Sidebar = () => {
  const { user, logout } = useAuth();

  const getNavItems = () => {
    const role = user?.role || 'admin';
    const items = [];

    items.push({ label: 'Doctor', path: '/dashboard/doctor', icon: Stethoscope, role: ['doctor', 'admin'] });
    items.push({ label: 'Reception', path: '/dashboard/receptionist', icon: Building2, role: ['receptionist', 'admin', 'nurse'] });
    items.push({ label: 'Accounts', path: '/dashboard/accountant', icon: Receipt, role: ['accountant', 'admin'] });
    items.push({ label: 'Pharmacy', path: '/dashboard/pharmacy', icon: Pill, role: ['pharmacist', 'admin'] });
    items.push({ label: 'Admin', path: '/dashboard/admin', icon: ShieldCheck, role: ['admin'] });
    items.push({ label: 'Patient EMR', path: '/dashboard/patient/pat-001', icon: UserCheck, role: ['doctor', 'receptionist', 'accountant', 'pharmacist', 'nurse', 'admin'] });

    return items.filter(item => item.role.includes(role) || role === 'admin');
  };

  return (
    <aside className="w-56 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 flex flex-col justify-between flex-shrink-0 h-screen sticky top-0">
      <div>
        {/* Brand */}
        <div className="h-14 px-5 flex items-center border-b border-zinc-100 dark:border-zinc-800">
          <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">H1MS</span>
          <span className="ml-2 text-[10px] text-zinc-400 font-medium">v2.4</span>
        </div>

        {/* Nav */}
        <nav className="p-3 space-y-0.5">
          {getNavItems().map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-3 py-2 rounded-md text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
                      : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center justify-between">
          <div className="min-w-0">
            <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate">{user?.name}</p>
            <p className="text-[11px] text-zinc-400 capitalize">{user?.role}</p>
          </div>
          <button
            onClick={logout}
            title="Logout"
            className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
};
