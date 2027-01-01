import type { CSSProperties } from 'react';
import { ActionButton } from '../ActionButton';
import { CharacterCount, LanguageBadge } from '../AdminBadges';
import '../../../styles/components/admin/profile/ProfileDetailsForm.css';

interface Props {
    isMobile: boolean;
    cardStyle: CSSProperties;
    fieldStyle: CSSProperties;
    labelStyle: CSSProperties;
    saving: boolean;
    fullName: string;
    headLineEs: string;
    headLineEn: string;
    githubUrl: string;
    linkedinUrl: string;
    bioEs: string;
    bioEn: string;
    setFullName: (value: string) => void;
    setHeadLineEs: (value: string) => void;
    setHeadLineEn: (value: string) => void;
    setGithubUrl: (value: string) => void;
    setLinkedinUrl: (value: string) => void;
    setBioEs: (value: string) => void;
    setBioEn: (value: string) => void;
}

export const ProfileDetailsForm = (props: Props) => (
    <section aria-labelledby="details-title" style={{ ...props.cardStyle, padding: props.isMobile ? '1.25rem' : '1.5rem' }}>
        <div style={{ marginBottom: '1.25rem' }}>
            <h2 id="details-title" style={{ margin: 0, fontSize: '1.125rem' }}>Detalles del perfil</h2>
            <p style={{ margin: '0.35rem 0 0', color: '#94A3B8', fontSize: '0.8125rem' }}>Información visible en tu portafolio.</p>
        </div>
        <div style={{ display: 'grid', gap: '1rem' }}>
            <div>
                <label htmlFor="fullName" style={props.labelStyle}>Nombre completo</label>
                <input id="fullName" type="text" value={props.fullName} onChange={(e) => props.setFullName(e.target.value)} disabled={props.saving} style={props.fieldStyle} placeholder="Tu nombre completo" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: props.isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))', gap: '1rem' }}>
                <div>
                    <label htmlFor="headLineEs" style={props.labelStyle}><span>Titular profesional</span><LanguageBadge>ES</LanguageBadge></label>
                    <input id="headLineEs" type="text" value={props.headLineEs} onChange={(e) => props.setHeadLineEs(e.target.value)} disabled={props.saving} style={props.fieldStyle} placeholder="Ej. Desarrollador Frontend" />
                </div>
                <div>
                    <label htmlFor="headLineEn" style={props.labelStyle}><span>Professional headline</span><LanguageBadge>EN</LanguageBadge></label>
                    <input id="headLineEn" type="text" value={props.headLineEn} onChange={(e) => props.setHeadLineEn(e.target.value)} disabled={props.saving} style={props.fieldStyle} placeholder="E.g. Frontend Developer" />
                </div>
            </div>
            <div style={{ height: 1, background: '#EEF0F5', margin: '0.25rem 0' }} />
            <div>
                <h3 style={{ margin: '0 0 0.25rem', fontSize: '1rem' }}>Redes profesionales</h3>
                <p style={{ margin: '0 0 1rem', color: '#94A3B8', fontSize: '0.8125rem' }}>Añade los enlaces que se mostrarán en tu portafolio.</p>
                <div style={{ display: 'grid', gridTemplateColumns: props.isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))', gap: '1rem' }}>
                    <div>
                        <label htmlFor="githubUrl" style={props.labelStyle}>GitHub</label>
                        <input id="githubUrl" type="url" value={props.githubUrl} onChange={(e) => props.setGithubUrl(e.target.value)} disabled={props.saving} style={props.fieldStyle} placeholder="https://github.com/usuario" autoComplete="url" />
                    </div>
                    <div>
                        <label htmlFor="linkedinUrl" style={props.labelStyle}>LinkedIn</label>
                        <input id="linkedinUrl" type="url" value={props.linkedinUrl} onChange={(e) => props.setLinkedinUrl(e.target.value)} disabled={props.saving} style={props.fieldStyle} placeholder="https://linkedin.com/in/usuario" autoComplete="url" />
                    </div>
                </div>
            </div>
            <div style={{ height: 1, background: '#EEF0F5', margin: '0.25rem 0' }} />
            <div>
                <h3 style={{ margin: '0 0 0.25rem', fontSize: '1rem' }}>Biografía</h3>
                <p style={{ margin: '0 0 1rem', color: '#94A3B8', fontSize: '0.8125rem' }}>Describe tu perfil profesional en cada idioma.</p>
                <div style={{ display: 'grid', gridTemplateColumns: props.isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))', gap: '1rem' }}>
                    <div>
                        <label htmlFor="bioEs" style={props.labelStyle}><span>Biografía</span><LanguageBadge>ES</LanguageBadge></label>
                        <textarea id="bioEs" rows={7} maxLength={1200} value={props.bioEs} onChange={(e) => props.setBioEs(e.target.value)} disabled={props.saving} style={{ ...props.fieldStyle, minHeight: 150, resize: 'vertical', lineHeight: 1.6 }} placeholder="Escribe tu biografía en español..." />
                        <CharacterCount value={props.bioEs} max={1200} />
                    </div>
                    <div>
                        <label htmlFor="bioEn" style={props.labelStyle}><span>Biography</span><LanguageBadge>EN</LanguageBadge></label>
                        <textarea id="bioEn" rows={7} maxLength={1200} value={props.bioEn} onChange={(e) => props.setBioEn(e.target.value)} disabled={props.saving} style={{ ...props.fieldStyle, minHeight: 150, resize: 'vertical', lineHeight: 1.6 }} placeholder="Write your biography in English..." />
                        <CharacterCount value={props.bioEn} max={1200} />
                    </div>
                </div>
            </div>
        </div>
        <div style={{ display: 'flex', justifyContent: props.isMobile ? 'stretch' : 'flex-end', marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid #EEF0F5' }}>
            <ActionButton type="submit" disabled={props.saving} fullWidth={props.isMobile}>
                {props.saving ? 'Guardando cambios...' : 'Guardar cambios'}
            </ActionButton>
        </div>
    </section>
);
