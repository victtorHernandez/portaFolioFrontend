import type { ChangeEvent, CSSProperties } from 'react';
import { CustomDropdown } from '../../CustomDropdown';
import type { ProjectStatus } from '../../../types';
import { ActionButton } from '../ActionButton';
import { LanguageBadge } from '../AdminBadges';
import { isGifUrl } from '../../../helpers/isGifUrl';
import '../../../styles/components/admin/projects/ProjectDetailsForm.css';

interface Props {
    isMobile: boolean;
    cardStyle: CSSProperties;
    fieldStyle: CSSProperties;
    labelStyle: CSSProperties;
    saving: boolean;
    editingId: string | null;
    slug: string;
    titleEs: string;
    titleEn: string;
    descEs: string;
    descEn: string;
    shortDescEs: string;
    shortDescEn: string;
    skillsInput: string;
    keywordsInput: string;
    demoUrl: string;
    repoUrl: string;
    published: boolean;
    status: ProjectStatus;
    selectedPresentationVideoName: string | null;
    selectedPresentationVideoPreview: string | null;
    selectedPresentationVideoIsGif: boolean;
    selectedDemoVideoName: string | null;
    selectedDemoVideoPreview: string | null;
    removePresentationVideo: boolean;
    removeDemoVideo: boolean;
    hasExistingPresentationVideo: boolean;
    existingPresentationVideoUrl: string | null;
    hasExistingDemoVideo: boolean;
    existingDemoVideoUrl: string | null;
    setSlug: (value: string) => void;
    setTitleEs: (value: string) => void;
    setTitleEn: (value: string) => void;
    setDescEs: (value: string) => void;
    setDescEn: (value: string) => void;
    setShortDescEs: (value: string) => void;
    setShortDescEn: (value: string) => void;
    setSkillsInput: (value: string) => void;
    setKeywordsInput: (value: string) => void;
    setDemoUrl: (value: string) => void;
    setRepoUrl: (value: string) => void;
    setPublished: (value: boolean) => void;
    setStatus: (value: ProjectStatus) => void;
    onPresentationVideoChange: (event: ChangeEvent<HTMLInputElement>) => void;
    onDemoVideoChange: (event: ChangeEvent<HTMLInputElement>) => void;
    setRemovePresentationVideo: (value: boolean) => void;
    setRemoveDemoVideo: (value: boolean) => void;
    resetForm: () => void;
}

export const ProjectDetailsForm = (props: Props) => (
    <section aria-labelledby="project-details-title" style={{ ...props.cardStyle, padding: props.isMobile ? '1.25rem' : '1.5rem' }}>
        <div style={{ marginBottom: '1.25rem' }}>
            <h2 id="project-details-title" style={{ margin: 0, fontSize: '1.125rem' }}>
                {props.editingId ? 'Editar proyecto' : 'Nuevo proyecto'}
            </h2>
            <p style={{ margin: '0.35rem 0 0', color: '#94A3B8', fontSize: '0.8125rem' }}>Completa la información visible del proyecto.</p>
        </div>
        <div style={{ display: 'grid', gap: '1rem' }}>
            <div>
                <label htmlFor="proj-slug" style={props.labelStyle}>Slug (URL única)</label>
                <input id="proj-slug" type="text" required placeholder="mi-proyecto-web" value={props.slug} onChange={(e) => props.setSlug(e.target.value)} disabled={props.saving} style={props.fieldStyle} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: props.isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))', gap: '1rem' }}>
                <div>
                    <label htmlFor="proj-title-es" style={props.labelStyle}><span>Título</span><LanguageBadge>ES</LanguageBadge></label>
                    <input id="proj-title-es" type="text" required value={props.titleEs} onChange={(e) => props.setTitleEs(e.target.value)} disabled={props.saving} style={props.fieldStyle} placeholder="Nombre del proyecto" />
                </div>
                <div>
                    <label htmlFor="proj-title-en" style={props.labelStyle}><span>Title</span><LanguageBadge>EN</LanguageBadge></label>
                    <input id="proj-title-en" type="text" value={props.titleEn} onChange={(e) => props.setTitleEn(e.target.value)} disabled={props.saving} style={props.fieldStyle} placeholder="Project name" />
                </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: props.isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))', gap: '1rem' }}>
                <div>
                    <label htmlFor="proj-short-desc-es" style={props.labelStyle}><span>Descripción corta</span><LanguageBadge>ES</LanguageBadge></label>
                    <textarea id="proj-short-desc-es" rows={3} value={props.shortDescEs} onChange={(e) => props.setShortDescEs(e.target.value)} disabled={props.saving} style={{ ...props.fieldStyle, minHeight: 90, resize: 'vertical', lineHeight: 1.6 }} placeholder="Resumen para la tarjeta..." />
                </div>
                <div>
                    <label htmlFor="proj-short-desc-en" style={props.labelStyle}><span>Short description</span><LanguageBadge>EN</LanguageBadge></label>
                    <textarea id="proj-short-desc-en" rows={3} value={props.shortDescEn} onChange={(e) => props.setShortDescEn(e.target.value)} disabled={props.saving} style={{ ...props.fieldStyle, minHeight: 90, resize: 'vertical', lineHeight: 1.6 }} placeholder="Card summary..." />
                </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: props.isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))', gap: '1rem' }}>
                <div>
                    <label htmlFor="proj-desc-es" style={props.labelStyle}><span>Descripción larga</span><LanguageBadge>ES</LanguageBadge></label>
                    <textarea id="proj-desc-es" rows={5} required value={props.descEs} onChange={(e) => props.setDescEs(e.target.value)} disabled={props.saving} style={{ ...props.fieldStyle, minHeight: 130, resize: 'vertical', lineHeight: 1.6 }} placeholder="Describe el proyecto en español..." />
                </div>
                <div>
                    <label htmlFor="proj-desc-en" style={props.labelStyle}><span>Long description</span><LanguageBadge>EN</LanguageBadge></label>
                    <textarea id="proj-desc-en" rows={5} value={props.descEn} onChange={(e) => props.setDescEn(e.target.value)} disabled={props.saving} style={{ ...props.fieldStyle, minHeight: 130, resize: 'vertical', lineHeight: 1.6 }} placeholder="Describe the project in English..." />
                </div>
            </div>
            <div>
                <label htmlFor="proj-presentation-video" style={props.labelStyle}>Video de presentación para las cards (opcional)</label>
                <input
                    id="proj-presentation-video"
                    type="file"
                    accept="image/gif,video/mp4,video/webm,video/quicktime"
                    onChange={props.onPresentationVideoChange}
                    disabled={props.saving}
                    style={{ ...props.fieldStyle, padding: '0.55rem' }}
                />
                <p style={{ margin: '0.4rem 0 0', color: '#94A3B8', fontSize: '0.75rem' }}>
                    GIF, MP4, WebM o MOV. Tamaño máximo: 50 MB.
                    {props.selectedPresentationVideoName ? ` Archivo seleccionado: ${props.selectedPresentationVideoName}` : ''}
                </p>
                {(props.hasExistingPresentationVideo || props.selectedPresentationVideoName) && (
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginTop: '0.65rem', color: '#334155', fontSize: '0.8125rem' }}>
                        <input
                            type="checkbox"
                            checked={props.removePresentationVideo}
                            onChange={(event) => props.setRemovePresentationVideo(event.target.checked)}
                            disabled={props.saving || Boolean(props.selectedPresentationVideoName)}
                            style={{ width: 16, height: 16 }}
                        />
                        Eliminar presentación actual
                    </label>
                )}
                {(props.selectedPresentationVideoPreview || (!props.removePresentationVideo && props.existingPresentationVideoUrl)) && (
                    props.selectedPresentationVideoIsGif ||
                    (!props.selectedPresentationVideoPreview &&
                        props.existingPresentationVideoUrl &&
                        isGifUrl(props.existingPresentationVideoUrl)) ? (
                        <img
                            src={props.selectedPresentationVideoPreview || props.existingPresentationVideoUrl || undefined}
                            alt="Vista previa de presentación"
                            style={{ width: '100%', maxHeight: 220, marginTop: '0.75rem', borderRadius: 10, objectFit: 'contain', background: '#000', display: 'block' }}
                        />
                    ) : (
                        <video
                            src={props.selectedPresentationVideoPreview || props.existingPresentationVideoUrl || undefined}
                            controls
                            preload="metadata"
                            style={{ width: '100%', maxHeight: 220, marginTop: '0.75rem', borderRadius: 10, background: '#000', display: 'block' }}
                        >
                            Tu navegador no soporta video HTML5.
                        </video>
                    )
                )}
            </div>
            <div style={{ height: 1, background: '#EEF0F5', margin: '0.25rem 0' }} />
            <div>
                <label htmlFor="proj-skills" style={props.labelStyle}>Tecnologías</label>
                <input id="proj-skills" type="text" placeholder="React, TypeScript, Node.js" value={props.skillsInput} onChange={(e) => props.setSkillsInput(e.target.value)} disabled={props.saving} style={props.fieldStyle} />
                <p style={{ margin: '0.4rem 0 0', color: '#94A3B8', fontSize: '0.75rem' }}>Separa las tecnologías con comas.</p>
            </div>
            <div>
                <label htmlFor="proj-keywords" style={props.labelStyle}>Palabras clave</label>
                <input id="proj-keywords" type="text" placeholder="ropa, moda, tienda, ecommerce" value={props.keywordsInput} onChange={(e) => props.setKeywordsInput(e.target.value)} disabled={props.saving} style={props.fieldStyle} />
                <p style={{ margin: '0.4rem 0 0', color: '#94A3B8', fontSize: '0.75rem' }}>Separa las palabras clave con comas. Máximo 20; 40 caracteres por palabra.</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: props.isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))', gap: '1rem' }}>
                <div>
                    <label htmlFor="proj-demo" style={props.labelStyle}>URL de demostración</label>
                    <input id="proj-demo" type="url" placeholder="https://" value={props.demoUrl} onChange={(e) => props.setDemoUrl(e.target.value)} disabled={props.saving} style={props.fieldStyle} />
                </div>
                <div>
                    <label htmlFor="proj-repo" style={props.labelStyle}>URL del repositorio</label>
                    <input id="proj-repo" type="url" placeholder="https://github.com/..." value={props.repoUrl} onChange={(e) => props.setRepoUrl(e.target.value)} disabled={props.saving} style={props.fieldStyle} />
                </div>
            </div>
            <div>
                <label htmlFor="proj-demo-video" style={props.labelStyle}>Video de demo para el detalle (opcional)</label>
                <input
                    id="proj-demo-video"
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime"
                    onChange={props.onDemoVideoChange}
                    disabled={props.saving}
                    style={props.fieldStyle}
                />
                <p style={{ margin: '0.4rem 0 0', color: '#94A3B8', fontSize: '0.75rem' }}>
                    Solo MP4, WebM o MOV. GIF no permitido. Tamaño máximo: 50 MB.
                </p>
                {props.selectedDemoVideoName ? (
                    <p style={{ margin: '0.5rem 0 0', color: '#64748B', fontSize: '0.75rem' }}>
                        Seleccionado: {props.selectedDemoVideoName}
                    </p>
                ) : props.hasExistingDemoVideo && !props.removeDemoVideo ? (
                    <p style={{ margin: '0.5rem 0 0', color: '#64748B', fontSize: '0.75rem' }}>
                        Este proyecto ya tiene un video guardado.
                    </p>
                ) : null}
                {(props.selectedDemoVideoPreview || (!props.removeDemoVideo && props.existingDemoVideoUrl)) && (
                    <video
                        src={props.selectedDemoVideoPreview || props.existingDemoVideoUrl || undefined}
                        controls
                        preload="metadata"
                        style={{ width: '100%', maxHeight: 220, marginTop: '0.75rem', borderRadius: 10, background: '#000', display: 'block' }}
                    >
                        Tu navegador no soporta video HTML5.
                    </video>
                )}
                {props.hasExistingDemoVideo && !props.selectedDemoVideoName && (
                    <button
                        type="button"
                        onClick={() => props.setRemoveDemoVideo(!props.removeDemoVideo)}
                        disabled={props.saving}
                        style={{ marginTop: '0.65rem', border: 0, background: 'transparent', color: props.removeDemoVideo ? '#16A34A' : '#DC2626', cursor: 'pointer', padding: 0, fontWeight: 700 }}
                    >
                        {props.removeDemoVideo ? 'Cancelar eliminación del video' : 'Eliminar video actual'}
                    </button>
                )}
            </div>
            <div>
                <label style={props.labelStyle}>Estado del proyecto</label>
                <CustomDropdown
                    options={[{ value: 'DEPLOYED', label: 'Desplegado' }, { value: 'IN_DEVELOPMENT', label: 'En desarrollo' }]}
                    value={props.status}
                    onChange={(value) => props.setStatus(value as ProjectStatus)}
                />
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: '#334155', fontSize: '0.875rem', fontWeight: 700, cursor: 'pointer' }}>
                <input type="checkbox" checked={props.published} onChange={(e) => props.setPublished(e.target.checked)} disabled={props.saving} style={{ width: 18, height: 18, accentColor: '#6C63FF' }} />
                Publicado (visible en el portafolio público)
            </label>
        </div>
        <div style={{ display: 'flex', justifyContent: props.isMobile ? 'stretch' : 'flex-end', flexDirection: props.isMobile ? 'column' : 'row', gap: '0.75rem', marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid #EEF0F5' }}>
            {props.editingId && <ActionButton type="button" onClick={props.resetForm} variant="secondary" disabled={props.saving} fullWidth={props.isMobile}>Cancelar edición</ActionButton>}
            <ActionButton type="submit" disabled={props.saving} fullWidth={props.isMobile}>
                {props.saving ? 'Guardando cambios...' : props.editingId ? 'Actualizar proyecto' : 'Crear proyecto'}
            </ActionButton>
        </div>
    </section>
);
