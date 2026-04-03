import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, BrainCircuit, UserPlus, Target } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { calculateMatch } from '../utils/match';
import { UserProfileModal } from '../components/UserProfileModal';
import type { User } from '../types';

export default function Recommendations() {
  const navigate = useNavigate();
  const { users, currentUser, events, connectUsers } = useAppStore();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  
  if (!currentUser) return null;

  const validUsers = users.filter(u => u.id !== currentUser.id && u.id !== 999);
  
  const recommendations = validUsers.map(u => ({
    user: u,
    ...calculateMatch(currentUser, u, events)
  })).sort((a, b) => b.score - a.score);

  const topUsers = [...users].filter(u => u.id !== 999).sort((a, b) => b.score - a.score).slice(0, 5);

  return (
    <div className="space-y-6 pb-10 relative">
      <AnimatePresence>
        {selectedUser && (
          <UserProfileModal user={selectedUser} onClose={() => setSelectedUser(null)} />
        )}
      </AnimatePresence>

      <div className="p-1 rounded-2xl bg-gradient-to-r from-brand-violet to-brand-teal">
        <div className="bg-[#121420] rounded-xl p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/5 rounded-full text-brand-teal">
              <BrainCircuit size={32} />
            </div>
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Sparkles className="text-brand-amber" size={20} />
                NLP Engine Recommendations
              </h2>
              <p className="text-gray-400 text-sm mt-1">Suggested Connections based on your Role, Skills, and Interests.</p>
            </div>
          </div>
          <div className="text-right hidden md:block">
            <p className="font-mono text-xs text-brand-teal">vector_dims: 768</p>
            <p className="font-mono text-xs text-brand-violet mt-1">status: active</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-semibold mb-4 text-white">Relevant Professionals</h3>
          {recommendations.map((rec, i) => {
            const isConnected = currentUser.connected.includes(rec.user.id);
            return (
              <motion.div 
                key={rec.user.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setSelectedUser(rec.user)}
                className="glass-panel p-5 flex flex-col md:flex-row gap-6 relative overflow-hidden group cursor-pointer hover:border-brand-violet/50 transition-colors"
              >
                <div className="absolute top-0 right-0 bottom-0 w-1 bg-gradient-to-b from-brand-violet to-brand-teal opacity-50" />
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        {rec.user.avatarUrl ? (
                           <img src={rec.user.avatarUrl} alt={rec.user.name} className="w-12 h-12 rounded-full object-cover" />
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white font-bold">
                            {rec.user.name.charAt(0)}
                          </div>
                        )}
                        <div className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-[#121420] ${rec.user.isOnline ? 'bg-green-500' : 'bg-[#121420] border-gray-500'}`}></div>
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-lg">{rec.user.name}</h4>
                        <p className="text-sm text-gray-400">{rec.user.title}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 inline-block px-3 py-1.5 rounded-lg bg-brand-violet/10 border border-brand-violet/20 flex items-center gap-2">
                    <Target size={14} className="text-brand-violet" />
                    <span className="text-sm text-brand-violet font-medium">{rec.reason}</span>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center gap-3 md:w-32 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-4">
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                      <circle cx="32" cy="32" r="28" fill="none" stroke="#2e303a" strokeWidth="4" />
                      <circle cx="32" cy="32" r="28" fill="none" stroke="url(#gradient)" strokeWidth="4" strokeDasharray={`${rec.score * 1.75} 200`} strokeLinecap="round" />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#7c6ff7" />
                          <stop offset="100%" stopColor="#14c8b0" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <span className="text-lg font-bold text-white z-10">{rec.score}%</span>
                  </div>
                  
                  {!isConnected && (
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        connectUsers(currentUser.id, rec.user.id);
                      }}
                      className="w-full bg-white/5 hover:bg-brand-violet/20 hover:text-brand-violet text-gray-300 py-1.5 rounded-lg text-xs font-medium transition-colors border border-white/10 hover:border-brand-violet/50"
                    >
                      Connect
                    </button>
                  )}
                  {isConnected && (
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('/chat');
                      }}
                      className="w-full bg-gradient-to-r from-brand-violet to-brand-teal text-white hover:opacity-90 py-1.5 rounded-lg text-xs font-medium transition-opacity"
                    >
                      Message
                    </button>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <div className="glass-panel p-5">
            <h3 className="text-sm uppercase tracking-wider font-bold text-gray-400 mb-4">NLP Stats</h3>
            <div className="space-y-4">
              {recommendations.slice(0, 3).map((rec) => (
                <div key={rec.user.id}>
                  <p className="text-xs text-brand-teal mb-1.5">v_{rec.user.name.split(' ')[0].toLowerCase()}</p>
                  <div className="font-mono text-[10px] text-gray-500 bg-[#121420] p-2 rounded break-all tracking-tighter">
                    [{rec.vector.join(', ')} ...]
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel p-5">
            <h3 className="text-sm uppercase tracking-wider font-bold text-gray-400 mb-4">Success Leaderboard</h3>
            <div className="space-y-4">
              {topUsers.map((u, i) => (
                <div key={u.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className={`text-base font-bold w-4 text-center ${i === 0 ? 'text-brand-amber' : i === 1 ? 'text-gray-300' : i === 2 ? 'text-orange-400' : 'text-gray-600'}`}>
                      {i + 1}
                    </span>
                    <span className="text-sm font-medium text-white">{u.name}</span>
                  </div>
                  <span className="text-xs font-mono bg-brand-rose/10 text-brand-rose px-2 py-0.5 rounded-full">
                    {u.score} pts
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
