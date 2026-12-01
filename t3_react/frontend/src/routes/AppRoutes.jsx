import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from '../shared/components/ProtectedRoute';
import RoleRoute from '../shared/components/RoleRoute';
import LandingPage from '../feature/landing/LandingPage';
import LoginPage from '../feature/auth/LoginPage';
import RegisterPage from '../feature/auth/RegisterPage';
import ForgotPasswordPage from '../feature/auth/ForgotPasswordPage';
import DashboardLayout from '../feature/dashboard/DashboardLayout';
import DashboardHome from '../feature/dashboard/DashboardHome';
import GameGuidePage from '../feature/info/GameGuidePage';
import LevelsPage from '../feature/info/LevelsPage';
import StorePage from '../feature/store/StorePage';
import AdminPage from '../feature/admin/AdminPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="guia" element={<GameGuidePage />} />
          <Route path="niveles" element={<LevelsPage />} />
          <Route path="tienda" element={<StorePage />} />
          <Route element={<RoleRoute roles={['admin']} />}>
            <Route path="admin" element={<AdminPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
