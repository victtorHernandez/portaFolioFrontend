import { useTheme } from '../hooks/useTheme';
import '../styles/components/ThemeToggle.css';

export const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();
    const isLight = theme === 'light';

    return (
        <button
            type="button"
            className="theme-toggle"
            data-theme={theme}
            onClick={toggleTheme}
            aria-label={isLight ? 'Activar modo oscuro' : 'Activar modo claro'}
            title={isLight ? 'Activar modo oscuro' : 'Activar modo claro'}
        >
            <svg
                className="theme-toggle__icon theme-toggle__sun"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
            >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
            </svg>

            <svg
                className="theme-toggle__icon theme-toggle__moon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M20.4 15.1A8.5 8.5 0 0 1 8.9 3.6a8.5 8.5 0 1 0 11.5 11.5Z" />
            </svg>
        </button>
    );
};

