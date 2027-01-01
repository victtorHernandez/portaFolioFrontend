

import '../styles/components/AuthLoadingScreen.css';

export type LoadingScreenType =
    | 'auth'
    | 'profile'
    | 'projects'
    | 'portfolio'
    | 'project';

interface AuthLoadingScreenProps {
    type?: LoadingScreenType;
    message?: string;
}



const loadingMessages: Record<LoadingScreenType, string> = {
    auth: 'Preparando tu espacio de trabajo',
    profile: 'Cargando la información de tu perfil',
    projects: 'Cargando tus proyectos',
    portfolio: 'Cargando el portafolio',
    project: 'Cargando el proyecto',
};


export const AuthLoadingScreen = ({
    type = 'auth',
    message,
}: AuthLoadingScreenProps) => {
    return (
        <div className="auth-loading" role="status" aria-live="polite" aria-busy="true">
            <div className="auth-loading__content">
                <div className="auth-loading__icon">
                    <img src="https://res.cloudinary.com/tixdsxh7/raw/upload/v1798818656/2b_sin_fondo_optimizado.apng" alt="" />
                </div>
                <h2>Autenticando usuario</h2>

                <p>{message ?? loadingMessages[type]}</p>

                <div className="auth-loading__progress">
                    <div className="auth-loading__progress-bar"></div>
                </div>
            </div>
        </div>
    );
};
