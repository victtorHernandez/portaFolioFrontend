import type { ChangeEvent, CSSProperties, RefObject } from 'react';
import { ActionButton } from '../ActionButton';
import '../../../styles/components/admin/profile/ProfilePhotoSection.css';

interface Props {
    isMobile: boolean;
    cardStyle: CSSProperties;
    displayedAvatar: string | null;
    initials: string;
    fullName: string;
    saving: boolean;
    fileInputRef: RefObject<HTMLInputElement | null>;
    onFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export const ProfilePhotoSection = ({
    isMobile,
    cardStyle,
    displayedAvatar,
    initials,
    fullName,
    saving,
    fileInputRef,
    onFileChange,
}: Props) => (
    <section
        aria-labelledby="photo-title"
        style={{ ...cardStyle, padding: isMobile ? '1.25rem' : '1.5rem', textAlign: 'center' }}
    >
        <h2 id="photo-title" style={{ margin: '0 0 1.25rem', textAlign: 'left', fontSize: '1rem', color: '#1E293B' }}>
            Fotografía
        </h2>
        {displayedAvatar ? (
            <img
                src={displayedAvatar}
                alt="Foto de perfil"
                width={160}
                height={160}
                style={{ width: 160, height: 160, maxWidth: '100%', objectFit: 'cover', borderRadius: '50%', border: '5px solid #F1F3F8', boxSizing: 'border-box' }}
            />
        ) : (
            <div
                role="img"
                aria-label={`Iniciales de ${fullName || 'usuario'}`}
                style={{ width: 160, height: 160, maxWidth: '100%', aspectRatio: '1', margin: '0 auto', display: 'grid', placeItems: 'center', borderRadius: '50%', background: 'linear-gradient(145deg, #7770FF, #5A52E8)', color: '#FFFFFF', border: '5px solid #F1F3F8', boxSizing: 'border-box', fontSize: '2.25rem', fontWeight: 800, letterSpacing: '0.04em' }}
            >
                {initials}
            </div>
        )}
        <div style={{ marginTop: '1.25rem' }}>
            <ActionButton type="button" onClick={() => fileInputRef.current?.click()} disabled={saving} fullWidth>
                Cambiar fotografía
            </ActionButton>
            <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={onFileChange} hidden disabled={saving} />
            <p style={{ margin: '0.75rem auto 0', maxWidth: 210, color: '#94A3B8', fontSize: '0.75rem', lineHeight: 1.5 }}>
                JPG, PNG o WebP. Tamaño máximo: 5 MB.
            </p>
        </div>
    </section>
);
