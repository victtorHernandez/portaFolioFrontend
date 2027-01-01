import type { ChangeEvent, CSSProperties, RefObject } from 'react';
import { ActionButton } from '../ActionButton';
import '../../../styles/components/admin/projects/ProjectCoverSection.css';

interface Props {
    isMobile: boolean;
    cardStyle: CSSProperties;
    previewUrl: string | null;
    saving: boolean;
    fileInputRef: RefObject<HTMLInputElement | null>;
    onFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export const ProjectCoverSection = (props: Props) => (
    <section aria-labelledby="cover-title" style={{ ...props.cardStyle, padding: props.isMobile ? '1.25rem' : '1.5rem' }}>
        <h2 id="cover-title" style={{ margin: '0 0 1.25rem', fontSize: '1rem', color: '#1E293B' }}>Imagen de portada</h2>
        {props.previewUrl ? (
            <img src={props.previewUrl} alt="Previsualización del proyecto" style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover', borderRadius: 12, border: '5px solid #F1F3F8', boxSizing: 'border-box', display: 'block' }} />
        ) : (
            <div style={{ width: '100%', aspectRatio: '16 / 10', display: 'grid', placeItems: 'center', borderRadius: 12, border: '1px dashed #CDD3DF', background: '#FAFBFD', color: '#94A3B8', boxSizing: 'border-box', fontSize: '0.8125rem', textAlign: 'center', padding: '1rem' }}>
                Selecciona una imagen
            </div>
        )}
        <div style={{ marginTop: '1.25rem' }}>
            <input ref={props.fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={props.onFileChange} hidden disabled={props.saving} />
            <ActionButton type="button" onClick={() => props.fileInputRef.current?.click()} disabled={props.saving} fullWidth>
                {props.previewUrl ? 'Cambiar portada' : 'Seleccionar portada'}
            </ActionButton>
            <p style={{ margin: '0.75rem auto 0', color: '#94A3B8', fontSize: '0.75rem', lineHeight: 1.5, textAlign: 'center' }}>
                JPG, PNG o WebP. Tamaño máximo: 5 MB.
            </p>
        </div>
    </section>
);
