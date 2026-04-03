import { motion } from 'framer-motion';
import { X, MapPin, Briefcase, Star, ShieldCheck, Zap } from 'lucide-react';
import type { User } from '../types';
import { useAppStore } from '../store/useAppStore';

interface UserProfileModalProps {
  user: User;
  onClose: () => void;
}

export function UserProfileModal({ user, onClose }: UserProfileModalProps) {
  const { currentUser, connectUsers } = useAppStore();
  const isConnected = currentUser?.connected.includes(user.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#060810]/80 backdrop-blur-sm"
      />
      
      {/* Modal Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="glass-panel w-full max-w-2xl overflow-hidden relative z-10 flex flex-col"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
        >
          <X size={20} />
        </button>

        {/* Banner */}
        <div className="h-40 w-full relative bg-gradient-to-tr from-brand-violet to-brand-amber overflow-hidden">
          <div className="absolute inset-0 bg-black/20" />
          {/* Abstract background symbols */}
          <div className="absolute -top-10 -right-10 text-white/10 rotate-12">
            <Zap size={150} />
          </div>
          <div className="absolute -bottom-10 -left-10 text-white/10 -rotate-12">
            <Star size={120} />
          </div>
        </div>

        {/* Profile Info */}
        <div className="px-8 pb-8 relative flex-1">
          {/* Avatar overlap */}
          <div className="flex justify-between items-end -mt-16 mb-4">
            <div className="relative">
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.name} className="w-32 h-32 rounded-2xl object-cover border-4 border-[#0b0d17] shadow-xl bg-[#121420]" />
              ) : (
                <div className="w-32 h-32 rounded-2xl bg-[#0b0d17] border-4 border-[#121420] shadow-xl flex items-center justify-center text-4xl font-bold text-white uppercase">
                  {user.name.charAt(0)}
                </div>
              )}
              <div className={`absolute bottom-2 right-2 w-5 h-5 rounded-full border-4 border-[#0b0d17] ${user.isOnline ? 'bg-green-500' : 'bg-gray-500'}`}></div>
            </div>

            {/* Exclusive Symbols Badges */}
            <div className="flex gap-2 mb-2">
              <div className="p-2 bg-brand-violet/20 border border-brand-violet/30 rounded-lg text-brand-violet transition-transform hover:scale-110" title="Top Contributor">
                <Star size={18} fill="currentColor" />
              </div>
              <div className="p-2 bg-brand-amber/20 border border-brand-amber/30 rounded-lg text-brand-amber transition-transform hover:scale-110" title="Verified Professional">
                <ShieldCheck size={18} />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Header Details */}
            <div>
              <h1 className="text-3xl font-bold text-white leading-tight">{user.name}</h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2 text-gray-400">
                <div className="flex items-center gap-1.5 text-brand-teal">
                  <Briefcase size={16} />
                  <span className="font-medium">{user.title}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin size={16} />
                  <span>{user.loc}</span>
                </div>
                <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider ${
                  user.role === 'Admin' ? 'bg-red-500/10 text-red-400' :
                  user.role === 'Recruiter' ? 'bg-brand-amber/10 text-brand-amber' :
                  'bg-brand-teal/10 text-brand-teal'
                }`}>
                  {user.role}
                </span>
              </div>
            </div>

            {/* Stats / Score Box */}
            <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Global Scale Success</p>
                <div className="flex items-end gap-2">
                  <p className="text-2xl font-bold text-white leading-none">{user.score}%</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Network Connections</p>
                <div className="flex items-end gap-2">
                  <p className="text-2xl font-bold text-white leading-none">{user.connected.length}</p>
                </div>
              </div>
            </div>

            {/* Skills & Interests */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-semibold text-white mb-3">Top Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {user.skills.map(skill => (
                    <span key={skill} className="px-3 py-1.5 text-xs font-medium bg-[#121420] border border-white/10 rounded-lg text-gray-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-semibold text-white mb-3">Interests</h3>
                <div className="flex flex-wrap gap-2">
                  {user.interests.map(interest => (
                    <span key={interest} className="px-3 py-1.5 text-xs font-medium bg-brand-violet/10 border border-brand-violet/20 rounded-lg text-brand-violet">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Action Bar */}
            {currentUser && currentUser.id !== user.id && (
              <div className="pt-4 mt-2 border-t border-white/10 flex gap-4">
                {isConnected ? (
                  <button disabled className="w-full py-3 rounded-xl bg-white/5 text-gray-400 font-bold border border-transparent">
                    Already Connected
                  </button>
                ) : (
                  <button 
                    onClick={() => {
                      connectUsers(currentUser.id, user.id);
                      onClose();
                    }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-violet to-brand-teal text-white font-bold shadow-lg shadow-brand-violet/20 hover:opacity-90 transition-opacity"
                  >
                    Send Connection Request
                  </button>
                )}
              </div>
            )}
            
          </div>
        </div>
      </motion.div>
    </div>
  );
}
