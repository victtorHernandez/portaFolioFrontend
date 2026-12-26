import { useEffect } from 'react';

import { Navigate, Route, Routes } from 'react-router-dom';

import { ProtectedRoute } from '../components/ProtectedRoute';
import { useAuthStore } from '../hooks/useAuthStore';
import { AdminProfilePage } from '../pages/AdminProfilePage';
import { AdminProjectsPage } from '../pages/AdminProjectsPage';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { ProjectDetailPage } from '../pages/ProjectDetailPage';
import { AuthLoadingScreen } from '../components/AuthLoadingScreen';




export const AppRouter = () => {
    const { status, checkAuthToken } = useAuthStore();

    useEffect(() => {
        void checkAuthToken();
        // checkAuthToken intentionally runs once on initial application load.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    


    if (status === 'checking') {
        return <AuthLoadingScreen type="auth" />;
    }



    return (
        <Routes>
            <Route
                path="/login"
                element={
                    status === 'authenticated'
                        ? <Navigate to="/admin" replace />
                        : <LoginPage />
                }
            />
            <Route element={<ProtectedRoute />}>
                <Route path="/admin" element={<AdminProfilePage />} />
                <Route path="/admin/projects" element={<AdminProjectsPage />} />
            </Route>

            <Route path="/" element={<HomePage />} />
            <Route path="/project/:slug" element={<ProjectDetailPage />} />

            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />
        </Routes>
    );
};