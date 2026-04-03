import { Bell, Search, Menu } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
export function Topbar({ setMobileOpen }: { setMobileOpen: (o: boolean) => void }) {
  const { notifications, markNotificationsRead } = useAppStore();
  const [showNotifs, setShowNotifs] = useState(false);
  
  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <header className="h-16 border-b border-white/10 bg-brand-panels/50 backdrop-blur-md sticky top-0 z-30 px-4 md:px-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setMobileOpen(true)}
          className="md:hidden p-2 -ml-2 text-gray-400 hover:text-white"
        >
          <Menu size={24} />
        </button>
        
        <div className="hidden md:flex items-center gap-2 bg-[#121420] border border-white/5 rounded-full px-4 py-2 w-64 focus-within:border-brand-violet/50 focus-within:w-80 transition-all duration-300">
          <Search size={18} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Search professionals, skills..." 
            className="bg-transparent border-none outline-none text-sm w-full text-white placeholder-gray-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 relative">
        <button 
          className="p-2 rounded-full hover:bg-white/5 relative transition-colors"
          onClick={() => {
            setShowNotifs(!showNotifs);
            if (showNotifs) markNotificationsRead();
          }}
        >
          <Bell size={20} className="text-gray-300" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-brand-rose border-2 border-brand-panels" />
          )}
        </button>

        <AnimatePresence>
          {showNotifs && (
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute top-full right-0 mt-2 w-80 glass-panel border-white/10 shadow-2xl p-4 origin-top-right z-50"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-white">Notifications</h3>
                {unreadCount > 0 && (
                  <button 
                    onClick={markNotificationsRead}
                    className="text-xs text-brand-violet hover:text-brand-violet/80"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="text-sm text-gray-400 text-center py-4">No notifications yet</p>
                ) : (
                  notifications.map(n => (
                    <div key={n.id} className={`p-3 rounded-xl border ${n.isRead ? 'border-white/5 bg-white/5' : 'border-brand-violet/20 bg-brand-violet/5'} flex flex-col gap-1`}>
                      <p className="text-sm text-gray-200">{n.message}</p>
                      <span className="text-[10px] text-gray-500">
                        {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
