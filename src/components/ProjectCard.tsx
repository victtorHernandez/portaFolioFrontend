import { Link } from 'react-router-dom';
import { useRef, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { isGifUrl } from '../helpers/isGifUrl';
import type { Project } from '../types';
import { TechSkillBadge } from './TechSkillBadge';
import '../styles/components/ProjectCard.css';

interface ProjectCardProps {
    project: Project;
    lang: string;
    index: number;
}

export const ProjectCard = ({ project, lang, index }: ProjectCardProps) => {
    const { ref, isVisible } = useScrollReveal<HTMLElement>();
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isHoveringVideo, setIsHoveringVideo] = useState(false);

    const title = project.title?.[lang] || project.title?.es || project.slug;
    const shortDescription =
        project.shortDescription?.[lang] ||
        project.shortDescription?.es ||
        project.description?.[lang] ||
        project.description?.es ||
        '';
    const description = shortDescription.length > 160
        ? `${shortDescription.slice(0, 157).trim()}...`
        : shortDescription;
    const presentationVideoUrl = project.presentationVideoUrl;
    const isPresentationGif = Boolean(presentationVideoUrl && isGifUrl(presentationVideoUrl));
    const previewUrl = presentationVideoUrl && !isPresentationGif
        ? presentationVideoUrl.replace(
            '/upload/',
            '/upload/f_auto,q_auto,vc_auto,so_0,du_6/'
        )
        : presentationVideoUrl;

    const handleMouseEnter = () => {
        if (!previewUrl || (!isPresentationGif && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
        setIsHoveringVideo(true);
        if (!isPresentationGif) {
            void videoRef.current?.play();
        }
    };

    const handleMouseLeave = () => {
        setIsHoveringVideo(false);
        if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
        }
    };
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
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <Link to={`/project/${project.slug}`} className="project-card__link">
                <div className="project-card__media">
                    <img
                        src={project.coverImageUrl}
                        alt={title}
                        className="project-card__image"
                        loading="lazy"
                    />
                    {previewUrl && isPresentationGif ? (
                        <img
                            className={`project-card__video ${isHoveringVideo ? 'project-card__video--active' : ''}`}
                            src={previewUrl}
                            alt=""
                            aria-hidden="true"
                        />
                    ) : previewUrl ? (
                        <video
                            ref={videoRef}
                            className={`project-card__video ${isHoveringVideo ? 'project-card__video--active' : ''}`}
                            src={previewUrl}
                            muted
                            playsInline
                            preload="none"
                            aria-hidden="true"
                        />
                    ) : null}
                    {isHoveringVideo && (
                        <span className="project-card__video-badge">
                            {lang === 'en'
                                ? 'Explore the project to see more details'
                                : 'Explora el proyecto para ver más detalles'}
                        </span>
                    )}
                </div>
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