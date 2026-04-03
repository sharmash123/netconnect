import { useState, useRef } from 'react';
import { Camera, Save, Star } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function Profile() {
  const { currentUser, updateUser } = useAppStore();
  
  if (!currentUser) return null;

  const [formData, setFormData] = useState({
    title: currentUser.title,
    skills: currentUser.skills.join(', '),
    interests: currentUser.interests.join(', ')
  });
  
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      updateUser(currentUser.id, { avatarUrl: url });
    }
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      updateUser(currentUser.id, {
        title: formData.title,
        skills: formData.skills.split(',').map(s => s.trim()).filter(Boolean),
        interests: formData.interests.split(',').map(s => s.trim()).filter(Boolean),
      });
      setIsSaving(false);
    }, 600);
  };

  const scoreCircumference = 2 * Math.PI * 40;
  const scoreOffset = scoreCircumference - (currentUser.score / 100) * scoreCircumference;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      
      {/* Hero Section */}
      <div className="glass-panel overflow-hidden relative">
        <div className="h-32 bg-gradient-to-r from-[#121420] via-[#1a1d2d] to-[#121420] border-b border-white/5 relative">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-violet to-transparent" />
        </div>
        
        <div className="px-8 pb-8">
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-end -mt-16 relative z-10">
            
            <div className="relative group">
              <div className="w-32 h-32 rounded-full border-4 border-[#0b0d17] bg-[#121420] overflow-hidden flex items-center justify-center shadow-xl">
                {currentUser.avatarUrl ? (
                  <img src={currentUser.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-4xl font-bold text-white">{currentUser.name.charAt(0)}</span>
                )}
              </div>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 p-2 bg-brand-violet rounded-full text-white shadow-lg hover:scale-110 transition-transform"
              >
                <Camera size={20} />
              </button>
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
            </div>

            <div className="flex-1 mb-2">
              <h1 className="text-3xl font-bold text-white mb-1">{currentUser.name}</h1>
              <p className="text-brand-violet font-medium text-lg">{currentUser.title}</p>
              <div className="flex items-center gap-4 text-sm text-gray-400 mt-2">
                 <span>{currentUser.role}</span>
                 <span>•</span>
                 <span>{currentUser.loc}</span>
              </div>
            </div>

            {/* Circular Gauge */}
            <div className="flex flex-col items-center justify-center p-4 bg-[#121420] rounded-2xl border border-white/5 shadow-inner">
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90">
                  <circle cx="48" cy="48" r="40" fill="none" stroke="#2e303a" strokeWidth="6" />
                  <circle 
                    cx="48" cy="48" r="40" fill="none" 
                    stroke="url(#scoreGrad)" strokeWidth="6" 
                    strokeDasharray={scoreCircumference} 
                    strokeDashoffset={scoreOffset} 
                    strokeLinecap="round" 
                    className="transition-all duration-1000 ease-out"
                  />
                  <defs>
                    <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f04e6a" />
                      <stop offset="50%" stopColor="#f5a623" />
                      <stop offset="100%" stopColor="#22d98a" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-2xl font-bold text-white leading-none">{currentUser.score}</span>
                </div>
              </div>
              <p className="text-[10px] uppercase font-bold text-gray-500 mt-2 tracking-widest flex items-center gap-1">
                <Star size={10} className="text-brand-amber text-xs" /> Success Score
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Editor Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 glass-panel p-8 space-y-6">
          <h2 className="text-xl font-bold text-white border-b border-white/10 pb-4">Edit Profile details</h2>
          
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Headline / Title</label>
            <input 
              type="text" 
              value={formData.title} 
              onChange={e => setFormData({...formData, title: e.target.value})}
              className="w-full bg-[#121420] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-violet/50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Skills</label>
            <textarea 
              value={formData.skills} 
              onChange={e => setFormData({...formData, skills: e.target.value})}
              rows={3}
              className="w-full bg-[#121420] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-violet/50 resize-none"
            />
            <p className="text-xs text-gray-500 mt-2">Separate skills with commas. These highly impact your NLP match score.</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Professional Interests</label>
            <textarea 
              value={formData.interests} 
              onChange={e => setFormData({...formData, interests: e.target.value})}
              rows={3}
              className="w-full bg-[#121420] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-violet/50 resize-none"
            />
          </div>

          <div className="pt-4 border-t border-white/10 flex justify-end">
            <button 
              onClick={handleSave}
              disabled={isSaving}
              className="bg-brand-violet hover:bg-brand-violet/80 text-white px-6 py-2.5 rounded-xl font-medium transition-colors flex items-center gap-2"
            >
              <Save size={18} />
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel p-6">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Account Status</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Email</span>
                <span className="text-white truncate max-w-[120px]">{currentUser.email}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Experience Level</span>
                <span className="text-white">{currentUser.exp}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">Network Size</span>
                <span className="text-white">{currentUser.connected.length} Conns</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
