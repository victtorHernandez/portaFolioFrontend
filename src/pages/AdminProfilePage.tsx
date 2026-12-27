// Pantalla de administración del perfil.

import {
    useEffect,
    useRef,
    useState,
    type ChangeEvent,
    type CSSProperties,
    type FormEvent,
    type ReactNode,
} from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { portfolioApi } from '../api/portfolioApi';
import { useAuthStore } from '../hooks/useAuthStore';
import { AuthLoadingScreen } from '../components/AuthLoadingScreen';

import type { Profile, ProfileResponse } from '../types';

export const AdminProfilePage = () => {
    const { user, startLogout } = useAuthStore();
    const navigate = useNavigate();
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const resumeInputRef = useRef<HTMLInputElement | null>(null);
    const [isMobile, setIsMobile] = useState(window.matchMedia('(max-width: 767px)').matches);
    const [isTablet, setIsTablet] = useState(
        window.matchMedia('(min-width: 768px) and (max-width: 1100px)').matches,
    );

    const [profile, setProfile] = useState<Profile | null>(null);
    const [fullName, setFullName] = useState('');
    const [headLineEs, setHeadLineEs] = useState('');
    const [headLineEn, setHeadLineEn] = useState('');
    const [bioEs, setBioEs] = useState('');
    const [bioEn, setBioEn] = useState('');
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [feedback, setFeedback] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [resumeFile, setResumeFile] = useState<File | null>(null);
    const [uploadingPdf, setUploadingPdf] = useState(false);

    useEffect(() => {
        let isActive = true;

        const fetchProfile = async () => {
            try {
                const { data } = await portfolioApi.get<ProfileResponse>('/profile');
                if (!isActive) return;

                const loadedProfile = data.profile ?? null;
                setProfile(loadedProfile);
                setFullName(loadedProfile?.fullName ?? '');
                setHeadLineEs(loadedProfile?.headline?.es ?? '');
                setHeadLineEn(loadedProfile?.headline?.en ?? '');
                setBioEs(loadedProfile?.bio?.es ?? '');
                setBioEn(loadedProfile?.bio?.en ?? '');
            } catch {
                if (isActive) {
                    setError('No se pudo cargar el perfil.');
                }
            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        };

        void fetchProfile();

        return () => {
            isActive = false;
        };
    }, []);

    useEffect(() => {
        return () => {
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl]);

    useEffect(() => {
        const mobileQuery = window.matchMedia('(max-width: 767px)');
        const tabletQuery = window.matchMedia('(min-width: 768px) and (max-width: 1100px)');

        const updateLayout = () => {
            setIsMobile(mobileQuery.matches);
            setIsTablet(tabletQuery.matches);
        };

        mobileQuery.addEventListener('change', updateLayout);
        tabletQuery.addEventListener('change', updateLayout);
        updateLayout();

        return () => {
            mobileQuery.removeEventListener('change', updateLayout);
            tabletQuery.removeEventListener('change', updateLayout);
        };
    }, []);

    const handleLogout = () => {
        navigate('/', { replace: true });
        startLogout();
    };

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
            setError('Elige una imagen JPEG, PNG o WebP.');
            event.target.value = '';
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError('La imagen debe pesar máximo 5 MB.');
            event.target.value = '';
            return;
        }

        setError(null);
        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setSaving(true);
        setError(null);
        setFeedback(null);

        try {
            const formData = new FormData();
            formData.append('fullName', fullName);
            formData.append(
                'headline',
                JSON.stringify({
                    es: headLineEs,
                    en: headLineEn,
                }),
            );
            formData.append(
                'bio',
                JSON.stringify({
                    es: bioEs,
                    en: bioEn,
                }),
            );

            if (selectedFile) {
                formData.append('avatar', selectedFile);
            }

            const { data } = await portfolioApi.put<ProfileResponse>('/profile', formData);
            if (!data.profile) {
                throw new Error('El servidor no devolvió el perfil actualizado.');
            }

            setProfile(data.profile);
            setSelectedFile(null);
            setPreviewUrl(null);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
            setFeedback('Perfil actualizado correctamente.');
        } catch {
            setError('No se pudo actualizar el perfil. Inténtalo nuevamente.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <AuthLoadingScreen type="profile" />;
    }

    const displayedAvatar = previewUrl || (
        profile?.avatarUrl?.trim() ? profile.avatarUrl : null
    );
    const initials = (fullName || user?.email || 'Usuario')
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join('');

    const pageStyle: CSSProperties = {
        minHeight: '100vh',
        background: '#F5F6FA',
        color: '#1E293B',
        fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        boxSizing: 'border-box',
    };

    const shellStyle: CSSProperties = {
        maxWidth: 1180,
        margin: '0 auto',
        padding: isMobile ? '20px 16px 40px' : '32px 24px 56px',
        boxSizing: 'border-box',
    };

    const cardStyle: CSSProperties = {
        background: '#FFFFFF',
        border: '1px solid #E8EAF2',
        borderRadius: 16,
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.055)',
        boxSizing: 'border-box',
    };

    const fieldStyle: CSSProperties = {
        width: '100%',
        minHeight: 46,
        boxSizing: 'border-box',
        border: '1px solid #DDE1EA',
        borderRadius: 10,
        background: '#FFFFFF',
        color: '#1E293B',
        padding: '0.75rem 0.85rem',
        font: 'inherit',
        outline: 'none',
    };

    const labelStyle: CSSProperties = {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.5rem',
        marginBottom: '0.5rem',
        color: '#334155',
        fontSize: '0.875rem',
        fontWeight: 700,
    };

    const handleResumeFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (file.type !== 'application/pdf') {
            setError('Elige un archivo PDF.');
            event.target.value = '';
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError('El PDF debe pesar máximo 5 MB.');
            event.target.value = '';
            return;
        }

        setError(null);
        setResumeFile(file);
    };

    const handleUploadResume = async () => {
        if (!resumeFile) return;
        setUploadingPdf(true);
        setError(null);
        setFeedback(null);
        try {
            const formData = new FormData();
            formData.append('resume', resumeFile);
            const { data } = await portfolioApi.put<ProfileResponse>('/profile/resume', formData);
            if (!data.profile) {
                throw new Error('El servidor no devolvió el perfil actualizado.');
            }
            setProfile(data.profile);
            setResumeFile(null);
            if (resumeInputRef.current) {
                resumeInputRef.current.value = '';
            }
            setFeedback('CV (PDF) actualizado correctamente.');
        } catch {
            setError('No se pudo subir el PDF. Verifica que sea válido y pese máximo 5 MB.');
        } finally {
            setUploadingPdf(false);
        }
    };


    
    return (
        <main style={pageStyle}>
            <div style={shellStyle}>
                <header
                    style={{
                        display: 'flex',
                        flexDirection: isMobile ? 'column' : 'row',
                        alignItems: isMobile ? 'stretch' : 'center',
                        justifyContent: 'space-between',
                        gap: '1rem',
                        marginBottom: '1.5rem',
                    }}
                >
                    <div>
                        <h1 style={{ margin: 0, fontSize: isMobile ? '1.75rem' : '2rem', lineHeight: 1.2 }}>
                            Mi perfil
                        </h1>
                        <p style={{ margin: '0.45rem 0 0', color: '#64748B', lineHeight: 1.5 }}>
                            Administra tu información personal y profesional.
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
                        {user?.email && (
                            <span
                                style={{
                                    maxWidth: 260,
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                    color: '#64748B',
                                    fontSize: '0.875rem',
                                }}
                                title={user.email}
                            >
                                {user.email}
                            </span>
                        )}
                        <ActionButton onClick={handleLogout} variant="secondary" fullWidth={isMobile}>
                            Cerrar sesión
                        </ActionButton>
                    </div>
                </header>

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
                    <span
                        aria-current="page"
                        style={{
                            padding: '0.55rem 0.75rem',
                            borderRadius: 8,
                            background: '#FFFFFF',
                            color: '#6C63FF',
                            fontSize: '0.875rem',
                            fontWeight: 800,
                            boxShadow: '0 2px 8px rgba(15, 23, 42, 0.06)',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        Perfil
                    </span>
                    <Link
                        to="/admin/projects"
                        style={{
                            padding: '0.55rem 0.75rem',
                            borderRadius: 8,
                            color: '#64748B',
                            fontSize: '0.875rem',
                            fontWeight: 700,
                            textDecoration: 'none',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        Gestionar proyectos
                    </Link>
                </nav>

                {error && (
                    <div
                        role="alert"
                        style={{
                            ...cardStyle,
                            marginBottom: '1rem',
                            padding: '0.85rem 1rem',
                            borderColor: '#FECACA',
                            background: '#FEF2F2',
                            color: '#B91C1C',
                        }}
                    >
                        {error}
                    </div>
                )}
                {feedback && (
                    <div
                        role="status"
                        aria-live="polite"
                        style={{
                            ...cardStyle,
                            marginBottom: '1rem',
                            padding: '0.85rem 1rem',
                            borderColor: '#BBF7D0',
                            background: '#F0FDF4',
                            color: '#166534',
                        }}
                    >
                        {feedback}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: isMobile ? '1fr' : isTablet ? '220px minmax(0, 1fr)' : '280px minmax(0, 1fr)',
                            gap: isMobile ? '1rem' : '1.25rem',
                            alignItems: 'start',
                        }}
                    >
                        <section
                            aria-labelledby="photo-title"
                            style={{
                                ...cardStyle,
                                padding: isMobile ? '1.25rem' : '1.5rem',
                                textAlign: 'center',
                            }}
                        >
                            <h2
                                id="photo-title"
                                style={{
                                    margin: '0 0 1.25rem',
                                    textAlign: 'left',
                                    fontSize: '1rem',
                                    color: '#1E293B',
                                }}
                            >
                                Fotografía
                            </h2>
                            {displayedAvatar ? (
                                <img
                                    src={displayedAvatar}
                                    alt="Foto de perfil"
                                    width={160}
                                    height={160}
                                    style={{
                                        width: 160,
                                        height: 160,
                                        maxWidth: '100%',
                                        objectFit: 'cover',
                                        borderRadius: '50%',
                                        border: '5px solid #F1F3F8',
                                        boxSizing: 'border-box',
                                    }}
                                />
                            ) : (
                                <div
                                    role="img"
                                    aria-label={`Iniciales de ${fullName || 'usuario'}`}
                                    style={{
                                        width: 160,
                                        height: 160,
                                        maxWidth: '100%',
                                        aspectRatio: '1',
                                        margin: '0 auto',
                                        display: 'grid',
                                        placeItems: 'center',
                                        borderRadius: '50%',
                                        background: 'linear-gradient(145deg, #7770FF, #5A52E8)',
                                        color: '#FFFFFF',
                                        border: '5px solid #F1F3F8',
                                        boxSizing: 'border-box',
                                        fontSize: '2.25rem',
                                        fontWeight: 800,
                                        letterSpacing: '0.04em',
                                    }}
                                >
                                    {initials}
                                </div>
                            )}
                            <div style={{ marginTop: '1.25rem' }}>
                                <ActionButton
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    disabled={saving}
                                    fullWidth
                                >
                                    Cambiar fotografía
                                </ActionButton>
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={handleFileChange}
                                    hidden
                                    disabled={saving}
                                />
                                <p
                                    style={{
                                        margin: '0.75rem auto 0',
                                        maxWidth: 210,
                                        color: '#94A3B8',
                                        fontSize: '0.75rem',
                                        lineHeight: 1.5,
                                    }}
                                >
                                    JPG, PNG o WebP. Tamaño máximo: 5 MB.
                                </p>
                            </div>
                        </section>

                        <section
                            aria-labelledby="details-title"
                            style={{ ...cardStyle, padding: isMobile ? '1.25rem' : '1.5rem' }}
                        >
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '1rem',
                                    marginBottom: '1.25rem',
                                }}
                            >
                                <div>
                                    <h2 id="details-title" style={{ margin: 0, fontSize: '1.125rem' }}>
                                        Detalles del perfil
                                    </h2>
                                    <p style={{ margin: '0.35rem 0 0', color: '#94A3B8', fontSize: '0.8125rem' }}>
                                        Información visible en tu portafolio.
                                    </p>
                                </div>
                            </div>

                            <div style={{ display: 'grid', gap: '1rem' }}>
                                <div>
                                    <label htmlFor="fullName" style={labelStyle}>Nombre completo</label>
                                    <input
                                        id="fullName"
                                        type="text"
                                        value={fullName}
                                        onChange={(event) => setFullName(event.target.value)}
                                        disabled={saving}
                                        style={fieldStyle}
                                        placeholder="Tu nombre completo"
                                    />
                                </div>

                                <div
                                    style={{
                                        display: 'grid',
                                        gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))',
                                        gap: '1rem',
                                    }}
                                >
                                    <div>
                                        <label htmlFor="headLineEs" style={labelStyle}>
                                            <span>Titular profesional</span>
                                            <LanguageBadge>ES</LanguageBadge>
                                        </label>
                                        <input
                                            id="headLineEs"
                                            type="text"
                                            value={headLineEs}
                                            onChange={(event) => setHeadLineEs(event.target.value)}
                                            disabled={saving}
                                            style={fieldStyle}
                                            placeholder="Ej. Desarrollador Frontend"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="headLineEn" style={labelStyle}>
                                            <span>Professional headline</span>
                                            <LanguageBadge>EN</LanguageBadge>
                                        </label>
                                        <input
                                            id="headLineEn"
                                            type="text"
                                            value={headLineEn}
                                            onChange={(event) => setHeadLineEn(event.target.value)}
                                            disabled={saving}
                                            style={fieldStyle}
                                            placeholder="E.g. Frontend Developer"
                                        />
                                    </div>
                                </div>

                                <div style={{ height: 1, background: '#EEF0F5', margin: '0.25rem 0' }} />

                                <div>
                                    <h3 style={{ margin: '0 0 0.25rem', fontSize: '1rem' }}>Biografía</h3>
                                    <p style={{ margin: '0 0 1rem', color: '#94A3B8', fontSize: '0.8125rem' }}>
                                        Describe tu perfil profesional en cada idioma.
                                    </p>
                                    <div
                                        style={{
                                            display: 'grid',
                                            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))',
                                            gap: '1rem',
                                        }}
                                    >
                                        <div>
                                            <label htmlFor="bioEs" style={labelStyle}>
                                                <span>Biografía</span>
                                                <LanguageBadge>ES</LanguageBadge>
                                            </label>
                                            <textarea
                                                id="bioEs"
                                                rows={7}
                                                maxLength={1200}
                                                value={bioEs}
                                                onChange={(event) => setBioEs(event.target.value)}
                                                disabled={saving}
                                                style={{
                                                    ...fieldStyle,
                                                    minHeight: 150,
                                                    resize: 'vertical',
                                                    lineHeight: 1.6,
                                                }}
                                                placeholder="Escribe tu biografía en español..."
                                            />
                                            <CharacterCount value={bioEs} max={1200} />
                                        </div>
                                        <div>
                                            <label htmlFor="bioEn" style={labelStyle}>
                                                <span>Biography</span>
                                                <LanguageBadge>EN</LanguageBadge>
                                            </label>
                                            <textarea
                                                id="bioEn"
                                                rows={7}
                                                maxLength={1200}
                                                value={bioEn}
                                                onChange={(event) => setBioEn(event.target.value)}
                                                disabled={saving}
                                                style={{
                                                    ...fieldStyle,
                                                    minHeight: 150,
                                                    resize: 'vertical',
                                                    lineHeight: 1.6,
                                                }}
                                                placeholder="Write your biography in English..."
                                            />
                                            <CharacterCount value={bioEn} max={1200} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div
                                style={{
                                    display: 'flex',
                                    justifyContent: isMobile ? 'stretch' : 'flex-end',
                                    marginTop: '1.5rem',
                                    paddingTop: '1.25rem',
                                    borderTop: '1px solid #EEF0F5',
                                }}
                            >
                                <ActionButton type="submit" disabled={saving} fullWidth={isMobile}>
                                    {saving ? 'Guardando cambios...' : 'Guardar cambios'}
                                </ActionButton>
                            </div>
                        </section>

                        <section
                            aria-labelledby="resume-title"
                            style={{
                                ...cardStyle,
                                marginTop: '2rem',
                                padding: isMobile ? '1.25rem' : '1.5rem',
                            }}
                        >
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: isMobile ? 'stretch' : 'center',
                                    justifyContent: 'space-between',
                                    flexDirection: isMobile ? 'column' : 'row',
                                    gap: '1rem',
                                }}
                            >
                                <div>
                                    <h2 id="resume-title" style={{ margin: 0, fontSize: '1.125rem' }}>
                                        Currículum / PDF
                                    </h2>
                                    <p
                                        style={{
                                            margin: '0.35rem 0 0',
                                            color: '#94A3B8',
                                            fontSize: '0.8125rem',
                                        }}
                                    >
                                        Sube la versión actual de tu currículum. Solo PDF, máximo 5 MB.
                                    </p>
                                </div>

                                {profile?.resumeUrl && (
                                    <a
                                        href={profile.resumeUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            minHeight: 44,
                                            padding: '0.72rem 1.1rem',
                                            border: '1px solid #DDE1EA',
                                            borderRadius: 10,
                                            background: '#FFFFFF',
                                            color: '#475569',
                                            fontSize: '0.875rem',
                                            fontWeight: 800,
                                            textDecoration: 'none',
                                            whiteSpace: 'nowrap',
                                        }}
                                    >
                                        Ver PDF actual
                                    </a>
                                )}
                            </div>

                            <div
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: isMobile ? '1fr' : 'minmax(0, 1fr) auto',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    marginTop: '1.25rem',
                                    padding: '1rem',
                                    border: '1px dashed #CDD3DF',
                                    borderRadius: 12,
                                    background: '#FAFBFD',
                                }}
                            >
                                <div style={{ minWidth: 0 }}>
                                    <strong
                                        style={{
                                            display: 'block',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            whiteSpace: 'nowrap',
                                            color: '#334155',
                                            fontSize: '0.875rem',
                                        }}
                                    >
                                        {resumeFile?.name ?? 'Ningún archivo seleccionado'}
                                    </strong>
                                    <span style={{ color: '#94A3B8', fontSize: '0.75rem' }}>
                                        Formato PDF
                                    </span>
                                </div>

                                <div
                                    style={{
                                        display: 'flex',
                                        justifyContent: isMobile ? 'stretch' : 'flex-end',
                                        flexDirection: isMobile ? 'column' : 'row',
                                        gap: '0.75rem',
                                    }}
                                >
                                    <input
                                        ref={resumeInputRef}
                                        type="file"
                                        accept="application/pdf"
                                        onChange={handleResumeFileChange}
                                        disabled={uploadingPdf}
                                        hidden
                                    />
                                    <ActionButton
                                        type="button"
                                        onClick={() => resumeInputRef.current?.click()}
                                        variant="secondary"
                                        disabled={uploadingPdf}
                                        fullWidth={isMobile}
                                    >
                                        Seleccionar PDF
                                    </ActionButton>
                                    <ActionButton
                                        type="button"
                                        onClick={handleUploadResume}
                                        disabled={!resumeFile || uploadingPdf}
                                        fullWidth={isMobile}
                                    >
                                        {uploadingPdf ? 'Subiendo PDF...' : 'Subir / Actualizar PDF'}
                                    </ActionButton>
                                </div>
                            </div>
                        </section>
                    </div>
                </form>
            </div>
        </main>
    );
};




interface ActionButtonProps {
    children: ReactNode;
    type?: 'button' | 'submit';
    onClick?: () => void;
    disabled?: boolean;
    variant?: 'primary' | 'secondary';
    fullWidth?: boolean;
}

const ActionButton = ({
    children,
    type = 'button',
    onClick,
    disabled = false,
    variant = 'primary',
    fullWidth = false,
}: ActionButtonProps) => {
    const [hovered, setHovered] = useState(false);
    const primary = variant === 'primary';

    const style: CSSProperties = {
        minHeight: 44,
        width: fullWidth ? '100%' : 'auto',
        border: primary ? '1px solid #6C63FF' : '1px solid #DDE1EA',
        borderRadius: 10,
        padding: '0.72rem 1.1rem',
        background: disabled
            ? '#B8B5D9'
            : primary
                ? hovered
                    ? '#5A52E8'
                    : '#6C63FF'
                : hovered
                    ? '#F8F9FC'
                    : '#FFFFFF',
        color: primary ? '#FFFFFF' : '#475569',
        font: 'inherit',
        fontSize: '0.875rem',
        fontWeight: 800,
        cursor: disabled ? 'not-allowed' : 'pointer',
        boxShadow: primary && !disabled ? '0 6px 14px rgba(108, 99, 255, 0.18)' : 'none',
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

const LanguageBadge = ({ children }: { children: ReactNode }) => (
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

const CharacterCount = ({ value, max }: { value: string; max: number }) => (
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