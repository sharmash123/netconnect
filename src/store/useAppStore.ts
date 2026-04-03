import { create } from 'zustand';
import type { AppState, User, AppEvent, AdminNotification, Message } from '../types';

const INITIAL_USERS: User[] = [
  { id: 1, name: "D. Sharmash", role: "Seeker", title: "AI Developer", email: "sharmash@test.com", password: "password123", skills: ["Python", "Machine Learning", "NLP"], interests: ["AI Research"], exp: "Entry", loc: "Nandyal", score: 85, connected: [], avatarUrl: null, isOnline: true },
  { id: 2, name: "D. Chinna Jamalu", role: "Seeker", title: "Full-Stack Engineer", email: "jamalu@test.com", password: "password123", skills: ["React", "Node.js", "MongoDB"], interests: ["Web3"], exp: "Mid", loc: "Nandyal", score: 82, connected: [], avatarUrl: null, isOnline: false },
  { id: 3, name: "G. Giridhara Reddy", role: "Seeker", title: "Cloud Architect", email: "giri@test.com", password: "password123", skills: ["AWS", "Docker", "Kubernetes"], interests: ["DevOps"], exp: "Senior", loc: "Hyderabad", score: 88, connected: [], avatarUrl: null, isOnline: true },
  { id: 4, name: "B. Suchendra Reddy", role: "Seeker", title: "Data Scientist", email: "suchi@test.com", password: "password123", skills: ["Python", "TensorFlow", "SQL"], interests: ["Big Data"], exp: "Mid", loc: "Bangalore", score: 80, connected: [], avatarUrl: null, isOnline: false },
  { id: 5, name: "P. Bhaskar", role: "Recruiter", title: "Technical Hiring Manager", email: "bhaskar@test.com", password: "password123", skills: ["Cloud Computing", "AI"], interests: ["Tech Hiring"], exp: "Lead", loc: "SREC Nandyal", score: 95, connected: [], avatarUrl: null, isOnline: true },
  { id: 6, name: "Dr. S. MD. Farooq", role: "Recruiter", title: "Head of Engineering", email: "farooq@test.com", password: "password123", skills: ["Team Leadership", "System Design"], interests: ["Research"], exp: "Lead", loc: "SREC Nandyal", score: 98, connected: [], avatarUrl: null, isOnline: true },
  { id: 999, name: "Admin Manager", role: "Admin", title: "System Administrator", email: "mas@123", password: "mas@123", skills: ["Administration"], interests: ["System Health"], exp: "Lead", loc: "HQ", score: 100, connected: [], avatarUrl: null, isOnline: true },
  { id: 7, name: "Srinivas", role: "Seeker", title: "Software Engineer", email: "srinivas@test.com", password: "password123", skills: ["React", "Typescript", "Node.js"], interests: ["Web Development", "AI"], exp: "Mid", loc: "Bangalore", score: 75, connected: [], avatarUrl: null, isOnline: true }
];

const INITIAL_EVENTS: AppEvent[] = [
  { id: 101, title: "SREC Hackathon 2026", description: "Annual coding event at SREC. Build AI-driven solutions.", date: "2026-05-15", joined_users: [], imageUrl: "https://static.wixstatic.com/media/1e5345_8e317b628c3947d4a0d04718548e2477~mv2.jpeg/v1/fill/w_980,h_551,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/1e5345_8e317b628c3947d4a0d04718548e2477~mv2.jpeg" },
  { id: 102, title: "TCS Campus Placement", description: "Hiring drive for 2026 graduates. Focus on Full-Stack and AI roles.", date: "2026-08-20", joined_users: [] },
  { id: 103, title: "Global AI Summit", description: "Connect with researchers worldwide.", date: "2026-11-05", joined_users: [] }
];

const channel = new BroadcastChannel('netconnect_sync');

export const useAppStore = create<AppState>((set, get) => {
  // Listen for sync messages from other tabs
  channel.onmessage = (event) => {
    if (event.data.type === 'SYNC') {
      const { users, events, notifications, messages } = event.data.payload;
      set((state) => ({
        users, events, notifications, messages,
        // Ensure currentUser gets hot-swapped state updates without logging them out
        currentUser: users.find((u: User) => u.id === state.currentUser?.id) || state.currentUser
      }));
    }
  };

  const broadcastAndSet = (stateUpdater: (state: AppState) => Partial<AppState>) => {
    set((state) => {
      const newState = stateUpdater(state);
      // Wait for React batching then broadcast
      setTimeout(() => {
        const fullState = get();
        channel.postMessage({
          type: 'SYNC',
          payload: {
            users: fullState.users,
            events: fullState.events,
            notifications: fullState.notifications,
            messages: fullState.messages
          }
        });
      }, 0);
      return newState;
    });
  };

  return {
    users: INITIAL_USERS,
    events: INITIAL_EVENTS,
    notifications: [],
    messages: [],
    currentUser: null,

    setCurrentUser: (user) => set({ currentUser: user }),
    
    addUser: (userData) => broadcastAndSet((state) => {
      const newUser = { ...userData, id: Date.now(), isOnline: true };
      const notif: AdminNotification = {
        id: Date.now() + 1,
        message: `New Account Created: ${newUser.name}`,
        timestamp: new Date().toISOString(),
        isRead: false
      };
      return {
        users: [...state.users, newUser],
        notifications: [notif, ...state.notifications]
      };
    }),

    updateUser: (id, data) => broadcastAndSet((state) => {
      const newUsers = state.users.map(u => u.id === id ? { ...u, ...data } : u);
      const updatedCurrent = state.currentUser?.id === id ? { ...state.currentUser, ...data } : state.currentUser;
      return { users: newUsers, currentUser: updatedCurrent };
    }),
    
    deleteUser: (id) => broadcastAndSet((state) => ({
      users: state.users.filter(u => u.id !== id)
    })),

    connectUsers: (userIdA, userIdB) => broadcastAndSet((state) => {
    const addScore = (u: User) => ({ ...u, score: u.score + 2 });
    
    const newUsers = state.users.map(u => {
      if (u.id === userIdA) {
        return addScore({ ...u, connected: [...u.connected, userIdB] });
      }
      if (u.id === userIdB) {
        return addScore({ ...u, connected: [...u.connected, userIdA] });
      }
      return u;
    });

    const notif: AdminNotification = {
      id: Date.now(),
      message: `New Connection: User ${userIdA} & User ${userIdB}`,
      timestamp: new Date().toISOString(),
      isRead: false
    };

    // Auto-generate a connection success message to pop up in the inbox
    const connectMessage: Message = {
      id: Date.now() + 2,
      senderId: userIdA,
      receiverId: userIdB,
      text: "👋 Hi! I'd love to connect and add you to my professional network!",
      timestamp: new Date().toISOString()
    };

    return { 
      users: newUsers, 
      notifications: [notif, ...state.notifications],
      messages: [...state.messages, connectMessage],
      currentUser: newUsers.find(u => u.id === state.currentUser?.id) || state.currentUser
    };
  }),

    addEvent: (eventData) => broadcastAndSet((state) => {
      const newEvent: AppEvent = { ...eventData, id: Date.now(), joined_users: [] };
      const notif: AdminNotification = {
        id: Date.now(),
        message: `New Event Created: ${newEvent.title}`,
        timestamp: new Date().toISOString(),
        isRead: false
      };
      return {
        events: [...state.events, newEvent],
        notifications: [notif, ...state.notifications]
      };
    }),

    joinEvent: (eventId, userId) => broadcastAndSet((state) => {
      const newEvents = state.events.map(e => 
        e.id === eventId ? { ...e, joined_users: [...e.joined_users, userId] } : e
      );
      return { events: newEvents };
    }),

    addNotification: (message) => broadcastAndSet((state) => ({
      notifications: [{ id: Date.now(), message, timestamp: new Date().toISOString(), isRead: false }, ...state.notifications]
    })),

    markNotificationsRead: () => broadcastAndSet((state) => ({
      notifications: state.notifications.map(n => ({ ...n, isRead: true }))
    })),

    sendMessage: (senderId, receiverId, text) => broadcastAndSet((state) => {
      const newMsg: Message = {
        id: Date.now(),
        senderId,
        receiverId,
        text,
        timestamp: new Date().toISOString()
      };
      
      const newUsers = state.users.map(u => u.id === senderId ? { ...u, score: u.score + 2 } : u);
      return { 
        messages: [...state.messages, newMsg],
        users: newUsers,
        currentUser: newUsers.find(u => u.id === state.currentUser?.id) || state.currentUser
      };
    }),

    // Removed auto simulateReply so manual tab-to-tab chatting is realistic
    simulateReply: () => {}
  }
});
