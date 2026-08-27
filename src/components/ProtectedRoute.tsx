import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/layouts/contexts/AuthContext';

export default function ProtectedRoute() {
  const { isAuthenticated, isReady } = useAuth();

  if (!isReady) {
    return <p className="p-6 text-sm text-zinc-500">Loading…</p>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
