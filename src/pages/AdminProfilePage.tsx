// Pantalla de administración del perfil.

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';

import { portfolioApi } from '../api/portfolioApi';
import { useAuthStore } from '../hooks/useAuthStore';

import type { Profile, ProfileResponse } from '../types';

export const AdminProfilePage = () => {
    const { user, startLogout } = useAuthStore();
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const [profile, setProfile] = useState<Profile | null>(null);
    const [fullName, setFullName] = useState('');
    const [headLineEs, setHeadLineEs] = useState('');
    const [headLineEn, setHeadLineEn] = useState('');
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [feedback, setFeedback] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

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
        return <p>Cargando perfil...</p>;
    }

    const displayedAvatar = previewUrl || profile?.avatarUrl;

    return (
        <main>
            <header>
                <h1>Panel de perfil</h1>
                <p>Sesión activa: {user?.email}</p>
                <button type="button" onClick={startLogout}>
                    Cerrar sesión
                </button>
                <Link to="/admin/projects">Gestionar proyectos</Link>
                <Link to="/admin/projects" className="btn-secondary">
                Gestionar proyectos</Link>
            </header>

            <form onSubmit={handleSubmit}>
                <div>
                    {displayedAvatar && (
                        <img
                            src={displayedAvatar}
                            alt="Foto de perfil"
                            width={160}
                            height={160}
                            style={{ objectFit: 'cover', borderRadius: '50%' }}
                        />
                    )}
                    <div>
                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={saving}
                        >
                            Cambiar foto
                        </button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleFileChange}
                            hidden
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="fullName">Nombre completo</label>
                    <input
                        id="fullName"
                        type="text"
                        value={fullName}
                        onChange={(event) => setFullName(event.target.value)}
                        disabled={saving}
                    />
                </div>

                <div>
                    <label htmlFor="headLineEs">Titular (ES)</label>
                    <input
                        id="headLineEs"
                        type="text"
                        value={headLineEs}
                        onChange={(event) => setHeadLineEs(event.target.value)}
                        disabled={saving}
                    />
                </div>

                <div>
                    <label htmlFor="headLineEn">Titular (EN)</label>
                    <input
                        id="headLineEn"
                        type="text"
                        value={headLineEn}
                        onChange={(event) => setHeadLineEn(event.target.value)}
                        disabled={saving}
                    />
                </div>

                {error && <p role="alert">{error}</p>}
                {feedback && <p>{feedback}</p>}

                <button type="submit" disabled={saving}>
                    {saving ? 'Guardando...' : 'Guardar cambios'}
                </button>
            </form>
        </main>
    );
};
