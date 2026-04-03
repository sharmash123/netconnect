import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './layout/MainLayout';
import { AuthLayout } from './layout/AuthLayout';

import Login from './pages/Login';
import Register from './pages/Register';
import Explore from './pages/Explore';
import Recommendations from './pages/Recommendations';
import Events from './pages/Events';
import Profile from './pages/Profile';
import Chat from './pages/Chat';
import Admin from './pages/Admin';
import { useAppStore } from './store/useAppStore';

function AdminRoute({ children }: { children: React.ReactNode }) {
  const { currentUser } = useAppStore();
  if (currentUser?.role !== 'Admin') {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        <Route element={<MainLayout />}>
          <Route path="/" element={<Explore />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/events" element={<Events />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/chat" element={<Chat />} />
          
          <Route path="/admin" element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          } />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
