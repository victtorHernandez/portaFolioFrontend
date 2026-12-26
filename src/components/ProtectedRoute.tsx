
import { Navigate, Outlet } from 'react-router-dom';

import { useAuthStore } from '../hooks/useAuthStore';
import { AuthLoadingScreen } from '../components/AuthLoadingScreen';

export const ProtectedRoute = () => {
    const { status } = useAuthStore();

    if (status === 'checking') {
        return <AuthLoadingScreen type="auth" />;
    }

    return status === 'authenticated'
        ? <Outlet />
        : <Navigate to="/login" replace />;
};
