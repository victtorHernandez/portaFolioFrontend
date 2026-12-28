
import { useState, type FormEvent } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';

import { useAuthStore } from '../hooks/useAuthStore';
import { ThemeToggle } from '../components/ThemeToggle';
import { LanguageSelector } from '../components/LanguageSelector';

export const LoginPage = () => {

    const navigate = useNavigate();

    const {
        status,
        errorMessage,
        startLogin,
        startGoogleLogin
    } = useAuthStore();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const isLoading = status === 'checking';

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        await startLogin(email, password);
    };

    return (
        
        <main className="login-page min-h-screen bg-[#edf5f4] flex items-center justify-center p-4 sm:p-8">

            <section className="w-full max-w-6xl min-h-[760px] bg-white grid grid-cols-1 md:grid-cols-2 shadow-2xl shadow-slate-900/10 overflow-hidden">

                {/* PANEL IZQUIERDO: LOGIN */}

                <section className="flex flex-col px-7 py-8 sm:px-12 lg:px-14">

                    {/* Navegación superior */}

                    

                    <div className="w-full max-w-md mx-auto flex-1 flex flex-col justify-center">

                        {/* Encabezado */}

                        <header className="mb-7">

                            <div className="flex items-center gap-2 position: absolute, top: 0, right: 0">
                                <ThemeToggle />
                            </div>  

                            <h1 className="text-2xl font-bold text-slate-900">
                                Login
                            </h1>
                            
                            <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                                Welcome! this login page is only for admin user, is your are not one. please
                                go back and see all the projects and perfil info
                            </p>

                            <nav className="flex items-center justify-between mb-10">
                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            className="text-slate-700 hover:text-[#399ca4] transition-colors text-2xl"
                            aria-label="Volver"
                        >
                            ←
                        </button>
                        
                    </nav>
                        </header>

                        {/* Formulario */}

                        <form onSubmit={handleSubmit} className="space-y-4">

                            {/* Email */}

                            <div>

                                <input
                                    id="email"
                                    type="email"
                                    placeholder="Type your email"
                                    autoComplete="username"
                                    required
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    disabled={isLoading}
                                    className="w-full h-12 px-4 bg-[#f0f0f0] border border-transparent text-sm text-slate-800 placeholder:text-slate-500 outline-none focus:bg-white focus:border-[#419da5] transition-all disabled:opacity-50"
                                />

                            </div>

                            {/* Password */}

                            <div>

                                <input
                                    id="password"
                                    type="password"
                                    placeholder="Type your password"
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    disabled={isLoading}
                                    className="w-full h-12 px-4 bg-[#f0f0f0] border border-transparent text-sm text-slate-800 placeholder:text-slate-500 outline-none focus:bg-white focus:border-[#419da5] transition-all disabled:opacity-50"
                                />

                            </div>

                            {/* Errores */}

                            {errorMessage && (
                                <p
                                    role="alert"
                                    className="text-sm text-red-600 bg-red-50 border border-red-100 p-3"
                                >
                                    {errorMessage}
                                </p>
                            )}

                            {/* Botón Login */}

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full h-12 mt-4 rounded-full bg-gradient-to-r from-[#419da5] to-[#368d97] text-white text-sm font-semibold shadow-md shadow-[#419da5]/20 hover:brightness-95 hover:shadow-lg transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {isLoading ? 'Iniciando sesión...' : 'Login Now'}
                            </button>

                        </form>

                        {/* Separador */}

                        <div className="flex items-center gap-4 my-7">

                            <div className="flex-1 h-px bg-slate-200" />

                        </div>

                        {/* Google Login */}

                        <div className="flex flex-col items-center gap-4">

                            <p className="text-sm text-slate-600">
                                You can also login with:
                            </p>

                            <GoogleLogin
                                onSuccess={async (credentialResponse) => {
                                    if (credentialResponse.credential) {
                                        await startGoogleLogin(
                                            credentialResponse.credential
                                        );
                                    }
                                }}
                                onError={() => {
                                    console.error(
                                        'Falló el inicio de sesión con Google'
                                    );
                                }}
                                theme="outline"
                                shape="rectangular"
                                text="continue_with"
                                size="large"
                                width="300"
                            />

                        </div>

                    </div>
                    {/* Footer */}
                    <footer className="mt-8 text-center text-xs text-slate-400">
                        © {new Date().getFullYear()} Portafolio Victor Hernandez.Todos los derechos reservados.
                    </footer>

                </section>

                {/* PANEL DERECHO: IMAGEN */}

                <aside
                    className="relative min-h-[280px] md:min-h-full bg-cover bg-center flex items-end overflow-hidden"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85')"
                    }}
                >

                    {/* Oscurecimiento de imagen */}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                    {/* Contenido */}

                    <div className="relative z-10 px-8 py-10 sm:px-12 sm:py-14 text-white">

                        <div className="flex items-start gap-4">

                            <span className="w-10 h-px bg-white mt-3 shrink-0" />

                            <div>

                                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                                    Start your journey now
                                </h2>

                                <p className="mt-3 text-sm text-white/90 leading-relaxed max-w-sm">
                                    Start create your amazing website with us!
                                    Login into your account now and welcome.
                                </p>

                            </div>

                        </div>

                    </div>

                </aside>

            </section>

        </main>
    );
};
