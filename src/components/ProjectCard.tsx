import {Link} from 'react-router-dom';
import {useScrollReveal} from '../hooks/useScrollReveal';
import type {Project} from '../types';


interface ProjectCardProps {
    project: Project;
    lang: string;
    index: number;
}

export const ProjectCard = ({project, lang, index} : ProjectCardProps) =>{
    const {ref, isVisible} = useScrollReveal<HTMLElement>();

    const title = project.title?.[lang] || project.title?.es || project.slug;
    const description = project.description?.[lang] || project.description?.es || '';

    return (
        <article
            ref={ref}
            className={`project-card reveal ${isVisible ? 'reveal--visible' : ''}`}
            style={{ transitionDelay: `${Math.min(index * 80, 320)}ms` }}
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
                            <li key={skill} className="skills-badge">
                                {skill}
                            </li>
                        ))}
                    </ul>
                </div>
            </Link>
        </article>
    );
};