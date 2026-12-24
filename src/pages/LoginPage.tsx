
import { useState, type FormEvent } from 'react';
import { GoogleLogin } from '@react-oauth/google';

import { useAuthStore } from '../hooks/useAuthStore';

export const LoginPage = () => {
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
        <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4 lg:p-8">

            <section className="  w-full max-w-6xl min-h-[750px] bg-white rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] ;">

                {/* PANEL IZQUIERDO: IDENTIDAD CORPORATIVA */}
                <aside className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-100 via-blue-50 to-slate-200 p-12">

                    {/* Elementos decorativos */}
                    <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full border-[40px] border-white/40" />

                    <div className="absolute bottom-24 -left-24 w-80 h-80 rounded-full bg-blue-300/20 blur-3xl" />

                    {/* Logo */}
                    <div className="relative z-10 flex items-center gap-3">
                        {/* <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-800 flex items-center justify-center shadow-lg shadow-blue-500/30">
                            <span className="text-white text-2xl font-bold">A</span>
                        </div> */}
        
                        <span className="text-xl font-bold text-slate-900 tracking-tight">
                            PortaFolio
                        </span>
                    </div>

                    {/* Contenido principal */}
                    <div className="relative z-10 space-y-8">

                        {/* <div>
                            <span className="inline-block w-14 h-1 rounded-full bg-blue-600 mb-8" />

                            <h2 className="text-5xl font-bold text-slate-900 leading-tight tracking-tight">
                                Bienvenido
                                <br />
                                de nuevo
                            </h2>

                            <p className="mt-5 text-lg text-slate-600 max-w-sm leading-relaxed">
                                Inicia sesión en tu cuenta y continúa construyendo
                                grandes ideas.
                            </p>
                        </div> */}

                        {/* Elemento visual decorativo */}
                        {/* <div className="relative h-44 flex items-center justify-center">

                            <div className="absolute w-44 h-44 bg-blue-400/20 rounded-full blur-2xl" />

                            <div className="relative w-36 h-36 rounded-3xl bg-gradient-to-br from-blue-500 to-blue-900 shadow-2xl shadow-blue-900/30 rotate-[-8deg] flex items-center justify-center">

                                <span className="text-7xl text-white font-bold">
                                    A
                                </span>

                            </div>

                            <div className="absolute top-0 right-12 w-12 h-12 bg-white/80 rounded-xl shadow-lg rotate-12" />

                            <div className="absolute bottom-2 left-16 w-8 h-8 bg-blue-400/50 rounded-lg rotate-12" />

                        </div> */}

                    </div>

                    {/* Beneficios inferiores */}
                    {/* <div className="relative z-10 grid grid-cols-3 gap-4 border-t border-blue-900/10 pt-8">

                        <div>
                            <p className="text-sm font-semibold text-slate-800">
                                Seguro
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                                y confiable
                            </p>
                        </div>

                        <div>
                            <p className="text-sm font-semibold text-slate-800">
                                Acceso rápido
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                                y sencillo
                            </p>
                        </div>

                        <div>
                            <p className="text-sm font-semibold text-slate-800">
                                Disponible
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                                cuando quieras
                            </p>
                        </div>

                    </div> */}

                </aside>

                {/* PANEL DERECHO: FORMULARIO */}
                <section className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16 xl:px-20">

                    <div className="w-full max-w-md mx-auto">

                        {/* Logo para dispositivos móviles */}
                        
                        {/* <div className="lg:hidden flex justify-center mb-10">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-800 flex items-center justify-center shadow-lg shadow-blue-500/30">
                                <span className="text-white text-3xl font-bold">
                                    A
                                </span>
                            </div>
                        </div> */}

                        {/* Encabezado */}
                        <header className="mb-10">

                            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                                Bienvenido de nuevo
                            </h1>

                            <p className="mt-3 text-slate-500 text-base">
                                Inicia sesión en tu cuenta
                            </p>

                        </header>

                        {/* Formulario */}
                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* Email */}
                            <div className="space-y-2">

                                <label
                                    htmlFor="email"
                                    className="block text-sm font-semibold text-slate-700"
                                >
                                    Correo electrónico
                                </label>

                                <input
                                    id="email"
                                    type="email"
                                    placeholder="nombre@ejemplo.com"
                                    autoComplete="username"
                                    required
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    disabled={isLoading}
                                    className="w-full h-13 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:opacity-50"
                                />

                            </div>

                            {/* Contraseña */}
                            <div className="space-y-2">

                                <label
                                    htmlFor="password"
                                    className="block text-sm font-semibold text-slate-700"
                                >
                                    Contraseña
                                </label>

                                <input
                                    id="password"
                                    type="password"
                                    placeholder="Ingresa tu contraseña"
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    disabled={isLoading}
                                    className="w-full h-13 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:opacity-50"
                                />

                            </div>

                            {/* Recuperar contraseña */}
                            {/* <div className="flex justify-end">

                                <a
                                    href="#"
                                    className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
                                >
                                    ¿Olvidaste tu contraseña?
                                </a>

                            </div> */}

                            {/* Errores */}
                            {errorMessage && (
                                <p
                                    role="alert"
                                    className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl p-3"
                                >
                                    {errorMessage}
                                </p>
                            )}

                            {/* Botón principal */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full h-13 rounded-xl bg-gradient-to-r from-blue-800 to-blue-600 text-white font-semibold shadow-lg shadow-blue-700/20 hover:from-blue-900 hover:to-blue-700 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {isLoading ? 'Iniciando...' : 'Iniciar sesión'}
                            </button>

                        </form>

                        {/* Separador */}
                        <div className="flex items-center gap-4 my-8">

                            <div className="flex-1 h-px bg-slate-200" />

                            <span className="text-sm text-slate-400 whitespace-nowrap">
                                O continúa con
                            </span>

                            <div className="flex-1 h-px bg-slate-200" />

                        </div>

                        {/* Google Login */}
                        <div className="w-full flex justify-center">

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
                                width="350"
                            />

                        </div>

                        {/* Registro */}
                        {/* <p className="mt-10 text-center text-sm text-slate-500">

                            ¿No tienes una cuenta?

                            {' '}

                            <a
                                href="#"
                                className="font-semibold text-blue-600 hover:text-blue-800 transition-colors"
                            >
                                Regístrate
                            </a>

                        </p> */}

                    </div>
                    

                    {/* Footer */}
                    <footer className="mt-12 text-center text-xs text-slate-400">
                        © {new Date().getFullYear()} AppName. Todos los derechos reservados.
                    </footer>

                </section>

            </section>

        </main>
    );
};
