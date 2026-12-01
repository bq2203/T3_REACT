import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

// Solo usuarios con sesión iniciada
export default function ProtectedRoute() {
  const { isAuth } = useAuth();
  const location = useLocation();
  return isAuth ? <Outlet /> : <Navigate to="/login" replace state={{ from: location.pathname }} />;
}
