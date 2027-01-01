import type { ReactNode } from 'react';
import '../../styles/components/admin/AdminBadges.css';

export const LanguageBadge = ({ children }: { children: ReactNode }) => (
    <span
        style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: 32,
            height: 22,
            padding: '0 0.45rem',
            borderRadius: 999,
            background: '#EFEEFF',
            color: '#6C63FF',
            fontSize: '0.6875rem',
            fontWeight: 900,
            letterSpacing: '0.04em',
        }}
    >
        {children}
    </span>
);

export const CharacterCount = ({ value, max }: { value: string; max: number }) => (
    <p
        aria-live="polite"
        style={{
            margin: '0.4rem 0 0',
            textAlign: 'right',
            color: value.length >= max ? '#DC2626' : '#94A3B8',
            fontSize: '0.75rem',
        }}
    >
        {value.length} / {max}
    </p>
);

export const StatusBadge = ({ published }: { published: boolean }) => (
    <span
        style={{
            flexShrink: 0,
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: 24,
            padding: '0.15rem 0.55rem',
            borderRadius: 999,
            background: published ? '#DCFCE7' : '#F1F5F9',
            color: published ? '#166534' : '#64748B',
            fontSize: '0.6875rem',
            fontWeight: 900,
        }}
    >
        {published ? 'Publicado' : 'Borrador'}
    </span>
);
