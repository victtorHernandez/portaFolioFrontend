import { useState, type CSSProperties, type ReactNode } from 'react';
import '../../styles/components/admin/ActionButton.css';

interface ActionButtonProps {
    children: ReactNode;
    type?: 'button' | 'submit';
    onClick?: () => void;
    disabled?: boolean;
    variant?: 'primary' | 'secondary' | 'danger';
    fullWidth?: boolean;
}

export const ActionButton = ({
    children,
    type = 'button',
    onClick,
    disabled = false,
    variant = 'primary',
    fullWidth = false,
}: ActionButtonProps) => {
    const [hovered, setHovered] = useState(false);
    const primary = variant === 'primary';
    const danger = variant === 'danger';

    const style: CSSProperties = {
        minHeight: 44,
        width: fullWidth ? '100%' : 'auto',
        border: primary
            ? '1px solid #6C63FF'
            : danger
                ? '1px solid #FECACA'
                : '1px solid #DDE1EA',
        borderRadius: 10,
        padding: '0.72rem 1.1rem',
        background: disabled
            ? '#B8B5D9'
            : primary
                ? hovered
                    ? '#5A52E8'
                    : '#6C63FF'
                : danger
                    ? hovered
                        ? '#FEE2E2'
                        : '#FEF2F2'
                    : hovered
                        ? '#F8F9FC'
                        : '#FFFFFF',
        color: primary
            ? '#FFFFFF'
            : danger
                ? '#B91C1C'
                : '#475569',
        font: 'inherit',
        fontSize: '0.875rem',
        fontWeight: 800,
        cursor: disabled ? 'not-allowed' : 'pointer',
        boxShadow: primary && !disabled
            ? '0 6px 14px rgba(108, 99, 255, 0.18)'
            : 'none',
        transition: 'background 0.16s ease, border-color 0.16s ease, transform 0.16s ease',
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            style={style}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {children}
        </button>
    );
};
