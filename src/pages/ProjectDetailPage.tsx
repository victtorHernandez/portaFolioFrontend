import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { portfolioApi } from '../api/portfolioApi';
import { AuthLoadingScreen } from '../components/AuthLoadingScreen';
import type { Project, ProjectResponse } from '../types';

export const ProjectDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [lang, setLang] = useState<'es' | 'en'>('es');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProject = async () => {
      if (!slug) return;
      try {
        setLoading(true);
        const { data } = await portfolioApi.get<ProjectResponse>(`/projects/${slug}`);
        setProject(data.project);
      } catch {
        setError('No se encontró el proyecto solicitado.');
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [slug]);

  if (loading) {
    return <AuthLoadingScreen type="project" />;
  }

  if (error || !project) {
    return (
      <main className="container">
        <p role="alert">{error || 'Proyecto no disponible.'}</p>
        <Link to="/" className="btn-link">
          ← Volver al portafolio
        </Link>
      </main>
    );
  }

  const title = project.title[lang] || project.title.es || project.slug;
  const description = project.description[lang] || project.description.es || '';

  return (
    <main className="container detail-page">
      <header className="detail-page__header">
        <Link to="/" className="btn-link">
          ← Volver
        </Link>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => setLang((prev) => (prev === 'es' ? 'en' : 'es'))}
        >
          {lang === 'es' ? 'Ver en EN' : 'Ver en ES'}
        </button>
      </header>

      <article className="detail-card">
        <img
          src={project.coverImageUrl}
          alt={title}
          className="detail-card__image"
        />

        <div className="detail-card__content">
          <h1>{title}</h1>

          <ul className="project-card__skills">
            {project.skills.map((skill) => (
              <li key={skill} className="skill-badge">
                {skill}
              </li>
            ))}
          </ul>

          <p className="detail-card__description">{description}</p>

          <div className="detail-card__links">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                Ver Demo
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                Ver Repositorio
              </a>
            )}
          </div>
        </div>
      </article>
    </main>
  );
};