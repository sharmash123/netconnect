import { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Network, Upload, UserPlus, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import type { Role } from '../types';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', role: 'Seeker' as Role, title: '', skills: '', interests: '', exp: 'Entry', loc: ''
  });
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  
  const { addUser, users } = useAppStore();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatarUrl(url);
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password || !formData.title || !formData.skills) {
      setError('Please fill in all required fields');
      return;
    }
    
    if (users.some(u => u.email === formData.email)) {
      setError('Email already exists');
      return;
    }

    const newUser = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role,
      title: formData.title,
      skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean),
      interests: formData.interests.split(',').map(s => s.trim()).filter(Boolean),
      exp: formData.exp,
      loc: formData.loc,
      score: 50, // Starting score
      connected: [],
      avatarUrl
    };

    addUser(newUser);
    
    // Instead of auto-login, show success
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel p-8 max-w-md mx-auto my-16 text-center"
      >
        <div className="w-20 h-20 rounded-full bg-brand-teal/20 flex items-center justify-center mx-auto mb-6 text-brand-teal">
          <UserPlus size={40} />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Account Created!</h2>
        <p className="text-gray-400 mb-8">
          Your account has been successfully created. Go and login to make connections and access your professional dashboard.
        </p>
        <button 
          onClick={() => navigate('/login')}
          className="w-full bg-gradient-to-r from-brand-violet to-brand-teal text-white font-bold py-3 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-brand-teal/20"
        >
          Go to Login
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-6 md:p-8 max-w-2xl mx-auto my-8"
    >
      <div className="flex flex-col items-center mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-violet to-brand-teal flex items-center justify-center text-white mb-2">
          <Network size={24} />
        </div>
        <h1 className="text-2xl font-bold text-white mb-1">Create Account</h1>
        <p className="text-sm text-gray-400">Join the next-gen professional network</p>
      </div>

      <form onSubmit={handleRegister} className="space-y-4" autoComplete="off">
        {error && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/50 text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        <div className="flex flex-col items-center mb-6">
          <div 
            className="w-24 h-24 rounded-full border-2 border-dashed border-gray-500 bg-[#121420] flex flex-col items-center justify-center overflow-hidden cursor-pointer hover:border-brand-violet transition-colors relative group"
            onClick={() => fileInputRef.current?.click()}
          >
            {avatarUrl ? (
              <img src={avatarUrl} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <>
                <Upload size={24} className="text-gray-400 group-hover:text-brand-violet" />
                <span className="text-[10px] text-gray-400 mt-1">Upload</span>
              </>
            )}
          </div>
          <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Full Name *</label>
            <input
              type="text" required autoComplete="off"
              value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
              className="w-full bg-[#121420] border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-violet/50"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Email/Phone *</label>
            <input
              type="text" required autoComplete="new-email"
              value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
              className="w-full bg-[#121420] border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-violet/50"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Password *</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"} required autoComplete="new-password"
                value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})}
                className="w-full bg-[#121420] border border-white/10 rounded-xl px-3 py-2 pr-10 text-sm text-white focus:outline-none focus:border-brand-violet/50"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-1.5 p-1 rounded-lg border border-white/5 bg-white/5 text-gray-400 hover:text-brand-amber transition-colors outline-none"
                title="Toggle Visibility (Storm)"
              >
                <Zap size={14} className={showPassword ? "text-brand-amber fill-brand-amber bg-yellow-500/20 rounded-full" : ""} />
              </button>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Role</label>
            <select
              value={formData.role} onChange={e => setFormData({...formData, role: e.target.value as Role})}
              className="w-full bg-[#121420] border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-violet/50"
            >
              <option value="Seeker">Seeker</option>
              <option value="Recruiter">Recruiter</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Professional Title *</label>
            <input
              type="text" required placeholder="e.g. AI Developer" autoComplete="off"
              value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}
              className="w-full bg-[#121420] border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-violet/50"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Location</label>
            <input
              type="text"
              value={formData.loc} onChange={e => setFormData({...formData, loc: e.target.value})}
              className="w-full bg-[#121420] border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-violet/50"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-gray-300 mb-1">Skills (comma separated) *</label>
            <input
              type="text" required placeholder="React, Node.js, Python"
              value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})}
              className="w-full bg-[#121420] border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-violet/50"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-gray-300 mb-1">Interests (comma separated)</label>
            <input
              type="text" placeholder="AI Research, Web3"
              value={formData.interests} onChange={e => setFormData({...formData, interests: e.target.value})}
              className="w-full bg-[#121420] border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-violet/50"
            />
          </div>
        </div>

        <button 
          type="submit"
          className="w-full bg-gradient-to-r from-brand-violet to-brand-teal text-white font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 mt-6 shadow-lg shadow-brand-violet/20"
        >
          <UserPlus size={20} />
          Create Account
        </button>
      </form>

      <p className="text-center text-sm text-gray-400 mt-6">
        Already have an account?{' '}
        <Link to="/login" className="text-brand-teal hover:underline font-medium">Sign in</Link>
      </p>
    </motion.div>
  );
}
