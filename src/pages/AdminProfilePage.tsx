// Pantalla de administración del perfil.

import {
    useEffect,
    useRef,
    useState,
    type ChangeEvent,
    type CSSProperties,
    type FormEvent,
} from 'react';
import { useNavigate } from 'react-router-dom';

import { portfolioApi } from '../api/portfolioApi';
import { useAuthStore } from '../hooks/useAuthStore';
import { AuthLoadingScreen } from '../components/AuthLoadingScreen';
import { ActionButton } from '../components/admin/ActionButton';
import { AdminPageHeader } from '../components/admin/AdminPageHeader';
import { AdminNavigation } from '../components/admin/AdminNavigation';
import { ProfilePhotoSection } from '../components/admin/profile/ProfilePhotoSection';
import { ProfileDetailsForm } from '../components/admin/profile/ProfileDetailsForm';
import { ProfileResumeSection } from '../components/admin/profile/ProfileResumeSection';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';
import { useTheme } from '../hooks/useTheme';
import { ThemeToggle } from '../components/ThemeToggle';
import { LanguageSelector } from '../components/LanguageSelector';

import type { Profile, ProfileResponse } from '../types';

export const AdminProfilePage = () => {
    const { user, startLogout } = useAuthStore();
    const { theme } = useTheme();
    const navigate = useNavigate();
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const resumeInputRef = useRef<HTMLInputElement | null>(null);
    const { isMobile, isTablet } = useResponsiveLayout();

    const [profile, setProfile] = useState<Profile | null>(null);
    const [fullName, setFullName] = useState('');
    const [headLineEs, setHeadLineEs] = useState('');
    const [headLineEn, setHeadLineEn] = useState('');
    const [bioEs, setBioEs] = useState('');
    const [bioEn, setBioEn] = useState('');
    const [githubUrl, setGithubUrl] = useState('');
    const [linkedinUrl, setLinkedinUrl] = useState('');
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
                setGithubUrl(loadedProfile?.githubUrl ?? '');
                setLinkedinUrl(loadedProfile?.linkedinUrl ?? '');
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

    const handleLogout = () => {
        navigate('/', { replace: true });
        startLogout();
    };

    const handleViewPortfolio = () => {
        navigate('/');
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
            formData.append('githubUrl', githubUrl.trim());
            formData.append('linkedinUrl', linkedinUrl.trim());

            if (selectedFile) {
                formData.append('avatar', selectedFile);
            }

            const { data } = await portfolioApi.put<ProfileResponse>('/profile', formData);
            if (!data.profile) {
                throw new Error('El servidor no devolvió el perfil actualizado.');
            }

            setProfile(data.profile);
            setGithubUrl(data.profile.githubUrl ?? '');
            setLinkedinUrl(data.profile.linkedinUrl ?? '');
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
        background: theme === 'dark' ? '#0F172A' : '#F5F6FA',
        color: theme === 'dark' ? '#F8FAFC' : '#1E293B',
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
        background: theme === 'dark' ? '#1E293B' : '#FFFFFF',
        border: `1px solid ${theme === 'dark' ? '#334155' : '#E8EAF2'}`,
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
                <AdminPageHeader
                    title="Mi perfil"
                    description="Administra tu información personal y profesional."
                    email={user?.email}
                    isMobile={isMobile}
                    actions={
                        <>
                            <LanguageSelector />
                            <ThemeToggle />
                            <ActionButton onClick={handleViewPortfolio} fullWidth={isMobile}>
                                Ver portafolio
                            </ActionButton>
                            <ActionButton onClick={handleLogout} variant="secondary" fullWidth={isMobile}>
                                Cerrar sesión
                            </ActionButton>
                        </>
                    }
                />
                <AdminNavigation active="profile" />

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
                            gridTemplateColumns: isMobile
                                ? '1fr'
                                : isTablet
                                    ? '220px minmax(0, 1fr)'
                                    : '280px minmax(0, 1fr)',
                            gap: isMobile ? '1rem' : '1.25rem',
                            alignItems: 'start',
                        }}
                    >
                        <ProfilePhotoSection
                            isMobile={isMobile}
                            cardStyle={cardStyle}
                            displayedAvatar={displayedAvatar}
                            initials={initials}
                            fullName={fullName}
                            saving={saving}
                            fileInputRef={fileInputRef}
                            onFileChange={handleFileChange}
                        />
                        <ProfileDetailsForm
                            isMobile={isMobile}
                            cardStyle={cardStyle}
                            fieldStyle={fieldStyle}
                            labelStyle={labelStyle}
                            saving={saving}
                            fullName={fullName}
                            headLineEs={headLineEs}
                            headLineEn={headLineEn}
                            githubUrl={githubUrl}
                            linkedinUrl={linkedinUrl}
                            bioEs={bioEs}
                            bioEn={bioEn}
                            setFullName={setFullName}
                            setHeadLineEs={setHeadLineEs}
                            setHeadLineEn={setHeadLineEn}
                            setGithubUrl={setGithubUrl}
                            setLinkedinUrl={setLinkedinUrl}
                            setBioEs={setBioEs}
                            setBioEn={setBioEn}
                        />
                        <ProfileResumeSection
                            isMobile={isMobile}
                            cardStyle={cardStyle}
                            profile={profile}
                            resumeFile={resumeFile}
                            uploadingPdf={uploadingPdf}
                            resumeInputRef={resumeInputRef}
                            onResumeFileChange={handleResumeFileChange}
                            onUploadResume={handleUploadResume}
                        />
                    </div>
                </form>
            </div>
        </main>
    );
};