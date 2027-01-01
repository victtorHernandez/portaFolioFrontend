import type { CSSProperties } from 'react';
import type { Project } from '../../../types';
import { AuthLoadingScreen } from '../../AuthLoadingScreen';
import { ActionButton } from '../ActionButton';
import { StatusBadge } from '../AdminBadges';
import '../../../styles/components/admin/projects/ProjectList.css';

interface Props {
    isMobile: boolean;
    isTablet: boolean;
    cardStyle: CSSProperties;
    projects: Project[];
    loading: boolean;
    onEdit: (project: Project) => void;
    onDelete: (project: Project) => void;
}

export const ProjectList = (props: Props) => (
    <section aria-labelledby="projects-title" style={{ ...props.cardStyle, marginTop: '1.25rem', padding: props.isMobile ? '1.25rem' : '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.25rem' }}>
            <div>
                <h2 id="projects-title" style={{ margin: 0, fontSize: '1.125rem' }}>Proyectos</h2>
                <p style={{ margin: '0.35rem 0 0', color: '#94A3B8', fontSize: '0.8125rem' }}>
                    {props.projects.length} {props.projects.length === 1 ? 'proyecto registrado' : 'proyectos registrados'}
                </p>
            </div>
        </div>
        {props.loading ? (
            <AuthLoadingScreen type="projects" />
        ) : props.projects.length === 0 ? (
            <div style={{ padding: '2.5rem 1rem', border: '1px dashed #CDD3DF', borderRadius: 12, background: '#FAFBFD', color: '#94A3B8', textAlign: 'center', fontSize: '0.875rem' }}>
                Aún no hay proyectos registrados.
            </div>
        ) : (
            <div style={{ display: 'grid', gridTemplateColumns: props.isMobile ? '1fr' : props.isTablet ? 'repeat(2, minmax(0, 1fr))' : 'repeat(3, minmax(0, 1fr))', gap: '1rem' }}>
                {props.projects.map((project) => (
                    <article key={project.id} style={{ overflow: 'hidden', border: '1px solid #E8EAF2', borderRadius: 14, background: '#FFFFFF' }}>
                        <img src={project.coverImageUrl} alt={project.title?.es || project.slug} style={{ width: '100%', height: 150, objectFit: 'cover', display: 'block', borderBottom: '1px solid #EEF0F5' }} />
                        <div style={{ padding: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.75rem' }}>
                                <h3 style={{ margin: 0, minWidth: 0, color: '#1E293B', fontSize: '0.9375rem', lineHeight: 1.4 }}>
                                    {project.title?.es || project.slug}
                                </h3>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.35rem' }}>
                                    <StatusBadge published={project.published} />
                                    <span className={`status-badge ${project.status === 'IN_DEVELOPMENT' ? 'status-badge--dev' : 'status-badge--live'}`} style={{ marginTop: 0 }}>
                                        <span className="status-badge__dot" aria-hidden="true" />
                                        {project.status === 'IN_DEVELOPMENT' ? 'En desarrollo' : 'Desplegado'}
                                    </span>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                                <ActionButton type="button" onClick={() => props.onEdit(project)} variant="secondary" fullWidth>Editar</ActionButton>
                                <ActionButton type="button" onClick={() => props.onDelete(project)} variant="danger" fullWidth>Eliminar</ActionButton>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        )}
    </section>
);
