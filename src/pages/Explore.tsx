import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Link as LinkIcon, Activity, BrainCircuit, UserPlus, MessageSquare, Check } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { calculateMatch } from '../utils/match';
import { UserProfileModal } from '../components/UserProfileModal';
import type { User } from '../types';

const ALL_ROLES = 'All Roles';

export default function Explore() {
  const navigate = useNavigate();
  const { users, currentUser, events, connectUsers, sendMessage } = useAppStore();
  const [roleFilter, setRoleFilter] = useState<string>(ALL_ROLES);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  
  if (!currentUser) return null;

  const validUsers = users.filter(u => u.id !== currentUser.id && u.id !== 999);
  const filteredUsers = roleFilter === ALL_ROLES ? validUsers : validUsers.filter(u => u.role === roleFilter);

  // Compute Stats
  const totalNetwork = validUsers.length;
  const connectionsCount = currentUser.connected.length;
  
  const avgMatch = validUsers.length > 0 
    ? Math.round(validUsers.reduce((acc, u) => acc + calculateMatch(currentUser, u, events).score, 0) / validUsers.length)
    : 0;

  return (
    <div className="space-y-8 pb-10 relative">
      <AnimatePresence>
        {selectedUser && (
          <UserProfileModal user={selectedUser} onClose={() => setSelectedUser(null)} />
        )}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Explore Professionals</h1>
          <p className="text-gray-400">Discover and connect with your next big opportunity.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Platform Users" value={totalNetwork.toString()} icon={Users} color="violet" />
        <StatCard title="Your Connections" value={connectionsCount.toString()} icon={LinkIcon} color="teal" />
        <StatCard title="Avg NLP Match" value={`${avgMatch}%`} icon={BrainCircuit} color="amber" />
        <StatCard title="Success Score" value={currentUser.score.toString()} icon={Activity} color="rose" />
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0">
        {[ALL_ROLES, 'Seeker', 'Recruiter'].map(role => (
          <button
            key={role}
            onClick={() => setRoleFilter(role)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${
              roleFilter === role 
                ? 'bg-brand-violet text-white shadow-lg shadow-brand-violet/20' 
                : 'glass-panel text-gray-400 hover:text-white hover:bg-white/5 border-transparent'
            }`}
          >
            {role}
          </button>
        ))}
      </div>

      {/* User Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredUsers.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="col-span-full py-12 flex flex-col items-center justify-center text-gray-500"
            >
              <Users size={48} className="mb-4 opacity-20" />
              <p>No professionals found matching your filters.</p>
            </motion.div>
          ) : (
            filteredUsers.map((user, i) => {
              const isConnected = currentUser.connected.includes(user.id);
              const match = calculateMatch(currentUser, user, events);
              
              return (
                <motion.div
                  key={user.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelectedUser(user)}
                  className="glass-card p-5 flex flex-col relative group overflow-hidden cursor-pointer hover:border-brand-violet/50 transition-colors"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-violet/5 rounded-bl-full -z-10 group-hover:bg-brand-violet/10 transition-colors" />
                  
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-3">
                      <div className="relative">
                        {user.avatarUrl ? (
                           <img src={user.avatarUrl} alt={user.name} className="w-12 h-12 rounded-full object-cover border-2 border-[#121420] shadow-sm" />
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-brand-panels border border-white/10 flex items-center justify-center text-white font-bold text-lg">
                            {user.name.charAt(0)}
                          </div>
                        )}
                        <div className={`absolute bottom-0.5 right-0 w-3.5 h-3.5 rounded-full border-2 border-[#121420] ${user.isOnline ? 'bg-green-500' : 'bg-[#121420] border-gray-500'}`}></div>
                      </div>
                      <div>
                        <h3 className="font-semibold text-white tracking-wide">{user.name}</h3>
                        <p className="text-sm text-gray-400">{user.title}</p>
                      </div>
                    </div>
                    <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full ${user.role === 'Recruiter' ? 'bg-brand-amber/10 text-brand-amber' : 'bg-brand-teal/10 text-brand-teal'}`}>
                      {user.role}
                    </span>
                  </div>

                  <div className="space-y-4 flex-1">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Success Score</p>
                      <div className="w-full h-1.5 bg-brand-main rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-brand-rose to-brand-amber" 
                          style={{ width: `${Math.min(user.score, 100)}%` }} 
                        />
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Top Skills</p>
                      <div className="flex flex-wrap gap-1">
                        {user.skills.slice(0, 3).map(skill => (
                          <span key={skill} className="text-xs px-2 py-1 rounded-md bg-white/5 border border-white/5 text-gray-300">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-6 pt-4 border-t border-white/5">
                    {isConnected ? (
                      <button 
                        disabled 
                        onClick={(e) => e.stopPropagation()}
                        className="flex-1 glass-panel bg-white/5 text-brand-teal flex items-center justify-center gap-2 py-2 text-sm font-medium border-transparent"
                      >
                        <Check size={16} /> Connected
                      </button>
                    ) : (
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          connectUsers(currentUser.id, user.id);
                        }}
                        className="flex-1 bg-gradient-to-r from-brand-violet to-brand-teal text-white flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
                      >
                        <UserPlus size={16} /> Connect
                      </button>
                    )}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('/chat');
                      }}
                      className="p-2 aspect-square rounded-xl glass-panel flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <MessageSquare size={18} />
                    </button>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color }: any) {
  const colorMap: Record<string, string> = {
    violet: 'text-brand-violet bg-brand-violet/10',
    teal: 'text-brand-teal bg-brand-teal/10',
    amber: 'text-brand-amber bg-brand-amber/10',
    rose: 'text-brand-rose bg-brand-rose/10',
  };

  return (
    <div className="glass-card p-5 flex items-center gap-4">
      <div className={`p-3 rounded-xl ${colorMap[color]}`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-400">{title}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
      </div>
    </div>
  );
}
