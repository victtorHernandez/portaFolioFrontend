import type { CSSProperties, ReactNode } from 'react';
import '../../styles/components/admin/AdminPageHeader.css';

interface AdminPageHeaderProps {
    title: string;
    description: string;
    email?: string;
    isMobile: boolean;
    actions: ReactNode;
}

export const AdminPageHeader = ({
    title,
    description,
    email,
    isMobile,
    actions,
}: AdminPageHeaderProps) => {
    const containerStyle: CSSProperties = {
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        alignItems: isMobile ? 'stretch' : 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        marginBottom: '1.5rem',
    };

    return (
        <header style={containerStyle}>
            <div>
                <h1 style={{ margin: 0, fontSize: isMobile ? '1.75rem' : '2rem', lineHeight: 1.2 }}>
                    {title}
                </h1>
                <p style={{ margin: '0.45rem 0 0', color: '#64748B', lineHeight: 1.5 }}>
                    {description}
                </p>
            </div>
            <div
                style={{
                    display: 'flex',
                    flexDirection: isMobile ? 'column' : 'row',
                    alignItems: isMobile ? 'stretch' : 'center',
                    gap: '0.75rem',
                }}
            >
                {email && (
                    <span
                        style={{
                            maxWidth: 260,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            color: '#64748B',
                            fontSize: '0.875rem',
                        }}
                        title={email}
                    >
                        {email}
                    </span>
                )}
                {actions}
            </div>
        </header>
    );
};
