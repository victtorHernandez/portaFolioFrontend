import { Link } from 'react-router-dom';
import type { CSSProperties } from 'react';
import '../../styles/components/admin/AdminNavigation.css';

interface AdminNavigationProps {
    active: 'profile' | 'projects';
}

export const AdminNavigation = ({ active }: AdminNavigationProps) => {
    const inactiveStyle: CSSProperties = {
        padding: '0.55rem 0.75rem',
        borderRadius: 8,
        color: '#64748B',
        fontSize: '0.875rem',
        fontWeight: 700,
        textDecoration: 'none',
        whiteSpace: 'nowrap',
    };
    const activeStyle: CSSProperties = {
        ...inactiveStyle,
        background: '#FFFFFF',
        color: '#6C63FF',
        fontWeight: 800,
        boxShadow: '0 2px 8px rgba(15, 23, 42, 0.06)',
    };

    return (
        <nav
            aria-label="Navegación de administración"
            style={{
                display: 'flex',
                gap: '0.25rem',
                padding: '0.35rem',
                marginBottom: '1.25rem',
                width: 'fit-content',
                maxWidth: '100%',
                overflowX: 'auto',
                background: '#EEF0F5',
                borderRadius: 10,
            }}
        >
            {active === 'profile'
                ? <span aria-current="page" style={activeStyle}>Perfil</span>
                : <Link to="/admin" style={inactiveStyle}>Perfil</Link>}
            {active === 'projects'
                ? <span aria-current="page" style={activeStyle}>Gestionar proyectos</span>
                : <Link to="/admin/projects" style={inactiveStyle}>Gestionar proyectos</Link>}
        </nav>
    );
};
