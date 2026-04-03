import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, MapPin, Users, CheckCircle2 } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function Events() {
  const { events, currentUser, joinEvent } = useAppStore();
  const [toast, setToast] = useState<{ show: boolean; msg: string }>({ show: false, msg: '' });

  if (!currentUser) return null;

  const handleJoin = (eventId: number) => {
    joinEvent(eventId, currentUser.id);
    setToast({ show: true, msg: 'Session Context Updated: Recommendations Adjusted.' });
    setTimeout(() => setToast({ show: false, msg: '' }), 3000);
  };

  return (
    <div className="space-y-6 pb-10 relative">
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 glass-panel border-brand-teal/50 bg-brand-teal/10 px-6 py-3 flex items-center gap-3 text-brand-teal shadow-2xl shadow-brand-teal/20"
          >
            <CheckCircle2 size={20} />
            <span className="font-medium text-sm">{toast.msg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Upcoming Events</h1>
        <p className="text-gray-400">Join events to calibrate your networking recommendations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {events.map((evt, i) => {
          const isJoined = evt.joined_users.includes(currentUser.id);

          return (
            <motion.div
              key={evt.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card flex flex-col overflow-hidden group"
            >
              <div className="h-2 bg-gradient-to-r from-brand-amber to-brand-rose" />
              {evt.imageUrl && (
                <div className="h-40 w-full overflow-hidden shrink-0 border-b border-white/5 pb-0">
                  <img src={evt.imageUrl} alt={evt.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
              )}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white leading-tight">{evt.title}</h3>
                  <div className="flex flex-col items-center bg-[#121420] border border-white/5 rounded-lg px-3 py-1">
                    <span className="text-xs text-brand-amber font-bold uppercase">{new Date(evt.date).toLocaleString('default', { month: 'short' })}</span>
                    <span className="text-lg text-white font-bold">{new Date(evt.date).getDate()}</span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-400 mb-6 flex-1">{evt.description}</p>
                
                <div className="flex items-center justify-between text-xs text-gray-500 mb-6">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={14} /> Virtual
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users size={14} /> {evt.joined_users.length} Attendees
                  </div>
                </div>

                {isJoined ? (
                  <button disabled className="w-full glass-panel bg-white/5 text-brand-teal flex items-center justify-center gap-2 py-2.5 text-sm font-medium border-brand-teal/20">
                    <CheckCircle2 size={18} /> Registered
                  </button>
                ) : (
                  <button 
                    onClick={() => handleJoin(evt.id)}
                    className="w-full bg-white hover:bg-gray-100 text-[#08060d] flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-colors shadow-lg"
                  >
                    Join Session
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
