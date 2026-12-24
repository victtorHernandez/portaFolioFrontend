// este hook coordina AXIOS + redux para los componentes (loginPage, appRouter) 
// no tengan logica HTTP

import {AxiosError} from 'axios';
import {portfolioApi} from '../api/portfolioApi';
import {useAppDispatch, useAppSelector} from '../store/hooks';

import {onChecking, onLogin, onLogout} from '../store/auth/authSlice';

import type {LoginResponse, MeResponse} from '../types';

export const useAuthStore = () =>{
    const {status, user, errorMessage}  = useAppSelector((state)=> state.auth);
    const dispatch = useAppDispatch();

    const startLogin = async (email: string, password: string): Promise<boolean> =>{
        dispatch(onChecking());
        try{
            const {data} = await portfolioApi.post<LoginResponse>('/auth/login', {
                email,
                password,
            });
            localStorage.setItem('token', data.token);
            dispatch(onLogin(data.user));
            return true;
        }catch(err){
            localStorage.removeItem('token');
            const error =err as AxiosError<{msg?: string}>;
            const msg = error.response?.data?.msg || 'No se pudo iniciar sesion. Revisa tus credenciales';
            dispatch(onLogout(msg));
            return false;
        }
    };

    const checkAuthToken = async () : Promise<void> =>{
        const token = localStorage.getItem('token');
        if(!token){
            dispatch(onLogout());
            return;
        }


        dispatch(onChecking());
        try{
            const {data} = await portfolioApi.get<MeResponse>('/auth/me');
            dispatch(onLogin(data.user));
        }catch{
            localStorage.removeItem('token');
            dispatch(onLogout());
        }
    };

    const startLogout = () : void =>{
        localStorage.removeItem('token');
        dispatch(onLogout());
    };


    const startGoogleLogin = async (idToken: string): Promise<boolean> => {
        dispatch(onChecking());
        try {
            const {data} = await portfolioApi.post<LoginResponse>('/auth/google', {
                idToken,
            });
            localStorage.setItem('token', data.token);
            dispatch(onLogin(data.user));
            return true;
        } catch (err) {
            localStorage.removeItem('token');
            const error = err as AxiosError<{msg?: string}>;
            const msg = error.response?.data?.msg || 'No se pudo iniciar sesion con Google.';
            dispatch(onLogout(msg));
            return false;
        }
    };



    return {
        status,
        user,
        errorMessage,
        startLogin,
        checkAuthToken,
        startLogout,
        startGoogleLogin
    };
};




