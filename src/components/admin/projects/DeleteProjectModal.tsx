import type { CSSProperties } from 'react';
import type { Project } from '../../../types';
import { ActionButton } from '../ActionButton';
import '../../../styles/components/admin/projects/DeleteProjectModal.css';

interface Props {
    isMobile: boolean;
    cardStyle: CSSProperties;
    project: Project;
    deleting: boolean;
    onCancel: () => void;
    onConfirm: () => void;
}

export const DeleteProjectModal = (props: Props) => (
    <div role="presentation" style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'grid', placeItems: 'center', padding: '1rem', background: 'rgba(15, 23, 42, 0.48)' }}>
        <section role="dialog" aria-modal="true" aria-labelledby="delete-project-title" style={{ ...props.cardStyle, width: 'min(460px, 100%)', padding: props.isMobile ? '1.25rem' : '1.5rem' }}>
            <h3 id="delete-project-title" style={{ margin: 0, fontSize: '1.125rem' }}>¿Eliminar proyecto?</h3>
            <p style={{ margin: '0.75rem 0 0', color: '#64748B', lineHeight: 1.6 }}>
                Se eliminará <strong>{props.project.title?.es || props.project.slug}</strong> junto con su portada.
            </p>
            <div style={{ display: 'flex', flexDirection: props.isMobile ? 'column' : 'row', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
                <ActionButton type="button" onClick={props.onCancel} variant="secondary" disabled={props.deleting} fullWidth={props.isMobile}>Cancelar</ActionButton>
                <ActionButton type="button" onClick={props.onConfirm} variant="danger" disabled={props.deleting} fullWidth={props.isMobile}>
                    {props.deleting ? 'Eliminando...' : 'Sí, eliminar'}
                </ActionButton>
            </div>
        </section>
    </div>
);
