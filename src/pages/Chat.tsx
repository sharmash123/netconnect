import { useState, useRef, useEffect } from 'react';
import { Send, Users } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../lib/utils';

export default function Chat() {
  const { currentUser, users, messages, sendMessage } = useAppStore();
  const [activeChatId, setActiveChatId] = useState<number | null>(null);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  if (!currentUser) return null;

  // Connected users valid to chat
  const connections = users.filter(u => currentUser.connected.includes(u.id));

  // Default select first connection
  useEffect(() => {
    if (connections.length > 0 && !activeChatId) {
      setActiveChatId(connections[0].id);
    }
  }, [connections, activeChatId]);

  // Scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeChatId]);

  const activeChatMessages = messages.filter(m => 
    (m.senderId === currentUser.id && m.receiverId === activeChatId) ||
    (m.receiverId === currentUser.id && m.senderId === activeChatId)
  );

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || !activeChatId) return;
    sendMessage(currentUser.id, activeChatId, input.trim());
    setInput('');
  };

  return (
    <div className="h-[calc(100vh-8rem)] glass-panel overflow-hidden flex flex-col md:flex-row">
      
      {/* Sidebar Connections */}
      <div className="w-full md:w-80 border-b md:border-b-0 md:border-r border-white/10 flex flex-col h-1/3 md:h-full">
        <div className="p-5 border-b border-white/5">
          <h2 className="font-bold text-white text-lg">Messages</h2>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {connections.length === 0 ? (
            <div className="p-8 text-center text-gray-500 flex flex-col items-center">
              <Users size={32} className="mb-3 opacity-30" />
              <p className="text-sm">No connections yet.<br/>Go Explore to connect!</p>
            </div>
          ) : (
            connections.map(user => (
              <button
                key={user.id}
                onClick={() => setActiveChatId(user.id)}
                className={cn(
                  "w-full p-4 flex items-center gap-3 text-left transition-colors border-l-4",
                  activeChatId === user.id 
                    ? "bg-white/10 border-brand-violet" 
                    : "border-transparent hover:bg-white/5"
                )}
              >
                <div className="relative">
                  {user.avatarUrl ? (
                    <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-brand-panels border border-white/10 flex items-center justify-center text-white font-bold select-none">
                      {user.name.charAt(0)}
                    </div>
                  )}
                  <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#0b0d17] ${user.isOnline ? 'bg-green-500' : 'bg-[#0b0d17] border-gray-500'}`}></div>
                </div>
                <div className="overflow-hidden">
                  <p className="font-semibold text-white text-sm truncate">{user.name}</p>
                  <p className="text-xs text-gray-400 truncate">{user.title}</p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col h-2/3 md:h-full relative bg-[#0b0d17]/50">
        {!activeChatId ? (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            <p>Select a connection to start messaging</p>
          </div>
        ) : (
          <>
            {/* Messages Header */}
            <div className="p-4 border-b border-white/5 bg-[#121420]/80 backdrop-blur-md flex items-center gap-3 absolute top-0 w-full z-10">
              {users.find(u => u.id === activeChatId)?.avatarUrl ? (
                <img src={users.find(u => u.id === activeChatId)?.avatarUrl!} className="w-8 h-8 rounded-full object-cover" />
              ) : (
                <div className="w-8 h-8 rounded-full bg-brand-panels flex items-center justify-center text-xs font-bold text-white">
                  {users.find(u => u.id === activeChatId)?.name.charAt(0)}
                </div>
              )}
              <span className="font-semibold text-white">{users.find(u => u.id === activeChatId)?.name}</span>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 pt-20 space-y-4">
              {activeChatMessages.length === 0 ? (
                <div className="text-center text-gray-500 mt-10">
                  <p className="text-sm">This is the beginning of your conversation.<br/>Say hi!</p>
                </div>
              ) : (
                activeChatMessages.map(msg => {
                  const isMe = msg.senderId === currentUser.id;
                  return (
                    <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                      <div className={cn(
                        "max-w-[75%] px-4 py-2.5 rounded-2xl text-sm shadow-sm",
                        isMe 
                          ? "bg-brand-violet text-white rounded-br-sm" 
                          : "bg-white/10 text-white rounded-bl-sm"
                      )}>
                        {msg.text}
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input Form */}
            <div className="p-4 border-t border-white/5 bg-[#121420]">
              <div className="flex gap-2 mb-2 pb-2 overflow-x-auto border-b border-white/5">
                {['🔥', '🚀', '💻', '🤝', '💼', '⭐', '💡', '✅', '🙌'].map(emoji => (
                  <button
                    key={emoji}
                    onClick={() => setInput(prev => prev + emoji)}
                    className="p-1.5 hover:bg-white/10 rounded-lg text-lg transition-colors"
                    title={`Insert ${emoji}`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type your professional message..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-violet/50"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!input.trim()}
                  className="px-4 bg-gradient-to-r from-brand-violet to-brand-teal text-white rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center shadow-lg shadow-brand-violet/20"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
