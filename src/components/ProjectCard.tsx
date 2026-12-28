import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { Project } from '../types';
import { TechSkillBadge } from './TechSkillBadge';

interface ProjectCardProps {
    project: Project;
    lang: string;
    index: number;
}

export const ProjectCard = ({ project, lang, index }: ProjectCardProps) => {
    const { ref, isVisible } = useScrollReveal<HTMLElement>();

    const title = project.title?.[lang] || project.title?.es || project.slug;
    const description = project.description?.[lang] || project.description?.es || '';
    const isInDevelopment = project.status === 'IN_DEVELOPMENT';
    const statusLabel = isInDevelopment
        ? lang === 'en'
            ? 'In development'
            : 'En desarrollo'
        : lang === 'en'
            ? 'Deployed'
            : 'Desplegado';

    return (
        <article
            ref={ref}
            className={`project-card reveal ${isVisible ? 'reveal--visible' : ''}`}
            style={{ transitionDelay: isVisible ? `${Math.min(index * 80, 320)}ms` : '0ms' }}
        >
            <Link to={`/project/${project.slug}`} className="project-card__link">
                <img
                    src={project.coverImageUrl}
                    alt={title}
                    className="project-card__image"
                    loading="lazy"
                />
                <div className="project-card__body">
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <ul className="project-card__skills">
                        {(project.skills ?? []).map((skill) => (
                            <TechSkillBadge key={skill} skill={skill} />
                        ))}
                    </ul>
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
                </div>
            </Link>
        </article>
    );
};