// este componente protege /admin : si status no es 
// authenticated, te redirige a /login

import {Navigate, Outlet} from 'react-router-dom';

import {useAuthStore } from '../hooks/useAuthStore';

export const ProtectedRoute = () =>{
    const {status} = useAuthStore();

    if(status === 'checking'){
        return <p>Cargando sesion...</p>;
    }
    return status === 'authenticated' ? <Outlet/> : <Navigate to="/login" replace />;

}