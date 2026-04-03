import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Network, LogIn, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  
  const { users, setCurrentUser } = useAppStore();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      navigate('/');
    } else {
      setError('Invalid email or password');
    }
  };


  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-8 md:p-10"
    >
      <div className="flex flex-col items-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-violet to-brand-teal flex items-center justify-center text-white shadow-lg shadow-brand-violet/20 mb-4">
          <Network size={32} />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
        <p className="text-gray-400 text-center">Sign in to your professional network</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4" autoComplete="off">
        {error && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/50 text-red-400 text-sm text-center">
            {error}
          </div>
        )}
        
        <div>
          <label className="block text-xs font-medium text-gray-300 mb-1">Email</label>
          <input
            type="email" required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="new-email"
            className="w-full bg-[#121420] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-violet/50"
            placeholder="Enter your email"
          />
        </div>
        
        <div className="relative">
          <label className="block text-xs font-medium text-gray-300 mb-1">Password</label>
          <input
            type={showPassword ? "text" : "password"} required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            className="w-full bg-[#121420] border border-white/10 rounded-xl px-4 py-3 pr-12 text-sm text-white focus:outline-none focus:border-brand-violet/50"
            placeholder="••••••••"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-[26px] p-1.5 rounded-lg border border-white/5 bg-white/5 text-gray-400 hover:text-brand-amber transition-colors outline-none"
            title="Toggle Visibility (Storm)"
          >
            <Zap size={16} className={showPassword ? "text-brand-amber fill-brand-amber bg-yellow-500/20 rounded-full" : ""} />
          </button>
        </div>

        <button 
          type="submit"
          className="w-full bg-gradient-to-r from-brand-violet to-brand-teal text-white font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 mt-4 shadow-lg shadow-brand-violet/20"
        >
          <LogIn size={20} />
          Sign In
        </button>
      </form>


      <p className="text-center text-sm text-gray-400 mt-8">
        Don't have an account?{' '}
        <Link to="/register" className="text-brand-teal hover:underline font-medium">Create one</Link>
      </p>
    </motion.div>
  );
}
