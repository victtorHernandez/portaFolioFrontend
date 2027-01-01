import type { ChangeEvent, CSSProperties, RefObject } from 'react';
import type { Profile } from '../../../types';
import { ActionButton } from '../ActionButton';
import '../../../styles/components/admin/profile/ProfileResumeSection.css';

interface Props {
    isMobile: boolean;
    cardStyle: CSSProperties;
    profile: Profile | null;
    resumeFile: File | null;
    uploadingPdf: boolean;
    resumeInputRef: RefObject<HTMLInputElement | null>;
    onResumeFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
    onUploadResume: () => void;
}

export const ProfileResumeSection = (props: Props) => (
    <section aria-labelledby="resume-title" style={{ ...props.cardStyle, gridColumn: props.isMobile ? '1' : '1 / -1', padding: props.isMobile ? '1.25rem' : '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: props.isMobile ? 'stretch' : 'center', justifyContent: 'space-between', flexDirection: props.isMobile ? 'column' : 'row', gap: '1rem' }}>
            <div>
                <h2 id="resume-title" style={{ margin: 0, fontSize: '1.125rem' }}>Currículum / PDF</h2>
                <p style={{ margin: '0.35rem 0 0', color: '#94A3B8', fontSize: '0.8125rem' }}>Sube la versión actual de tu currículum. Solo PDF, máximo 5 MB.</p>
            </div>
            {props.profile?.resumeUrl && (
                <a href={props.profile.resumeUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 44, padding: '0.72rem 1.1rem', border: '1px solid #DDE1EA', borderRadius: 10, background: '#FFFFFF', color: '#475569', fontSize: '0.875rem', fontWeight: 800, textDecoration: 'none', whiteSpace: 'nowrap' }}>
                    Ver PDF actual
                </a>
            )}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: props.isMobile ? '1fr' : 'minmax(0, 1fr) auto', alignItems: 'center', gap: '0.75rem', marginTop: '1.25rem', padding: '1rem', border: '1px dashed #CDD3DF', borderRadius: 12, background: '#FAFBFD' }}>
            <div style={{ minWidth: 0 }}>
                <strong style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: '#334155', fontSize: '0.875rem' }}>
                    {props.resumeFile?.name ?? 'Ningún archivo seleccionado'}
                </strong>
                <span style={{ color: '#94A3B8', fontSize: '0.75rem' }}>Formato PDF</span>
            </div>
            <div style={{ display: 'flex', justifyContent: props.isMobile ? 'stretch' : 'flex-end', flexDirection: props.isMobile ? 'column' : 'row', gap: '0.75rem' }}>
                <input ref={props.resumeInputRef} type="file" accept="application/pdf" onChange={props.onResumeFileChange} disabled={props.uploadingPdf} hidden />
                <ActionButton type="button" onClick={() => props.resumeInputRef.current?.click()} variant="secondary" disabled={props.uploadingPdf} fullWidth={props.isMobile}>Seleccionar PDF</ActionButton>
                <ActionButton type="button" onClick={props.onUploadResume} disabled={!props.resumeFile || props.uploadingPdf} fullWidth={props.isMobile}>
                    {props.uploadingPdf ? 'Subiendo PDF...' : 'Subir / Actualizar PDF'}
                </ActionButton>
            </div>
        </div>
    </section>
);
