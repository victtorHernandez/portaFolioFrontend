import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { portfolioApi } from '../api/portfolioApi';
import { AuthLoadingScreen } from '../components/AuthLoadingScreen';
import { TechSkillBadge } from '../components/TechSkillBadge';
import type { Project, ProjectResponse } from '../types';
import { ThemeToggle } from '../components/ThemeToggle';
import { LanguageSelector } from '../components/LanguageSelector';
import { useLanguage } from '../hooks/useLanguage';
import { isGifUrl } from '../helpers/isGifUrl';

export const ProjectDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const { lang } = useLanguage();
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
  const demoVideoUrl = project.demoVideoUrl;
  const fullVideoUrl = demoVideoUrl && !isGifUrl(demoVideoUrl)
    ? demoVideoUrl.replace(
      '/upload/',
      '/upload/f_auto,q_auto,vc_auto/'
    )
    : null;
  const isInDevelopment = project.status === 'IN_DEVELOPMENT';
  const statusLabel = isInDevelopment
    ? lang === 'en'
      ? 'In development'
      : 'En desarrollo'
    : lang === 'en'
      ? 'Deployed'
      : 'Desplegado';

  return (
    <main className="container detail-page">
      <header className="detail-page__header">
        <Link to="/" className="btn-link">
          ← Volver
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <LanguageSelector />
          <ThemeToggle />
        </div>
      </header>
      <article className="detail-card">
        <img
          src={project.coverImageUrl}
          alt={title}
          className="detail-card__image"
        />

        <div className="detail-card__content">
          <h1>{title}</h1>

          <span
            className={`status-badge ${
              isInDevelopment
                ? 'status-badge--dev'
                : 'status-badge--live'
            }`}
          >
            <span className="status-badge__dot" aria-hidden="true" />
            {statusLabel}
          </span>

          <ul className="project-card__skills">
            {project.skills.map((skill) => (
              <TechSkillBadge key={skill} skill={skill} className="skill-badge" />
            ))}
          </ul>

          <p className="detail-card__description">{description}</p>

          {fullVideoUrl ? (
            <video
              className="detail-card__video"
              src={fullVideoUrl}
              controls
              preload="metadata"
            >
              Tu navegador no soporta video HTML5.
            </video>
          ) : (
            <p className="detail-card__description">
              No hay video de demo disponible.
            </p>
          )}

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