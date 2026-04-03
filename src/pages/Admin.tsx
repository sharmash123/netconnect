import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Activity, Trash2, UserPlus, X, ShieldAlert, CalendarPlus } from 'lucide-react';
import type { Role } from '../types';

export default function Admin() {
  const { users, notifications, deleteUser, addUser, addEvent } = useAppStore();
  const [showModal, setShowModal] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false);
  
  // Modal states
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', role: 'Seeker' as Role, title: '', skills: '', exp: '', loc: ''
  });
  
  const [eventFormData, setEventFormData] = useState({
    title: '', description: '', date: '', imageUrl: ''
  });

  const validUsers = users.filter(u => u.id !== 999);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addUser({
      ...formData,
      skills: formData.skills.split(',').map(s => s.trim()),
      interests: ['Networking'],
      score: 50,
      connected: [],
      avatarUrl: null
    });
    setShowModal(false);
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    addEvent({
      ...eventFormData,
      imageUrl: eventFormData.imageUrl || undefined
    });
    setShowEventModal(false);
    setEventFormData({ title: '', description: '', date: '', imageUrl: '' });
  };

  return (
    <div className="flex flex-col xl:flex-row gap-6 pb-10 h-[calc(100vh-8rem)]">
      
      {/* Main Content - User Table */}
      <div className="flex-1 glass-panel flex flex-col overflow-hidden">
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-[#121420]/50 sticky top-0 z-10">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <ShieldAlert className="text-brand-rose" /> Platform Management
            </h1>
            <p className="text-sm text-gray-400 mt-1">Total Active Professionals: {validUsers.length}</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setShowEventModal(true)}
              className="bg-brand-violet hover:bg-brand-violet/80 text-white px-4 py-2 rounded-xl text-sm font-bold transition-colors flex items-center gap-2"
            >
              <CalendarPlus size={16} /> Add Event
            </button>
            <button 
              onClick={() => setShowModal(true)}
              className="bg-brand-teal hover:bg-brand-teal/80 text-[#08060d] px-4 py-2 rounded-xl text-sm font-bold transition-colors flex items-center gap-2"
            >
              <UserPlus size={16} /> Add User
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-0">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#121420] sticky top-0 z-10 shadow-sm border-b border-white/5">
              <tr>
                <th className="p-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">User</th>
                <th className="p-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">Role</th>
                <th className="p-4 text-xs uppercase tracking-wider text-gray-500 font-semibold hidden md:table-cell">Skills</th>
                <th className="p-4 text-xs uppercase tracking-wider text-gray-500 font-semibold">Score</th>
                <th className="p-4 text-xs uppercase tracking-wider text-gray-500 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {validUsers.map(user => (
                <tr key={user.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    {user.avatarUrl ? (
                      <img src={user.avatarUrl} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-brand-panels flex items-center justify-center text-xs font-bold text-white">
                        {user.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium text-white">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full ${user.role === 'Recruiter' ? 'bg-brand-amber/10 text-brand-amber' : 'bg-brand-teal/10 text-brand-teal'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4 hidden md:table-cell text-xs text-gray-400">
                    <div className="flex gap-1 flex-wrap max-w-[150px]">
                      {user.skills.slice(0,2).map(s => <span key={s} className="bg-white/10 px-1.5 py-0.5 rounded">{s}</span>)}
                      {user.skills.length > 2 && <span className="px-1.5 py-0.5 text-gray-600">+{user.skills.length - 2}</span>}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm font-mono text-white">{user.score}</span>
                  </td>
                  <td className="p-4 text-right">
                    <button 
                      onClick={() => deleteUser(user.id)}
                      className="p-1.5 text-gray-500 hover:text-brand-rose hover:bg-brand-rose/10 rounded transition-colors"
                      title="Delete User"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sidebar - Notifications */}
      <div className="w-full xl:w-80 glass-panel flex flex-col overflow-hidden max-h-full shrink-0">
        <div className="p-4 border-b border-white/10 bg-[#121420]/50 sticky top-0 flex items-center gap-2">
          <Activity size={18} className="text-brand-violet" />
          <h2 className="font-bold text-white">Live Activity Feed</h2>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.map(n => (
            <div key={n.id} className="p-3 rounded-lg bg-[#121420] border border-white/5 relative">
              {!n.isRead && <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-brand-violet" />}
              <p className="text-xs text-white max-w-[90%] leading-relaxed">{n.message}</p>
              <p className="text-[10px] text-gray-500 mt-2 font-mono">
                {new Date(n.timestamp).toLocaleTimeString()}
              </p>
            </div>
          ))}
          {notifications.length === 0 && (
            <p className="text-sm text-gray-500 text-center py-4">No activity yet</p>
          )}
        </div>
      </div>

      {/* Add User Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="glass-panel w-full max-w-md p-6 relative">
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold text-white mb-6">Add Professional manually</h2>
            
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Name</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-[#121420] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none" />
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Email</label>
                <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-[#121420] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">Role</label>
                  <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value as Role})} className="w-full bg-[#121420] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none">
                    <option value="Seeker">Seeker</option>
                    <option value="Recruiter">Recruiter</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">Title</label>
                  <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-[#121420] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Skills (csv)</label>
                <input required type="text" value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} className="w-full bg-[#121420] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none" />
              </div>
              
              <button type="submit" className="w-full bg-brand-violet text-white font-medium py-2 rounded-lg mt-4 hover:bg-brand-violet/80 transition-colors">
                Seed User
              </button>
            </form>
          </div>
        </div>
      )}
      
      {/* Add Event Modal */}
      {showEventModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="glass-panel w-full max-w-md p-6 relative">
            <button 
              onClick={() => setShowEventModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold text-white mb-6">Create New Event</h2>
            
            <form onSubmit={handleAddEvent} className="space-y-4">
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Event Title</label>
                <input required type="text" value={eventFormData.title} onChange={e => setEventFormData({...eventFormData, title: e.target.value})} className="w-full bg-[#121420] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none" />
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Description</label>
                <textarea required value={eventFormData.description} onChange={e => setEventFormData({...eventFormData, description: e.target.value})} className="w-full bg-[#121420] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none min-h-[80px]" />
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Date (YYYY-MM-DD)</label>
                <input required type="date" value={eventFormData.date} onChange={e => setEventFormData({...eventFormData, date: e.target.value})} className="w-full bg-[#121420] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none" />
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Cover Image URL (Optional)</label>
                <input type="url" placeholder="https://example.com/image.jpg" value={eventFormData.imageUrl || ''} onChange={e => setEventFormData({...eventFormData, imageUrl: e.target.value})} className="w-full bg-[#121420] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none" />
              </div>
              
              <button type="submit" className="w-full bg-brand-violet text-white font-medium py-2 rounded-lg mt-4 hover:bg-brand-violet/80 transition-colors">
                Publish Event
              </button>
            </form>
          </div>
        </div>
      )}
      
    </div>
  );
}
