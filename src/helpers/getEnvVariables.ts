//Lee VITE_API_URL de forma segura

export const getEnvVariables = () => {
    return {
        VITE_API_URL:
            import.meta.env.VITE_API_URL ||
            'https://portfolio-backeend-production.up.railway.app/api',
        VITE_GOOGLE_CLIENT_ID: import.meta.env.VITE_GOOGLE_CLIENT_ID || '',
    };
};
