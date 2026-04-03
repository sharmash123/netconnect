export type Role = 'Seeker' | 'Recruiter' | 'Admin';

export interface User {
  id: number;
  name: string;
  role: Role;
  title: string;
  email: string;
  password?: string;
  skills: string[];
  interests: string[];
  exp: string;
  loc: string;
  score: number;
  connected: number[];
  avatarUrl: string | null;
  isOnline?: boolean;
}

export interface AppEvent {
  id: number;
  title: string;
  description: string;
  date: string;
  joined_users: number[];
  imageUrl?: string;
}

export interface AdminNotification {
  id: number;
  message: string;
  timestamp: string;
  isRead: boolean;
}

export interface Message {
  id: number;
  senderId: number;
  receiverId: number;
  text: string;
  timestamp: string;
}

export interface AppState {
  users: User[];
  events: AppEvent[];
  notifications: AdminNotification[];
  messages: Message[];
  currentUser: User | null;
  
  // Actions
  setCurrentUser: (user: User | null) => void;
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (id: number, data: Partial<User>) => void;
  deleteUser: (id: number) => void;
  connectUsers: (userIdA: number, userIdB: number) => void;
  
  addEvent: (event: Omit<AppEvent, 'id' | 'joined_users'>) => void;
  joinEvent: (eventId: number, userId: number) => void;
  addNotification: (message: string) => void;
  markNotificationsRead: () => void;
  
  sendMessage: (senderId: number, receiverId: number, text: string) => void;
  simulateReply: (receiverId: number, senderId: number) => void;
}
