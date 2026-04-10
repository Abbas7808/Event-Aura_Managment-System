import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Home, 
  CalendarDays, 
  Users, 
  CreditCard, 
  BarChart3, 
  Settings,
  LogOut
} from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { title: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
    { title: 'Hall Management', icon: <Home size={20} />, path: '/halls' },
    { title: 'Bookings', icon: <CalendarDays size={20} />, path: '/bookings' },
    { title: 'Customers', icon: <Users size={20} />, path: '/customers' },
    { title: 'Payments', icon: <CreditCard size={20} />, path: '/payments' },
    { title: 'Reports', icon: <BarChart3 size={20} />, path: '/reports' },
    { title: 'Settings', icon: <Settings size={20} />, path: '/settings' },
  ];

  return (
    <aside className="w-72 h-screen fixed left-0 top-0 bg-white border-r border-slate-100 flex flex-col z-50">
      <div className="p-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-gold shadow-lg shadow-primary/20">
            <Home fill="currentColor" />
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold text-primary tracking-tight">EventAura</h1>
            <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-gold-dark mt-[-2px]">Hall Management</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 py-2 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            {item.icon}
            <span className="font-medium">{item.title}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-50">
        <button className="sidebar-link w-full text-red-500 hover:bg-red-50 hover:text-red-600">
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
