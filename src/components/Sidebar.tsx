import { NavLink, useNavigate } from 'react-router-dom';
import { Network, Search, Compass, Calendar, User as UserIcon, MessageSquare, Shield, LogOut } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../lib/utils';
import { useState } from 'react';
import { motion } from 'framer-motion';

export function Sidebar({ mobileOpen, setMobileOpen }: { mobileOpen: boolean; setMobileOpen: (o: boolean) => void }) {
  const { currentUser, setCurrentUser } = useAppStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    setCurrentUser(null);
    navigate('/login');
  };

  const navItems = [
    { to: '/', icon: Compass, label: 'Explore' },
    { to: '/recommendations', icon: Search, label: 'Recommendations' },
    { to: '/events', icon: Calendar, label: 'Events' },
    { to: '/chat', icon: MessageSquare, label: 'Chat' },
    { to: '/profile', icon: UserIcon, label: 'My Profile' },
  ];

  if (currentUser?.role === 'Admin') {
    navItems.push({ to: '/admin', icon: Shield, label: 'Admin Dashboard' });
  }

  const baseClasses = "fixed inset-y-0 left-0 z-50 w-64 glass-panel rounded-none border-y-0 border-l-0 border-r-white/10 flex flex-col transition-transform duration-300 md:translate-x-0";
  const mobileClasses = mobileOpen ? "translate-x-0" : "-translate-x-full";

  return (
    <>
      <div className={cn(baseClasses, mobileClasses)}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-violet to-brand-teal flex items-center justify-center text-white shadow-lg shadow-brand-violet/20">
            <Network size={20} />
          </div>
          <span className="text-xl font-bold text-white tracking-wide">NetConnect</span>
        </div>

        <div className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-brand-violet/10 text-brand-violet font-medium border border-brand-violet/20" 
                  : "text-gray-400 hover:text-white hover:bg-brand-hover"
              )}
            >
              <item.icon size={20} className="group-hover:scale-110 transition-transform" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-2 py-3">
            {currentUser?.avatarUrl ? (
              <img src={currentUser.avatarUrl} alt="Avatar" className="w-10 h-10 rounded-full border border-white/20 object-cover" />
            ) : (
              <div className="w-10 h-10 rounded-full bg-brand-panels border border-white/20 flex items-center justify-center text-white font-semibold">
                {currentUser?.name.charAt(0)}
              </div>
            )}
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium text-white truncate">{currentUser?.name}</p>
              <p className="text-xs text-gray-400 truncate">{currentUser?.role}</p>
            </div>
          </div>
          
          <button
            onClick={handleLogout}
            className="w-full mt-2 flex items-center gap-2 justify-center px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg transition-colors"
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
      
      {/* Mobile overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}
