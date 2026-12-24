import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import { portfolioApi } from '../api/portfolioApi';
import type { Project, ProjectResponse } from '../types';

export const ProjectDetailPage = () => {
    const { slug } = useParams<{ slug: string }>();
    const [project, setProject] = useState<Project | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isActive = true;

        const fetchProject = async () => {
            if (!slug) {
                setError('Proyecto no encontrado.');
                setLoading(false);
                return;
            }

            try {
                const { data } = await portfolioApi.get<ProjectResponse>(
                    `/projects/${encodeURIComponent(slug)}`
                );
                if (isActive) {
                    setProject(data.project ?? null);
                }
            } catch {
                if (isActive) {
                    setError('No se pudo cargar el proyecto.');
                }
            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        };

        void fetchProject();

        return () => {
            isActive = false;
        };
    }, [slug]);

    if (loading) {
        return <main className="container"><p>Cargando proyecto...</p></main>;
    }

    if (error || !project) {
        return (
            <main className="container">
                <p role="alert">{error || 'Proyecto no encontrado.'}</p>
                <Link to="/">Volver al inicio</Link>
            </main>
        );
    }

    const title = project.title?.es || project.slug;
    const description = project.description?.es || '';

    return (
        <main className="container">
            <Link to="/">Volver al inicio</Link>
            <article>
                <h1>{title}</h1>
                {project.coverImageUrl && (
                    <img src={project.coverImageUrl} alt={title} />
                )}
                <p>{description}</p>
            </article>
        </main>
    );
};